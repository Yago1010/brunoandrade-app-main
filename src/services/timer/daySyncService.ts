import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { AppState } from "react-native";

import { db } from "../../app/config/firebase";
import { getLocalDateString } from "../../utils/dateUtils";
import { completedDaysService } from "../firebase/completedDaysService";
import { firestoreService } from "../firebase/firestoreService";
import { rewardService } from "../firebase/rewardService";
import { screenTimeService } from "../screenTime/ScreenTimeService";

import { taskTimerService } from "./taskTimerService";

class DaySyncService {
  private syncInterval: NodeJS.Timeout | null = null;
  private isRunning = false;
  private lastSyncTime = 0;
  private readonly SYNC_INTERVAL_MS = 2000;
  private readonly MIN_SYNC_INTERVAL_MS = 500;

  async syncCurrentDay(userId: string): Promise<void> {
    try {
      await completedDaysService.getCurrentDay(userId);
    } catch {
      //Silently fail
    }
  }

  async checkAndUnblockApps(userId: string): Promise<void> {
    try {
      const activeTimers = taskTimerService.getAllActiveTimers();

      if (activeTimers.length === 0) {
        try {
          const today = new Date().toISOString().split("T")[0];
          const inCourseTasks = await completedDaysService.getInCourseTasks(
            userId,
            today
          );

          if (inCourseTasks.length === 0) {
            if (screenTimeService.isAvailable()) {
              try {
                await screenTimeService.unblockAppsAfterFocusSession();
              } catch {}
            }
          }
        } catch {
          //Silently fail
        }
      }
    } catch {
      //Silently fail
    }
  }

  async processPendingRewards(userId: string): Promise<void> {
    try {
      const yesterday = getLocalDateString(
        new Date(Date.now() - 24 * 60 * 60 * 1000)
      );

      const completedDaysData =
        await completedDaysService.getCompletedDays(userId);
      const yesterdayData = completedDaysData?.completedDays[yesterday];

      if (!yesterdayData || !yesterdayData.sleepModeStartedAt) {
        return;
      }

      const { protocolService } = await import("../firebase/protocolService");
      const allProtocols = await protocolService.getAllProtocols();
      const correctTotalTasks = allProtocols.length;
      const completedCount = yesterdayData.completedTasks.length;

      const needsUpdate =
        yesterdayData.totalTasks !== correctTotalTasks ||
        yesterdayData.totalTasks === 0 ||
        yesterdayData.totalTasks === undefined;

      const allTasksCompleted =
        completedCount === correctTotalTasks && correctTotalTasks > 0;

      const needsAllTasksCompletedUpdate =
        allTasksCompleted && !yesterdayData.allTasksCompleted;

      const needsRewardGrant =
        allTasksCompleted && !yesterdayData.earnedRewardId;

      if (needsUpdate || needsAllTasksCompletedUpdate || needsRewardGrant) {
        const docRef = doc(db, "completedDays", userId);
        const updatedData = await completedDaysService.getCompletedDays(userId);
        if (!updatedData || !updatedData.completedDays[yesterday]) {
          return;
        }

        const dayData = updatedData.completedDays[yesterday];

        if (needsUpdate) {
          dayData.totalTasks = correctTotalTasks;
        }

        if (needsAllTasksCompletedUpdate) {
          dayData.allTasksCompleted = true;
        }

        await setDoc(
          docRef,
          {
            ...updatedData,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );

        if (needsAllTasksCompletedUpdate) {
          completedDaysService.updateDayAndStreak(updatedData);
          await setDoc(
            docRef,
            {
              ...updatedData,
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
        }

        if (needsRewardGrant) {
          const finalData = await completedDaysService.getCompletedDays(userId);
          const finalDayData = finalData?.completedDays[yesterday];

          if (finalDayData) {
            const nextReward = await rewardService.getNextRewardForUser(userId);
            if (nextReward) {
              if (!finalDayData.baseRewardId) {
                await completedDaysService.saveBaseReward(
                  userId,
                  yesterday,
                  nextReward.id
                );
              }

              await rewardService.grantRewardToUser(nextReward.id, userId);
              await completedDaysService.saveEarnedReward(
                userId,
                yesterday,
                nextReward.id
              );
              await firestoreService.incrementUserBalance(
                userId,
                nextReward.value
              );
            }
          }
        }
      }
    } catch {
      //Silently fail
    }
  }

  async processExpiredTimersAndUnblock(userId: string): Promise<void> {
    try {
      await taskTimerService.processExpiredTimers();
      await taskTimerService.processExpiredInCourseTasks(userId);
      await this.processPendingRewards(userId);
      await this.checkAndUnblockApps(userId);
    } catch {
      //Silently fail
    }
  }

  async performSync(userId: string): Promise<void> {
    const now = Date.now();

    if (now - this.lastSyncTime < this.MIN_SYNC_INTERVAL_MS) {
      return;
    }

    this.lastSyncTime = now;

    try {
      await this.syncCurrentDay(userId);
      await this.processExpiredTimersAndUnblock(userId);
    } catch {
      //Silently fail
    }
  }

  start(userId: string): void {
    if (this.isRunning) {
      return;
    }

    this.isRunning = true;

    this.performSync(userId).catch(() => {});

    this.syncInterval = setInterval(() => {
      this.performSync(userId).catch(() => {});
    }, this.SYNC_INTERVAL_MS);

    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (nextAppState === "active") {
        this.performSync(userId).catch(() => {});
      }
    });

    (this as any).appStateSubscription = subscription;
  }

  stop(): void {
    if (!this.isRunning) {
      return;
    }

    this.isRunning = false;

    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }

    const subscription = (this as any).appStateSubscription;
    if (subscription) {
      subscription.remove();
      (this as any).appStateSubscription = null;
    }
  }

  async forceSync(userId: string): Promise<void> {
    this.lastSyncTime = 0;
    await this.performSync(userId);
  }
}

export const daySyncService = new DaySyncService();
