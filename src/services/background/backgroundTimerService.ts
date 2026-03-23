import { NativeModules, Platform, AppState } from "react-native";

interface IBackgroundTimerUpdaterModule {
  registerBackgroundTask: () => Promise<boolean>;
  scheduleBackgroundUpdate: () => Promise<boolean>;
  scheduleUpdatesForTimer: (totalTimeSeconds: number) => Promise<number>;
}

const { BackgroundTimerUpdater } = NativeModules as {
  BackgroundTimerUpdater?: IBackgroundTimerUpdaterModule;
};

class BackgroundTimerService {
  private isRegistered = false;

  async register(): Promise<boolean> {
    if (Platform.OS !== "ios" || !BackgroundTimerUpdater) {
      return false;
    }

    if (this.isRegistered) {
      return true;
    }

    try {
      await BackgroundTimerUpdater.registerBackgroundTask();
      this.isRegistered = true;
      return true;
    } catch (error) {
      console.error(
        "[BackgroundTimer] Error registering background task:",
        error
      );
      return false;
    }
  }

  async scheduleUpdate(): Promise<boolean> {
    if (
      Platform.OS !== "ios" ||
      !BackgroundTimerUpdater ||
      !this.isRegistered
    ) {
      return false;
    }

    try {
      await BackgroundTimerUpdater.scheduleBackgroundUpdate();
      return true;
    } catch (error) {
      console.error("[BackgroundTimer] Error scheduling update:", error);
      return false;
    }
  }

  async scheduleUpdatesForTimer(totalTimeSeconds: number): Promise<number> {
    if (
      Platform.OS !== "ios" ||
      !BackgroundTimerUpdater ||
      !this.isRegistered
    ) {
      //Widget will still work - it calculates time locally
      return 0;
    }

    try {
      //Widget updates every second via TimelineView, so we only need final update
      const count =
        await BackgroundTimerUpdater.scheduleUpdatesForTimer(totalTimeSeconds);
      return count;
    } catch {
      return 0;
    }
  }

  async setup(): Promise<void> {
    if (Platform.OS !== "ios") {
      return;
    }

    try {
      await this.register();
      await this.scheduleUpdate();
    } catch {
      //Silently fail
    }
  }
}

export const backgroundTimerService = new BackgroundTimerService();
