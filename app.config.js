require("dotenv").config();
const appJson = require("./app.json");

module.exports = {
  ...appJson.expo,
  owner: "joaopbatista",
  extra: {
    eas: {
      projectId: "21cc6640-9f46-4b3c-be0e-e31f586132db",
    },
    superwallIosKey: process.env.SUPERWALL_IOS_KEY || process.env.EXPO_PUBLIC_SUPERWALL_IOS_KEY || "",
    superwallAndroidKey: process.env.SUPERWALL_ANDROID_KEY || process.env.EXPO_PUBLIC_SUPERWALL_ANDROID_KEY || "",
    revenueCatIosKey: process.env.REVENUECAT_IOS_KEY || process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY || "",
    revenueCatAndroidKey: process.env.REVENUECAT_ANDROID_KEY || process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY || "",
    environment: process.env.ENVIRONMENT,
  },
};
