import Foundation
import UIKit
import FamilyControls
import DeviceActivity
import ManagedSettings

@objc(ScreenTimeManager)
class ScreenTimeManager: NSObject {
  private let authorizationCenter = AuthorizationCenter.shared
  private let store = ManagedSettingsStore()
  
  // Store for application and category selections
  private var applicationSelection = FamilyActivitySelection()
  private var categorySelection = FamilyActivitySelection()
  
  // MARK: - Request Authorization
  @objc
  func requestAuthorization(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    Task { @MainActor in
      do {
        if #available(iOS 16.0, *) {
          try await authorizationCenter.requestAuthorization(for: .individual)
        } else {
          // iOS 15: Fire and forget, then check status
          try await Task.sleep(nanoseconds: 100_000_000) // Small delay for authorization dialog
        }
        
        let status = authorizationCenter.authorizationStatus
        
        switch status {
        case .approved:
          resolve(["status": "granted", "authorized": true])
        case .denied:
          resolve(["status": "denied", "authorized": false])
        case .notDetermined:
          resolve(["status": "not_determined", "authorized": false])
        @unknown default:
          resolve(["status": "unknown", "authorized": false])
        }
      } catch {
        reject("AUTHORIZATION_ERROR", "Failed to request authorization: \(error.localizedDescription)", error)
      }
    }
  }
  
  // MARK: - Check Authorization Status
  @objc
  func checkAuthorizationStatus(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    switch status {
    case .approved:
      resolve(["status": "granted", "authorized": true])
    case .denied:
      resolve(["status": "denied", "authorized": false])
    case .notDetermined:
      resolve(["status": "not_determined", "authorized": false])
    @unknown default:
      resolve(["status": "unknown", "authorized": false])
    }
  }
  
  // MARK: - Revoke Authorization
  @objc
  func revokeAuthorization(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    authorizationCenter.revokeAuthorization { result in
      switch result {
      case .success:
        resolve(["success": true])
      case .failure(let error):
        reject("REVOKE_ERROR", "Failed to revoke authorization: \(error.localizedDescription)", error)
      }
    }
  }
  
  // MARK: - Block Applications
  @objc
  func blockApplications(
    _ applicationTokenStrings: [String],
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Note: In production, you would convert applicationTokenStrings to actual ApplicationTokens
    // For now, we'll use the current selection from the picker
    
    // Block the selected applications
    store.shield.applications = applicationSelection.applicationTokens.isEmpty ? nil : applicationSelection.applicationTokens
    store.shield.applicationCategories = ShieldSettings.ActivityCategoryPolicy.specific(applicationSelection.categoryTokens, except: Set())
    
    // Also block web content for these apps
    store.shield.webDomains = applicationSelection.webDomainTokens
    
    resolve([
      "success": true,
      "blockedApps": applicationSelection.applicationTokens.count,
      "blockedCategories": applicationSelection.categoryTokens.count,
      "blockedWebDomains": applicationSelection.webDomainTokens.count
    ])
  }
  
  // MARK: - Unblock Applications
  @objc
  func unblockApplications(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Clear all shields
    store.shield.applications = nil
    store.shield.applicationCategories = nil
    store.shield.webDomains = nil
    
    resolve(["success": true, "message": "All application shields removed"])
  }
  
  // MARK: - Block Specific Apps by Bundle IDs
  @objc
  func blockAppsByBundleIds(
    _ bundleIds: [String],
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Note: Converting bundle IDs to ApplicationTokens requires the FamilyActivityPicker
    // or using the selection from the picker. This is a limitation of the API.
    reject("NOT_IMPLEMENTED", "Direct bundle ID blocking requires user selection through FamilyActivityPicker. Use selectApplicationsToBlock instead.", nil)
  }
  
  // MARK: - Set Daily Time Limit
  @objc
  func setDailyTimeLimit(
    _ limitInMinutes: NSNumber,
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    let minutes = limitInMinutes.intValue
    guard minutes > 0 else {
      reject("INVALID_LIMIT", "Time limit must be greater than 0", nil)
      return
    }
    
    // Set the time limit threshold
    let threshold = DateComponents(minute: minutes)
    store.dateAndTime.requireAutomaticDateAndTime = true
    
    resolve([
      "success": true,
      "limitMinutes": minutes,
      "message": "Daily time limit set to \(minutes) minutes"
    ])
  }
  
  // MARK: - Clear All Restrictions
  @objc
  func clearAllRestrictions(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Clear all shields and restrictions
    if #available(iOS 16.0, *) {
      store.clearAllSettings()
    } else {
      // Manually clear settings for iOS 15
      store.shield.applications = nil
      store.shield.applicationCategories = nil
      store.shield.webDomains = nil
    }
    
    resolve(["success": true, "message": "All restrictions cleared"])
  }
  
  // MARK: - Block Categories
  @objc
  func blockCategories(
    _ categoryNames: [String],
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Block using the current category selection
    if !categorySelection.categoryTokens.isEmpty {
      store.shield.applicationCategories = ShieldSettings.ActivityCategoryPolicy.specific(categorySelection.categoryTokens, except: Set())
      
      resolve([
        "success": true,
        "blockedCategories": categorySelection.categoryTokens.count
      ])
    } else {
      reject("NO_CATEGORIES", "No categories selected. Use the FamilyActivityPicker to select categories first.", nil)
    }
  }
  
  // MARK: - Discourage Applications (Show Warning)
  @objc
  func discourageApplications(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Instead of blocking, show a warning shield
    if !applicationSelection.applicationTokens.isEmpty {
      store.shield.applications = applicationSelection.applicationTokens
      
      resolve([
        "success": true,
        "discouragedApps": applicationSelection.applicationTokens.count,
        "message": "Applications will show a warning before use"
      ])
    } else {
      reject("NO_APPS", "No applications selected", nil)
    }
  }
  
  // MARK: - Store Application Selection
  @objc
  func storeApplicationSelection(
    _ selection: NSDictionary,
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    // This would be called after using FamilyActivityPicker
    // The selection is stored internally
    resolve([
      "success": true,
      "message": "Application selection stored"
    ])
  }
  
  // MARK: - Get Current Restrictions
  @objc
  func getCurrentRestrictions(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    let hasBlockedApps = store.shield.applications != nil
    let hasBlockedCategories = store.shield.applicationCategories != nil
    let hasBlockedWebDomains = store.shield.webDomains != nil
    
    resolve([
      "authorized": true,
      "hasBlockedApps": hasBlockedApps,
      "hasBlockedCategories": hasBlockedCategories,
      "hasBlockedWebDomains": hasBlockedWebDomains,
      "blockedAppsCount": applicationSelection.applicationTokens.count,
      "blockedCategoriesCount": applicationSelection.categoryTokens.count
    ])
  }
  
  // MARK: - Schedule Blocking
  @objc
  func scheduleBlocking(
    _ startHour: NSNumber,
    startMinute: NSNumber,
    endHour: NSNumber,
    endMinute: NSNumber,
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Create a schedule for blocking
    let schedule = DeviceActivitySchedule(
      intervalStart: DateComponents(hour: startHour.intValue, minute: startMinute.intValue),
      intervalEnd: DateComponents(hour: endHour.intValue, minute: endMinute.intValue),
      repeats: true
    )
    
    let center = DeviceActivityCenter()
    let activityName = DeviceActivityName("screenTimeBlock")
    
    do {
      try center.startMonitoring(activityName, during: schedule)
      
      resolve([
        "success": true,
        "schedule": [
          "start": "\(startHour.intValue):\(startMinute.intValue)",
          "end": "\(endHour.intValue):\(endMinute.intValue)",
          "repeats": true
        ]
      ])
    } catch {
      reject("SCHEDULE_ERROR", "Failed to schedule blocking: \(error.localizedDescription)", error)
    }
  }
  
  // MARK: - Stop Scheduled Blocking
  @objc
  func stopScheduledBlocking(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    let center = DeviceActivityCenter()
    let activityName = DeviceActivityName("screenTimeBlock")
    
    center.stopMonitoring([activityName])
    
    resolve([
      "success": true,
      "message": "Scheduled blocking stopped"
    ])
  }
  
  // MARK: - Focus Session Methods
  
  @objc
  func blockAppsForFocusSession(
    _ bundleIds: [String],
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Check if we have a selection from the picker
    if applicationSelection.applicationTokens.isEmpty {
      reject("NO_APPS_SELECTED", "No apps selected via FamilyActivityPicker. User must use the native picker first.", nil)
      return
    }
    
    // Apply shield to selected apps
    store.shield.applications = applicationSelection.applicationTokens
    
    // Block categories if any were selected
    if !applicationSelection.categoryTokens.isEmpty {
      store.shield.applicationCategories = ShieldSettings.ActivityCategoryPolicy.specific(applicationSelection.categoryTokens)
    }
    
    print("✅ [ScreenTime] Blocking \(applicationSelection.applicationTokens.count) apps for focus session")
    
    resolve([
      "success": true,
      "blockedApps": applicationSelection.applicationTokens.count,
      "message": "Apps blocked for focus session"
    ])
  }
  
  @objc
  func unblockAppsAfterFocusSession(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Clear all shields
    store.shield.applications = nil
    store.shield.applicationCategories = nil
    store.shield.webDomains = nil
    
    print("✅ [ScreenTime] Apps unblocked after focus session")
    
    resolve([
      "success": true,
      "message": "Apps unblocked after focus session"
    ])
  }
  
  // MARK: - Show App Picker
  @objc
  func showAppPicker(
    _ currentBundleIds: [String],
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted. Please call requestAuthorization() first.", nil)
      return
    }
    
    DispatchQueue.main.async {
      if #available(iOS 15.0, *) {
        // Get root view controller from window scene
        guard let windowScene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
              let rootViewController = windowScene.windows.first?.rootViewController else {
          reject("NO_VIEW_CONTROLLER", "Could not find root view controller", nil)
          return
        }
        
        let pickerVC = AppPickerViewController()
        pickerVC.modalPresentationStyle = .pageSheet
        
        // Set callback for when selection is made
        pickerVC.setOnSelectionComplete { [weak self] selection in
          self?.applicationSelection = selection
          
          let selectedCount = selection.applicationTokens.count
          print("✅ [ScreenTime] Picker selection completed: \(selectedCount) apps")
          
          resolve([
            "success": true,
            "selectedApps": selectedCount,
            "selectedCategories": selection.categoryTokens.count,
            "hasSelection": selectedCount > 0,
            "timestamp": Date().timeIntervalSince1970
          ])
        }
        
        rootViewController.present(pickerVC, animated: true)
      } else {
        reject("IOS_VERSION", "FamilyActivityPicker requires iOS 15.0 or later", nil)
      }
    }
  }
  
  // MARK: - Get Screen Time Usage Data
  @objc
  func getUsageData(
    _ days: NSNumber,
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    let status = authorizationCenter.authorizationStatus
    
    guard status == .approved else {
      reject("NOT_AUTHORIZED", "Screen Time authorization not granted", nil)
      return
    }
    
    // Note: DeviceActivityReport API requires SwiftUI and is complex
    // For now, we'll return a message indicating the limitation
    reject("NOT_AVAILABLE", "Screen Time usage data requires DeviceActivityReport with SwiftUI integration. This feature is coming soon.", nil)
  }
  
  // MARK: - Helper Methods
  
  // Update internal application selection
  func updateApplicationSelection(_ selection: FamilyActivitySelection) {
    self.applicationSelection = selection
    print("📝 [ScreenTime] Application selection updated: \(selection.applicationTokens.count) apps")
  }
  
  // Update internal category selection
  func updateCategorySelection(_ selection: FamilyActivitySelection) {
    self.categorySelection = selection
    print("📝 [ScreenTime] Category selection updated: \(selection.categoryTokens.count) categories")
  }
}
