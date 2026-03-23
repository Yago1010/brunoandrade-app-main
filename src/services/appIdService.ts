import * as Keychain from "react-native-keychain";
import uuid from "react-native-uuid";

import { storage } from "../app/config/mmkv";

const APP_ID_KEY = "froide_app_id";
const KEYCHAIN_SERVICE = "FroideAppId";

export class AppIdService {
  private static instance: AppIdService;
  private appId: string | null = null;

  private constructor() {}

  static getInstance(): AppIdService {
    if (!AppIdService.instance) {
      AppIdService.instance = new AppIdService();
    }
    return AppIdService.instance;
  }

  async getOrCreateAppId(): Promise<string> {
    if (this.appId) {
      return this.appId;
    }

    const existingAppId = await this.getStoredAppId();
    if (existingAppId) {
      this.appId = existingAppId;
      return existingAppId;
    }

    const newAppId = uuid.v4() as string;
    await this.saveAppId(newAppId);
    this.appId = newAppId;
    return newAppId;
  }

  async hasAppId(): Promise<boolean> {
    if (this.appId) {
      return true;
    }

    const stored = await this.getStoredAppId();
    return !!stored;
  }

  async resetAppId(): Promise<string> {
    this.appId = null;

    try {
      await Keychain.resetInternetCredentials(KEYCHAIN_SERVICE);
    } catch {}

    storage.delete(APP_ID_KEY);

    return this.getOrCreateAppId();
  }

  private async getStoredAppId(): Promise<string | null> {
    try {
      const credentials =
        await Keychain.getInternetCredentials(KEYCHAIN_SERVICE);
      if (credentials && credentials.password) {
        return credentials.password;
      }
    } catch (error) {}

    try {
      const stored = storage.getString(APP_ID_KEY);
      return stored || null;
    } catch (error) {
      return null;
    }
  }

  private async saveAppId(appId: string): Promise<void> {
    try {
      await Keychain.setInternetCredentials(KEYCHAIN_SERVICE, "appId", appId);
    } catch (error) {
      try {
        storage.set(APP_ID_KEY, appId);
      } catch (mmkvError) {
        throw new Error("Failed to save appId");
      }
    }
  }
}

export const appIdService = AppIdService.getInstance();
