//
//  LiveActivities.swift
//  ProtocoloBruceWayne
//
//  Módulo nativo para gerenciar Live Activities dos timers
//

import Foundation
import React

#if canImport(ActivityKit)
import ActivityKit
#endif

@objc(LiveActivities)
class LiveActivities: NSObject {
    
    override init() {
        super.init()
        print("[LiveActivities] Module initialized")
    }
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        print("[LiveActivities] requiresMainQueueSetup called")
        return true
    }
    
    @objc
    func startActivity(_ data: NSDictionary, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            guard let protocolId = data["protocolId"] as? String,
                  let protocolTitle = data["protocolTitle"] as? String,
                  let totalTime = data["totalTime"] as? Int,
                  let remainingTime = data["remainingTime"] as? Int else {
                reject("INVALID_DATA", "Missing required fields", nil)
                return
            }
            
            // Get startTime from data or use current time
            let startTime: Int64
            if let startTimeValue = data["startTime"] as? Int64 {
                startTime = startTimeValue
            } else {
                startTime = Int64(Date().timeIntervalSince1970 * 1000)
            }
            
            let attributes = TimerActivityAttributes(
                protocolId: protocolId,
                totalTime: totalTime,
                protocolTitle: protocolTitle
            )
            
            let initialState = TimerActivityAttributes.ContentState(
                remainingTime: remainingTime,
                protocolTitle: protocolTitle,
                startTime: startTime
            )
            
            // Calculate staleDate (when the timer will expire)
            let endDate = Date(timeIntervalSince1970: Double(startTime) / 1000.0 + Double(totalTime))
            
            do {
                let activity = try Activity<TimerActivityAttributes>.request(
                    attributes: attributes,
                    content: .init(state: initialState, staleDate: endDate)
                )
                
                resolve(activity.id)
            } catch {
                reject("START_FAILED", error.localizedDescription, error)
            }
        } else {
            reject("NOT_AVAILABLE", "Live Activities require iOS 16.1+", nil)
        }
        #else
        reject("NOT_AVAILABLE", "ActivityKit not available", nil)
        #endif
    }
    
    @objc
    func updateActivity(_ activityId: String, data: NSDictionary, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            guard let remainingTime = data["remainingTime"] as? Int else {
                reject("INVALID_DATA", "Missing remainingTime", nil)
                return
            }
            
            Task {
                print("[LiveActivities] Searching for activity with ID: \(activityId)")
                print("[LiveActivities] Total activities: \(Activity<TimerActivityAttributes>.activities.count)")
                
                for activity in Activity<TimerActivityAttributes>.activities {
                    print("[LiveActivities] Found activity: \(activity.id)")
                    if activity.id == activityId {
                        // Preserve startTime from existing state
                        let existingStartTime = activity.contentState.startTime
                        
                        let updatedState = TimerActivityAttributes.ContentState(
                            remainingTime: remainingTime,
                            protocolTitle: activity.attributes.protocolTitle,
                            startTime: existingStartTime
                        )
                        
                        print("[LiveActivities] Updating activity \(activityId) with remainingTime: \(remainingTime)")
                        await activity.update(using: updatedState)
                        print("[LiveActivities] Activity updated successfully")
                        resolve(nil)
                        return
                    }
                }
                print("[LiveActivities] Activity not found: \(activityId)")
                reject("NOT_FOUND", "Activity not found", nil)
            }
        } else {
            reject("NOT_AVAILABLE", "Live Activities require iOS 16.1+", nil)
        }
        #else
        reject("NOT_AVAILABLE", "ActivityKit not available", nil)
        #endif
    }
    
    @objc
    func endActivity(_ activityId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            Task {
                for activity in Activity<TimerActivityAttributes>.activities {
                    if activity.id == activityId {
                        let finalState = TimerActivityAttributes.ContentState(
                            remainingTime: 0,
                            protocolTitle: activity.attributes.protocolTitle,
                            startTime: activity.contentState.startTime
                        )
                        
                        await activity.end(using: finalState, dismissalPolicy: .immediate)
                        resolve(nil)
                        return
                    }
                }
                reject("NOT_FOUND", "Activity not found", nil)
            }
        } else {
            reject("NOT_AVAILABLE", "Live Activities require iOS 16.1+", nil)
        }
        #else
        reject("NOT_AVAILABLE", "ActivityKit not available", nil)
        #endif
    }
    
    @objc
    func endAllActivities(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            Task {
                for activity in Activity<TimerActivityAttributes>.activities {
                    let finalState = TimerActivityAttributes.ContentState(
                        remainingTime: 0,
                        protocolTitle: activity.attributes.protocolTitle,
                        startTime: activity.contentState.startTime
                    )
                    await activity.end(using: finalState, dismissalPolicy: .immediate)
                }
                resolve(nil)
            }
        } else {
            reject("NOT_AVAILABLE", "Live Activities require iOS 16.1+", nil)
        }
        #else
        reject("NOT_AVAILABLE", "ActivityKit not available", nil)
        #endif
    }
}

