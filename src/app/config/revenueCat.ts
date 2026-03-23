import { Platform } from "react-native";
import Purchases, {
  PURCHASES_ARE_COMPLETED_BY_TYPE,
  STOREKIT_VERSION,
} from "react-native-purchases";

export const configureRevenueCat = async (): Promise<void> => {
  if (__DEV__) {
    Purchases.setLogLevel(Purchases.LOG_LEVEL.ERROR);
  }

  const apiKey =
    Platform.OS === "ios"
      ? process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY ||
        process.env.REVENUECAT_IOS_KEY
      : process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY ||
        process.env.REVENUECAT_ANDROID_KEY;

  if (!apiKey) {
    return;
  }

  try {
    await Purchases.configure({
      apiKey,
      purchasesAreCompletedBy: {
        type: PURCHASES_ARE_COMPLETED_BY_TYPE.MY_APP,
        storeKitVersion: STOREKIT_VERSION.STOREKIT_2,
      },
    });
  } catch {}
};
