#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(BackgroundTimerUpdater, NSObject)

RCT_EXTERN_METHOD(registerBackgroundTask:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(scheduleBackgroundUpdate:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(scheduleUpdatesForTimer:(double)totalTimeSeconds
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end

