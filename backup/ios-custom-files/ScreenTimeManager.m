#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(ScreenTimeManager, NSObject)

// MARK: - Authorization Methods

// Request Screen Time authorization
RCT_EXTERN_METHOD(requestAuthorization:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Check current authorization status
RCT_EXTERN_METHOD(checkAuthorizationStatus:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Revoke authorization
RCT_EXTERN_METHOD(revokeAuthorization:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// MARK: - Blocking Methods

// Block applications using current selection
RCT_EXTERN_METHOD(blockApplications:(NSArray *)applicationTokenStrings
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Unblock all applications
RCT_EXTERN_METHOD(unblockApplications:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Block apps by bundle IDs
RCT_EXTERN_METHOD(blockAppsByBundleIds:(NSArray *)bundleIds
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Block categories
RCT_EXTERN_METHOD(blockCategories:(NSArray *)categoryNames
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Discourage applications (show warning)
RCT_EXTERN_METHOD(discourageApplications:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// MARK: - Time Limit Methods

// Set daily time limit
RCT_EXTERN_METHOD(setDailyTimeLimit:(nonnull NSNumber *)limitInMinutes
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// MARK: - Scheduling Methods

// Schedule blocking for specific time range
RCT_EXTERN_METHOD(scheduleBlocking:(nonnull NSNumber *)startHour
                  startMinute:(nonnull NSNumber *)startMinute
                  endHour:(nonnull NSNumber *)endHour
                  endMinute:(nonnull NSNumber *)endMinute
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Stop scheduled blocking
RCT_EXTERN_METHOD(stopScheduledBlocking:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// MARK: - Management Methods

// Clear all restrictions
RCT_EXTERN_METHOD(clearAllRestrictions:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Get current restrictions
RCT_EXTERN_METHOD(getCurrentRestrictions:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Store application selection
RCT_EXTERN_METHOD(storeApplicationSelection:(NSDictionary *)selection
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// MARK: - Focus Session Methods

// Block apps for focus session
RCT_EXTERN_METHOD(blockAppsForFocusSession:(NSArray *)bundleIds
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Unblock apps after focus session
RCT_EXTERN_METHOD(unblockAppsAfterFocusSession:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Show app picker
RCT_EXTERN_METHOD(showAppPicker:(NSArray *)currentBundleIds
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Get Screen Time usage data
RCT_EXTERN_METHOD(getUsageData:(nonnull NSNumber *)days
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// Require main queue setup
+ (BOOL)requiresMainQueueSetup
{
  return YES;
}

@end
