import Constants from "expo-constants";
import * as Localization from "expo-localization";
import { Platform } from "react-native";

import type { IDeviceInfo } from "./api/leadTypes";

export class DeviceService {
  static getDeviceInfo(): IDeviceInfo {
    return {
      platform: Platform.OS,
      appVersion: Constants.expoConfig?.version || "1.0.0",
      locale: Localization.locale,
      timezone:
        Localization.timezone ||
        Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  }
}

export const deviceService = DeviceService;
