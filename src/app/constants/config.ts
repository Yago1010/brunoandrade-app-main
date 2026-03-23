import Constants from "expo-constants";

export const CONFIG = {
  SUPERWALL_IOS_KEY: Constants.expoConfig?.extra?.superwallIosKey || "",
  SUPERWALL_ANDROID_KEY: Constants.expoConfig?.extra?.superwallAndroidKey || "",
  REVENUECAT_IOS_KEY: Constants.expoConfig?.extra?.revenueCatIosKey || "",
  REVENUECAT_ANDROID_KEY:
    Constants.expoConfig?.extra?.revenueCatAndroidKey || "",
  ENVIRONMENT: Constants.expoConfig?.extra?.environment,
} as const;
