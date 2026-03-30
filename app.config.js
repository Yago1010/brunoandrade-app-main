require("dotenv").config();
const appJson = require("./app.json");

module.exports = {
  ...appJson.expo,
  owner: "yago-app",
  extra: {
    eas: {
      projectId: "86b65045-d63f-4dd6-ae62-edec6d9917fe",
    },
    superwallIosKey: process.env.SUPERWALL_IOS_KEY || process.env.EXPO_PUBLIC_SUPERWALL_IOS_KEY || "",
    superwallAndroidKey: process.env.SUPERWALL_ANDROID_KEY || process.env.EXPO_PUBLIC_SUPERWALL_ANDROID_KEY || "",
    revenueCatIosKey: process.env.REVENUECAT_IOS_KEY || process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY || "",
    revenueCatAndroidKey: process.env.REVENUECAT_ANDROID_KEY || process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY || "",
    environment: process.env.ENVIRONMENT,
    googleWebClientId:
      process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
      "708709298557-1dugbg0pef9fkp8slmd4m47ss79p8udg.apps.googleusercontent.com",
    googleIosClientId:
      process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ||
      "708709298557-o63uue8knet0taebs2poqlh0fnkirvbb.apps.googleusercontent.com",
  },
};
