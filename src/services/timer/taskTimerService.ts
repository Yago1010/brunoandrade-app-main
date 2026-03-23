import { Timestamp } from "firebase/firestore";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

import { db } from "../../app/config/firebase";
import { storage } from "../../app/config/mmkv";
import { getLocalDateString } from "../../utils/dateUtils";
import { completedDaysService } from "../firebase/completedDaysService";

const TIMER_STORAGE_KEY = "active_task_timers";

export interface IActiveTimer {
  protocolId: string;
  startTime: number;
  totalTime: number;
  notificationId: string | null;
  userId?: string;
  activityId?: string;
}

interface ITimersMap {
  [protocolId: string]: IActiveTimer;
}

class TaskTimerService {
  private getAllTimers(): ITimersMap {
    const timersStr = storage.getString(TIMER_STORAGE_KEY);
    if (!timersStr) return {};
    try {
      return JSON.parse(timersStr);
    } catch {
      return {};
    }
  }

  private saveAllTimers(timers: ITimersMap): void {
    storage.set(TIMER_STORAGE_KEY, JSON.stringify(timers));
  }

  saveActiveTimer(timer: IActiveTimer): void {
    const timers = this.getAllTimers();
    timers[timer.protocolId] = timer;
    this.saveAllTimers(timers);
  }

  getActiveTimerForProtocol(protocolId: string): IActiveTimer | null {
    const timers = this.getAllTimers();
    return timers[protocolId] || null;
  }

  getAllActiveTimers(): IActiveTimer[] {
    const timers = this.getAllTimers();
    const activeTimers = Object.values(timers).filter((timer) =>
      this.isTimerStillActive(timer)
    );

    const expiredProtocolIds = Object.keys(timers).filter(
      (protocolId) => !this.isTimerStillActive(timers[protocolId])
    );
    if (expiredProtocolIds.length > 0) {
      expiredProtocolIds.forEach((protocolId) => {
        delete timers[protocolId];
      });
      this.saveAllTimers(timers);
    }

    return activeTimers;
  }

  hasActiveTimer(protocolId: string): boolean {
    const timer = this.getActiveTimerForProtocol(protocolId);
    return timer !== null && this.isTimerStillActive(timer);
  }

  /**
   * Check if timer is still active (not expired)
   */
  isTimerStillActive(timer: IActiveTimer): boolean {
    const elapsed = Math.floor((Date.now() - timer.startTime) / 1000);
    return elapsed < timer.totalTime;
  }

  getRemainingTime(timer: IActiveTimer): number {
    const elapsed = Math.floor((Date.now() - timer.startTime) / 1000);
    const remaining = timer.totalTime - elapsed;
    return Math.max(0, remaining);
  }

  clearActiveTimer(protocolId?: string): void {
    if (!protocolId) {
      storage.delete(TIMER_STORAGE_KEY);
      return;
    }

    const timers = this.getAllTimers();
    delete timers[protocolId];
    this.saveAllTimers(timers);
  }

  clearAllTimers(): void {
    storage.delete(TIMER_STORAGE_KEY);
  }

  async startTaskTimer(
    userId: string,
    protocolId: string,
    totalTimeInSeconds: number
  ): Promise<void> {
    try {
      const startDate = getLocalDateString();
      const startTime = Timestamp.now();
      const expectedEndTime = Timestamp.fromMillis(
        Date.now() + totalTimeInSeconds * 1000
      );

      await completedDaysService.addInCourseTask(userId, startDate, {
        protocolId,
        startDate,
        startTime,
        expectedEndTime,
      });
    } catch (error) {
      console.error("Error starting task timer:", error);
      throw error;
    }
  }

  async completeTaskOnTimerExpire(
    userId: string,
    protocolId: string,
    allProtocolIds: string[],
    startDate?: string
  ): Promise<void> {
    try {
      const completionDate = startDate || getLocalDateString();

      const completedDaysData =
        await completedDaysService.getCompletedDays(userId);
      const dayData = completedDaysData?.completedDays[completionDate];
      if (dayData?.completedTasks.includes(protocolId)) {
        this.clearActiveTimer(protocolId);
        await completedDaysService.removeInCourseTask(
          userId,
          completionDate,
          protocolId
        );
        return;
      }

      await completedDaysService.completeTask(
        userId,
        completionDate,
        protocolId,
        allProtocolIds
      );

      await completedDaysService.removeInCourseTask(
        userId,
        completionDate,
        protocolId
      );

      this.clearActiveTimer(protocolId);
    } catch (error) {
      console.error("Error completing task on timer expire:", error);
      throw error;
    }
  }

  getExpiredTimers(): IActiveTimer[] {
    const timers = this.getAllTimers();
    const expired: IActiveTimer[] = [];

    Object.values(timers).forEach((timer) => {
      const elapsed = Math.floor((Date.now() - timer.startTime) / 1000);
      if (elapsed >= timer.totalTime) {
        expired.push(timer);
      }
    });

    return expired;
  }

