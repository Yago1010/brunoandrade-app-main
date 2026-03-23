//
//  BackgroundTimerUpdater.swift
//  ProtocoloBruceWayne
//
//  Módulo para atualizar Live Activities em background
//

import Foundation
import BackgroundTasks
import React
import UserNotifications

#if canImport(ActivityKit)
import ActivityKit
#endif

@objc(BackgroundTimerUpdater)
class BackgroundTimerUpdater: NSObject {
    
    static let backgroundTaskIdentifier = "com.protocolobrucewayne.timer-update"
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return true
    }
    
    @objc
    func registerBackgroundTask(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            BGTaskScheduler.shared.register(forTaskWithIdentifier: BackgroundTimerUpdater.backgroundTaskIdentifier, using: nil) { task in
                self.handleBackgroundTask(task: task as! BGAppRefreshTask)
            }
            resolve(true)
        } else {
            reject("NOT_AVAILABLE", "Background tasks require iOS 16.1+", nil)
        }
        #else
        reject("NOT_AVAILABLE", "ActivityKit not available", nil)
        #endif
    }
    
    @objc
    func scheduleBackgroundUpdate(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            // Schedule multiple updates to ensure Live Activity stays updated
            var scheduledCount = 0
            for i in 1...4 {
                let request = BGAppRefreshTaskRequest(identifier: BackgroundTimerUpdater.backgroundTaskIdentifier)
                request.earliestBeginDate = Date(timeIntervalSinceNow: Double(i * 5)) // 5, 10, 15, 20 seconds
                
                do {
                    try BGTaskScheduler.shared.submit(request)
                    scheduledCount += 1
                } catch {
                    // iOS may reject duplicate requests, that's OK
                }
            }
            
            print("[BackgroundTimerUpdater] Scheduled \(scheduledCount) background tasks")
            resolve(true)
        } else {
            reject("NOT_AVAILABLE", "Background tasks require iOS 16.1+", nil)
        }
        #else
        reject("NOT_AVAILABLE", "ActivityKit not available", nil)
        #endif
    }
    
    @objc
    func scheduleUpdatesForTimer(_ totalTimeSeconds: Double, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            let totalTime = Int(totalTimeSeconds)
            // Maximum 4 hours (14400 seconds)
            let maxTime = min(totalTime, 14400)
            
            // Widget calculates time locally and updates every second via TimelineView
            // We only need to schedule a final update to mark task as completed
            // Schedule a few checkpoints during the timer to ensure completion is detected
            var scheduledCount = 0
            
            // Schedule checkpoints: at 25%, 50%, 75%, and final
            let checkpoints = [
                maxTime / 4,
                maxTime / 2,
                (maxTime * 3) / 4,
                maxTime
            ]
            
            for checkpoint in checkpoints {
                if checkpoint > 0 && checkpoint <= maxTime {
                    let request = BGAppRefreshTaskRequest(identifier: BackgroundTimerUpdater.backgroundTaskIdentifier)
                    request.earliestBeginDate = Date(timeIntervalSinceNow: Double(checkpoint))
                    
                    do {
                        try BGTaskScheduler.shared.submit(request)
                        scheduledCount += 1
                    } catch {
                        // iOS may reject duplicate requests, that's OK
                    }
                }
            }
            
            // Schedule final update at exact end time to ensure completion
            if maxTime > 0 {
                let finalRequest = BGAppRefreshTaskRequest(identifier: BackgroundTimerUpdater.backgroundTaskIdentifier)
                finalRequest.earliestBeginDate = Date(timeIntervalSinceNow: Double(maxTime))
                
                do {
                    try BGTaskScheduler.shared.submit(finalRequest)
                    scheduledCount += 1
                    print("[BackgroundTimerUpdater] Scheduled final update at \(maxTime) seconds")
                } catch {
                    // May fail if already scheduled, that's OK
                }
            }
            
            print("[BackgroundTimerUpdater] Scheduled \(scheduledCount) background tasks for timer of \(maxTime) seconds")
            resolve(scheduledCount)
        } else {
            reject("NOT_AVAILABLE", "Background tasks require iOS 16.1+", nil)
        }
        #else
        reject("NOT_AVAILABLE", "ActivityKit not available", nil)
        #endif
    }
    
    #if canImport(ActivityKit)
    @available(iOS 16.1, *)
    private func handleBackgroundTask(task: BGAppRefreshTask) {
        print("[BackgroundTimerUpdater] Background task started")
        
        // Schedule next update
        scheduleNextUpdate()
        
        // Update all active Live Activities
        Task {
            await updateAllLiveActivities()
            task.setTaskCompleted(success: true)
        }
    }
    
    @available(iOS 16.1, *)
    private func scheduleNextUpdate() {
        // Check active activities and schedule updates for remaining time
        #if canImport(ActivityKit)
        for activity in Activity<TimerActivityAttributes>.activities {
            let elapsed = Int((Date().timeIntervalSince1970 * 1000 - Double(activity.contentState.startTime)) / 1000)
            let remainingTime = max(0, activity.attributes.totalTime - elapsed)
            
            if remainingTime > 0 {
                // Schedule updates every 5 seconds for remaining time (minimum iOS allows)
                let updateInterval = 5
                let numberOfUpdates = min(remainingTime / updateInterval, 20) // Max 20 updates per cycle (100 seconds)
                
                for i in 1...numberOfUpdates {
                    let request = BGAppRefreshTaskRequest(identifier: BackgroundTimerUpdater.backgroundTaskIdentifier)
                    let delay = Double(i * updateInterval)
                    request.earliestBeginDate = Date(timeIntervalSinceNow: delay)
                    
                    do {
                        try BGTaskScheduler.shared.submit(request)
                    } catch {
                        // iOS may reject duplicate requests, that's OK
                    }
                }
                
                // Schedule final update at exact end time
                if remainingTime > 0 {
                    let finalRequest = BGAppRefreshTaskRequest(identifier: BackgroundTimerUpdater.backgroundTaskIdentifier)
                    finalRequest.earliestBeginDate = Date(timeIntervalSinceNow: Double(remainingTime))
                    
                    do {
                        try BGTaskScheduler.shared.submit(finalRequest)
                    } catch {
                        // May fail if already scheduled, that's OK
                    }
                }
            }
        }
        #endif
    }
    
    @available(iOS 16.1, *)
    private func updateAllLiveActivities() async {
        // Import TimerActivityAttributes
        #if canImport(ActivityKit)
        for activity in Activity<TimerActivityAttributes>.activities {
            let elapsed = Int((Date().timeIntervalSince1970 * 1000 - Double(activity.contentState.startTime)) / 1000)
            let remainingTime = max(0, activity.attributes.totalTime - elapsed)
            
            let updatedState = TimerActivityAttributes.ContentState(
                remainingTime: remainingTime,
                protocolTitle: activity.attributes.protocolTitle,
                startTime: activity.contentState.startTime
            )
            
            // If timer expired or about to expire, end immediately
            if remainingTime <= 0 {
                do {
                    let finalState = TimerActivityAttributes.ContentState(
                        remainingTime: 0,
                        protocolTitle: activity.attributes.protocolTitle,
                        startTime: activity.contentState.startTime
                    )
                    await activity.end(using: finalState, dismissalPolicy: .immediate)
                    print("[BackgroundTimerUpdater] Ended expired activity \(activity.id)")
                    
                    // Send local notification to trigger task completion
                    await sendCompletionNotification(
                        protocolId: activity.attributes.protocolId,
                        protocolTitle: activity.attributes.protocolTitle
                    )
                } catch {
                    print("[BackgroundTimerUpdater] Error ending activity \(activity.id): \(error)")
                }
            } else {
                // Update if still running
                do {
                    await activity.update(using: updatedState)
                    print("[BackgroundTimerUpdater] Updated activity \(activity.id) with remainingTime: \(remainingTime)")
                } catch {
                    print("[BackgroundTimerUpdater] Error updating activity \(activity.id): \(error)")
                }
            }
        }
        #endif
    }
    
    @available(iOS 16.1, *)
    private func sendCompletionNotification(protocolId: String, protocolTitle: String) async {
        let content = UNMutableNotificationContent()
        content.title = protocolTitle
        content.body = "Tarefa concluída"
        content.sound = .default
        content.userInfo = [
            "action": "completeTask",
            "protocolId": protocolId,
            // userId will be retrieved from timer storage in JavaScript (App.tsx)
        ]
        
        // Send notification immediately
        let request = UNNotificationRequest(
            identifier: "timer-complete-\(protocolId)-\(UUID().uuidString)",
            content: content,
            trigger: nil // Immediate
        )
        
        do {
            try await UNUserNotificationCenter.current().add(request)
            print("[BackgroundTimerUpdater] Sent completion notification for \(protocolId)")
        } catch {
            print("[BackgroundTimerUpdater] Error sending completion notification: \(error)")
        }
    }
    #endif
}

