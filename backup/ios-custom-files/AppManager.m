//
//  AppManager.m
//  GetOut
//
//  Bridge para o módulo Swift AppManager
//

#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(AppManager, NSObject)

RCT_EXTERN_METHOD(getInstalledApps:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end

