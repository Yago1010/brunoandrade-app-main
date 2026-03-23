import { NativeModules, Platform } from "react-native";

interface ILiveActivitiesModule {
  startActivity: (data: {
    protocolId: string;
    protocolTitle: string;
    totalTime: number;
    remainingTime: number;
  }) => Promise<string | null>;
  updateActivity: (
    activityId: string,
    data: {
      remainingTime: number;
    }
  ) => Promise<void>;
  endActivity: (activityId: string) => Promise<void>;
  endAllActivities: () => Promise<void>;
}

const { LiveActivities } = NativeModules as {
  LiveActivities?: ILiveActivitiesModule;
};

class LiveActivitiesService {
  private currentActivityId: string | null = null;

  isAvailable(): boolean {
    const isIOS = Platform.OS === "ios";
    const moduleExists = LiveActivities !== undefined;

    return isIOS && moduleExists;
  }

  async startTimerActivity(
    protocolId: string,
    protocolTitle: string,
    totalTime: number,
    remainingTime: number,
    startTime?: number
  ): Promise<string | null> {
    if (!this.isAvailable() || !LiveActivities) {
      return null;
    }

    if (this.currentActivityId) {
      return this.currentActivityId;
    }

    try {
      const activityId = await LiveActivities.startActivity({
        protocolId,
        protocolTitle,
        totalTime,
        remainingTime,
        startTime: startTime || Date.now(),
      });

      if (activityId) {
        this.currentActivityId = activityId;
        return activityId;
      }
      return null;
    } catch (error) {
      console.error("[LiveActivities] Error starting Live Activity:", error);
      return null;
    }
  }

  async updateTimerActivity(
    remainingTime: number,
    protocolId?: string
  ): Promise<boolean> {
    if (!this.isAvailable() || !LiveActivities) {
      return false;
    }

    let activityIdToUse = this.currentActivityId;
    if (!activityIdToUse && protocolId) {
      const { taskTimerService } = await import("../timer/taskTimerService");
      const activeTimer =
        taskTimerService.getActiveTimerForProtocol(protocolId);
      if (activeTimer?.activityId) {
        activityIdToUse = activeTimer.activityId;
        this.currentActivityId = activityIdToUse;
      }
    }

    if (!activityIdToUse) {
      return false;
    }

    try {
      await LiveActivities.updateActivity(activityIdToUse, {
        remainingTime,
      });
      return true;
    } catch (error) {
      console.error("[LiveActivities] Error updating Live Activity:", error);
      if (error && typeof error === "object" && "code" in error) {
        if (error.code === "NOT_FOUND") {
          this.currentActivityId = null;
        }
      }
      return false;
    }
  }

  setActivityId(activityId: string | null): void {
    this.currentActivityId = activityId;
  }

  async endTimerActivity(): Promise<boolean> {
    if (!this.isAvailable() || !LiveActivities || !this.currentActivityId) {
      return false;
    }

    const activityIdToEnd = this.currentActivityId;
    this.currentActivityId = null;

    try {
      await LiveActivities.endActivity(activityIdToEnd);
      return true;
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        ("message" in error || "code" in error)
      ) {
        const errorMessage =
          "message" in error
            ? String(error.message)
            : "code" in error
              ? String(error.code)
              : "";
        const isNotFoundError =
          errorMessage.includes("not found") ||
          errorMessage.includes("Activity not found") ||
          errorMessage.includes("NOT_FOUND");

        if (isNotFoundError) {
          return true;
        }
      }
      console.error("Error ending Live Activity:", error);
      return false;
    }
  }

  async endAllActivities(): Promise<boolean> {
    if (!this.isAvailable() || !LiveActivities) {
      return false;
    }

    try {
      await LiveActivities.endAllActivities();
      this.currentActivityId = null;
      return true;
    } catch (error) {
      console.error("Error ending all Live Activities:", error);
      return false;
    }
  }

  getCurrentActivityId(): string | null {
    return this.currentActivityId;
  }
}

export const liveActivitiesService = new LiveActivitiesService();
