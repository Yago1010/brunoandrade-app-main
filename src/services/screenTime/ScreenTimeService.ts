import { NativeModules, Platform } from "react-native";

const { ScreenTimeManager } = NativeModules;

const isNativeModuleAvailable = (): boolean => {
  return (
    Platform.OS === "ios" &&
    ScreenTimeManager !== null &&
    ScreenTimeManager !== undefined
  );
};

export interface IScreenTimeAuthStatus {
  status: "granted" | "denied" | "not_determined" | "unknown";
  authorized: boolean;
}

export interface IBlockAppsResult {
  success: boolean;
  message?: string;
  blockedApps?: number;
  blockedCategories?: number;
  blockedWebDomains?: number;
  discouragedApps?: number;
}

export interface ICurrentRestrictions {
  authorized: boolean;
  hasBlockedApps: boolean;
  hasBlockedCategories: boolean;
  hasBlockedWebDomains: boolean;
  blockedAppsCount: number;
  blockedCategoriesCount: number;
}

export interface IScheduleConfig {
  startHour: number;
  startMinute: number;
  endHour: number;
  endMinute: number;
}

export interface IScheduleResult {
  success: boolean;
  schedule?: {
    start: string;
    end: string;
    repeats: boolean;
  };
  message?: string;
}

class ScreenTimeService {
  async requestAuthorization(): Promise<IScreenTimeAuthStatus> {
    if (!isNativeModuleAvailable()) {
      throw new Error(
        "Screen Time native module not available. Please configure Xcode project. See SCREEN_TIME_SETUP.md"
      );
    }

    try {
      const result = await ScreenTimeManager.requestAuthorization();
      return result as IScreenTimeAuthStatus;
    } catch (error) {
      throw error;
    }
  }

  async checkAuthorizationStatus(): Promise<IScreenTimeAuthStatus> {
    if (!isNativeModuleAvailable()) {
      return {
        status: "unknown",
        authorized: false,
      };
    }

    try {
      const result = await ScreenTimeManager.checkAuthorizationStatus();
      return result as IScreenTimeAuthStatus;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Revoke Screen Time authorization
   * This will remove the authorization granted to the app
   */
  async revokeAuthorization(): Promise<{ success: boolean }> {
    if (Platform.OS !== "ios") {
      return { success: false };
    }

    try {
      const result = await ScreenTimeManager.revokeAuthorization();
      return result as { success: boolean };
    } catch (error) {
      throw error;
    }
  }

  async blockApplications(
    applicationTokens: string[] = []
  ): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time blocking is only available on iOS");
    }

    try {
      const result =
        await ScreenTimeManager.blockApplications(applicationTokens);
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Unblock all currently blocked applications
   */
  async unblockApplications(): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.unblockApplications();
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async blockAppsByBundleIds(bundleIds: string[]): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.blockAppsByBundleIds(bundleIds);
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async blockCategories(categoryNames: string[]): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.blockCategories(categoryNames);
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async discourageApplications(): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.discourageApplications();
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async setDailyTimeLimit(limitInMinutes: number): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    if (limitInMinutes <= 0) {
      throw new Error("Time limit must be greater than 0");
    }

    try {
      const result = await ScreenTimeManager.setDailyTimeLimit(limitInMinutes);
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async scheduleBlocking(config: IScheduleConfig): Promise<IScheduleResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    const { startHour, startMinute, endHour, endMinute } = config;

    if (
      startHour < 0 ||
      startHour > 23 ||
      endHour < 0 ||
      endHour > 23 ||
      startMinute < 0 ||
      startMinute > 59 ||
      endMinute < 0 ||
      endMinute > 59
    ) {
      throw new Error("Invalid time values");
    }

    try {
      const result = await ScreenTimeManager.scheduleBlocking(
        startHour,
        startMinute,
        endHour,
        endMinute
      );
      return result as IScheduleResult;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Stop all scheduled blocking
   */
  async stopScheduledBlocking(): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.stopScheduledBlocking();
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async clearAllRestrictions(): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.clearAllRestrictions();
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async getCurrentRestrictions(): Promise<ICurrentRestrictions> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.getCurrentRestrictions();
      return result as ICurrentRestrictions;
    } catch (error) {
      throw error;
    }
  }

  async storeApplicationSelection(
    selection: Record<string, any>
  ): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result =
        await ScreenTimeManager.storeApplicationSelection(selection);
      return result as IBlockAppsResult;
    } catch (error) {
      throw error;
    }
  }

  async blockAppsForFocusSession(
    selectionJSON: string
  ): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      await this.applyShieldFromJSON(selectionJSON);

      const selection = JSON.parse(selectionJSON);
      const appCount = selection?.applicationTokens?.length || 0;

      return {
        success: true,
        blockedApps: appCount,
        blockedCategories: selection?.categoryTokens?.length || 0,
      } as IBlockAppsResult;
    } catch (error) {
      console.error(
        "❌ [ScreenTimeService] Error blocking apps for focus:",
        error
      );
      throw error;
    }
  }

  async unblockAppsAfterFocusSession(): Promise<IBlockAppsResult> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.unblockAppsAfterFocusSession();
      return result as IBlockAppsResult;
    } catch (error) {
      console.error("❌ [ScreenTimeService] Error unblocking apps:", error);
      throw error;
    }
  }

  async showAppPicker(currentBundleIds: string[] = []): Promise<{ 
    success: boolean; 
    selectedApps: number; 
    selectedCategories: number;
    hasSelection: boolean;
    timestamp: number;
  }> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.showAppPicker(currentBundleIds);
      return result as { 
        success: boolean; 
        selectedApps: number; 
        selectedCategories: number;
        hasSelection: boolean;
        timestamp: number;
      };
    } catch (error) {
      console.error("❌ [ScreenTimeService] Error showing app picker:", error);
      throw error;
    }
  }

  async getUsageData(days: number = 7): Promise<any> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.getUsageData(days);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async openPickerWithSelection(selectionJSON?: string): Promise<{
    success: boolean;
    selectedApps: number;
    selectedCategories: number;
    hasSelection: boolean;
    selectionJSON?: string;
    timestamp?: number;
  }> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.openPickerWithSelection(
        selectionJSON || null
      );
      return result as {
        success: boolean;
        selectedApps: number;
        selectedCategories: number;
        hasSelection: boolean;
        selectionJSON?: string;
        timestamp?: number;
      };
    } catch (error) {
      throw error;
    }
  }

  async getCurrentSelection(): Promise<string | null> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      const result = await ScreenTimeManager.getCurrentSelection();
      return result as string | null;
    } catch (error) {
      throw error;
    }
  }

  async applyShieldFromJSON(selectionJSON: string): Promise<void> {
    if (Platform.OS !== "ios") {
      throw new Error("Screen Time is only available on iOS");
    }

    try {
      ScreenTimeManager.applyShieldFromJSON(selectionJSON);
    } catch (error) {
      throw error;
    }
  }

  isAvailable(): boolean {
    return isNativeModuleAvailable();
  }
}

export const screenTimeService = new ScreenTimeService();