  async processExpiredTimers(): Promise<void> {
    const expiredTimers = this.getExpiredTimers();

    if (expiredTimers.length === 0) {
      return;
    }

    try {
      if (expiredTimers.length > 0) {
        const { liveActivitiesService } =
          await import("../liveActivities/liveActivitiesService");
        if (liveActivitiesService.isAvailable()) {
          try {
            await liveActivitiesService.endTimerActivity();
          } catch (error) {
            // Silently ignore - activity may already be ended
          }
        }
      }

      const { protocolService } = await import("../firebase/protocolService");
      const allProtocols = await protocolService.getAllProtocols();
      const allProtocolIds = allProtocols.map((p) => p.id);

      for (const timer of expiredTimers) {
        if (!timer.userId) {
          continue;
        }

        try {
          const today = getLocalDateString();
          const yesterday = getLocalDateString(
            new Date(Date.now() - 24 * 60 * 60 * 1000)
          );

          const todayInCourseTasks =
            await completedDaysService.getInCourseTasks(timer.userId, today);
          const yesterdayInCourseTasks =
            await completedDaysService.getInCourseTasks(
              timer.userId,
              yesterday
            );

          const inCourseTask =
            todayInCourseTasks.find((t) => t.protocolId === timer.protocolId) ||
            yesterdayInCourseTasks.find(
              (t) => t.protocolId === timer.protocolId
            );

          const startDate = inCourseTask?.startDate || today;

          if (inCourseTask) {
            const now = Timestamp.now();
            const expectedEndTime = inCourseTask.expectedEndTime;

            if (now.toMillis() < expectedEndTime.toMillis()) {
              continue;
            }
          }

          await this.completeTaskOnTimerExpire(
            timer.userId,
            timer.protocolId,
            allProtocolIds,
            startDate
          );
        } catch (error) {
          console.error(
            `Error processing expired timer for protocol ${timer.protocolId}:`,
            error
          );
        }
      }

      const activeTimersAfterProcessing = this.getAllActiveTimers();
      if (activeTimersAfterProcessing.length === 0) {
        try {
          const { screenTimeService } = await import(
            "../screenTime/ScreenTimeService"
          );
          if (screenTimeService.isAvailable()) {
            const today = getLocalDateString();
            const userIds = new Set(
              expiredTimers.map((t) => t.userId).filter(Boolean) as string[]
            );

            for (const userId of userIds) {
              const inCourseTasks = await completedDaysService.getInCourseTasks(
                userId,
                today
              );
              if (inCourseTasks.length === 0) {
                await screenTimeService.unblockAppsAfterFocusSession();
              }
            }
          }
        } catch (error) {
        }
      }
    } catch (error) {
      console.error("Error processing expired timers:", error);
    }
  }

  async processExpiredInCourseTasks(userId: string): Promise<void> {
    try {
      const today = getLocalDateString();
      const yesterday = getLocalDateString(
        new Date(Date.now() - 24 * 60 * 60 * 1000)
      );

      const todayInCourseTasks =
        await completedDaysService.getInCourseTasks(userId, today);
      const yesterdayInCourseTasks =
        await completedDaysService.getInCourseTasks(userId, yesterday);

      const allInCourseTasks = [...todayInCourseTasks, ...yesterdayInCourseTasks];

      if (allInCourseTasks.length === 0) {
        return;
      }

      const now = Timestamp.now();

      const expiredTasks = allInCourseTasks.filter((task) => {
        return now.toMillis() >= task.expectedEndTime.toMillis();
      });

      if (expiredTasks.length === 0) {
        return;
      }

      const { protocolService } = await import("../firebase/protocolService");
      const allProtocols = await protocolService.getAllProtocols();
      const allProtocolIds = allProtocols.map((p) => p.id);

      const processedDates = new Set<string>();

      for (const expiredTask of expiredTasks) {
        try {
          const completedDaysData =
            await completedDaysService.getCompletedDays(userId);
          const dayData =
            completedDaysData?.completedDays[expiredTask.startDate];

          if (dayData?.completedTasks.includes(expiredTask.protocolId)) {
            await completedDaysService.removeInCourseTask(
              userId,
              expiredTask.startDate,
              expiredTask.protocolId
            );
            continue;
          }

          await this.completeTaskOnTimerExpire(
            userId,
            expiredTask.protocolId,
            allProtocolIds,
            expiredTask.startDate
          );

          processedDates.add(expiredTask.startDate);
        } catch {
          //Silently fail
        }
      }

      for (const date of processedDates) {
        try {
          const completedDaysData =
            await completedDaysService.getCompletedDays(userId);
          const dayData = completedDaysData?.completedDays[date];

          if (dayData && !dayData.allTasksCompleted) {
            const totalTasks = dayData.totalTasks ?? allProtocolIds.length;
            const completedCount = dayData.completedTasks.length;

            if (completedCount === totalTasks && totalTasks > 0) {
              const docRef = doc(db, "completedDays", userId);
              const updatedData =
                await completedDaysService.getCompletedDays(userId);
              if (updatedData && updatedData.completedDays[date]) {
                updatedData.completedDays[date].allTasksCompleted = true;
                updatedData.completedDays[date].updatedAt = serverTimestamp();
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
}

export const taskTimerService = new TaskTimerService();
