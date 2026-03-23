import type { Timestamp } from "firebase/firestore";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

import { db } from "../../app/config/firebase";
import { getLocalDateString, getDaysDifference } from "../../utils/dateUtils";

import { protocolService } from "./protocolService";

const COMPLETED_DAYS_COLLECTION = "completedDays";

export interface ICompletedDay {
  userId: string;
  date: string;
  completedTasks: string[];
  totalTasks: number;
  allTasksCompleted: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface IInCourseTask {
  protocolId: string;
  startDate: string;
  startTime: Timestamp;
  expectedEndTime: Timestamp;
}

export interface IDailyJournalResponses {
  dayReview: string;
  gratitude: string;
  learned: string;
}

export interface ICompletedDaysData {
  userId: string;
  completedDays: {
    [date: string]: {
      completedTasks: string[];
      totalTasks: number;
      allTasksCompleted: boolean;
      journalResponses?: {
        [protocolId: string]: IDailyJournalResponses;
      };
      earnedRewardId?: string;
      baseRewardId?: string;
      inCourseTasks?: IInCourseTask[];
      wokeUpOnTime?: boolean;
      sawFailure?: boolean;
      wokeUpTime?: Timestamp;
      sleepModeStartedAt?: Timestamp;
      createdAt: Timestamp;
      updatedAt: Timestamp;
    };
  };
  currentDay: number;
  longestStreak: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export const completedDaysService = {
  async getCompletedDays(userId: string): Promise<ICompletedDaysData | null> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data() as ICompletedDaysData;
      }

      const newData: ICompletedDaysData = {
        userId,
        completedDays: {},
        currentDay: 1,
        longestStreak: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(docRef, newData);
      return newData;
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Get completed days error:",
        error
      );
      throw error;
    }
  },

  async initializeDay(
    userId: string,
    date: string,
    totalTasks: number
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (docSnap.exists()) {
        data = docSnap.data() as ICompletedDaysData;
      } else {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date]) {
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        await setDoc(docRef, {
          ...data,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error("❌ [CompletedDaysService] Initialize day error:", error);
      throw error;
    }
  },

  async markWokeUpOnTime(
    userId: string,
    date: string,
    wokeUpOnTime: boolean
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (!docSnap.exists()) {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      } else {
        data = docSnap.data() as ICompletedDaysData;
      }

      if (!data.completedDays[date]) {
        const allProtocols = await protocolService.getAllProtocols();
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocols.length,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      data.completedDays[date].wokeUpOnTime = wokeUpOnTime;
      if (!data.completedDays[date].wokeUpTime) {
        data.completedDays[date].wokeUpTime = serverTimestamp();
      }
      data.completedDays[date].updatedAt = serverTimestamp();

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Mark woke up on time error:",
        error
      );
      throw error;
    }
  },

  async markSleepModeStarted(userId: string, date: string): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (!docSnap.exists()) {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      } else {
        data = docSnap.data() as ICompletedDaysData;
      }

      if (!data.completedDays[date]) {
        const allProtocols = await protocolService.getAllProtocols();
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocols.length,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date].sleepModeStartedAt) {
        data.completedDays[date].sleepModeStartedAt = serverTimestamp();
        data.completedDays[date].updatedAt = serverTimestamp();

        await setDoc(docRef, {
          ...data,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Mark sleep mode started error:",
        error
      );
      throw error;
    }
  },

  async markSawFailure(
    userId: string,
    date: string,
    sawFailure: boolean
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (!docSnap.exists()) {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      } else {
        data = docSnap.data() as ICompletedDaysData;
      }

      if (!data.completedDays[date]) {
        const allProtocols = await protocolService.getAllProtocols();
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocols.length,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      data.completedDays[date].sawFailure = sawFailure;
      if (!data.completedDays[date].wokeUpTime) {
        data.completedDays[date].wokeUpTime = serverTimestamp();
      }
      data.completedDays[date].updatedAt = serverTimestamp();

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("❌ [CompletedDaysService] Mark saw failure error:", error);
      throw error;
    }
  },

  async getDayData(
    userId: string,
    date: string
  ): Promise<{
    wokeUpOnTime?: boolean;
    sawFailure?: boolean;
  } | null> {
    try {
      const completedDaysData = await this.getCompletedDays(userId);
      const dayData = completedDaysData?.completedDays[date];

      if (!dayData) {
        return null;
      }

      return {
        wokeUpOnTime: dayData.wokeUpOnTime,
        sawFailure: dayData.sawFailure,
      };
    } catch (error) {
      console.error("❌ [CompletedDaysService] Get day data error:", error);
      return null;
    }
  },

  async completeTask(
    userId: string,
    date: string,
    protocolId: string,
    allProtocols: string[]
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (docSnap.exists()) {
        data = docSnap.data() as ICompletedDaysData;
      } else {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date]) {
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocols.length,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date].inCourseTasks) {
        data.completedDays[date].inCourseTasks = [];
      }

      if (data.completedDays[date].totalTasks === undefined) {
        data.completedDays[date].totalTasks = allProtocols.length;
      }

      if (!data.completedDays[date].completedTasks.includes(protocolId)) {
        data.completedDays[date].completedTasks.push(protocolId);
      }

      const allCompleted =
        data.completedDays[date].completedTasks.length ===
        data.completedDays[date].totalTasks;
      data.completedDays[date].allTasksCompleted = allCompleted;
      data.completedDays[date].updatedAt = serverTimestamp();

      if (data.completedDays[date].inCourseTasks) {
        data.completedDays[date].inCourseTasks = data.completedDays[
          date
        ].inCourseTasks!.filter((task) => task.protocolId !== protocolId);
      }

      this.updateDayAndStreak(data);

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("❌ [CompletedDaysService] Complete task error:", error);
      throw error;
    }
  },

  async uncompleteTask(
    userId: string,
    date: string,
    protocolId: string
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return;
      }

      const data = docSnap.data() as ICompletedDaysData;

      if (!data.completedDays[date]) {
        return;
      }

      data.completedDays[date].completedTasks = data.completedDays[
        date
      ].completedTasks.filter((id) => id !== protocolId);
      data.completedDays[date].allTasksCompleted = false;
      data.completedDays[date].updatedAt = serverTimestamp();

      this.updateDayAndStreak(data);

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("❌ [CompletedDaysService] Uncomplete task error:", error);
      throw error;
    }
  },

  updateDayAndStreak(data: ICompletedDaysData): void {
    const sortedDates = Object.keys(data.completedDays)
      .filter((date) => {
        const dayData = data.completedDays[date];
        if (dayData.allTasksCompleted) {
          const totalTasks =
            dayData.totalTasks ?? dayData.completedTasks.length;
          return dayData.completedTasks.length === totalTasks && totalTasks > 0;
        }
        if (dayData.sleepModeStartedAt) {
          return true;
        }
        return false;
      })
      .sort((a, b) => b.localeCompare(a));

    if (sortedDates.length === 0) {
      data.currentDay = 1;
      data.longestStreak = 0;
      return;
    }

    const today = getLocalDateString();
    const mostRecentCompletedDate = sortedDates[0];

    const diffDays = getDaysDifference(today, mostRecentCompletedDate);

    if (diffDays > 1) {
      const yesterday = getLocalDateString(
        new Date(Date.now() - 24 * 60 * 60 * 1000)
      );
      const yesterdayData = data.completedDays[yesterday];
      if (!yesterdayData?.sleepModeStartedAt) {
        data.currentDay = 1;
      }
    } else {
      let consecutiveDays = 0;
      const checkDateParts = mostRecentCompletedDate.split("-").map(Number);
      let checkDate = new Date(
        checkDateParts[0],
        checkDateParts[1] - 1,
        checkDateParts[2]
      );

      while (true) {
        const checkDateStr = getLocalDateString(checkDate);

        if (
          sortedDates.includes(checkDateStr) &&
          data.completedDays[checkDateStr]?.allTasksCompleted
        ) {
          consecutiveDays++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          const dayData = data.completedDays[checkDateStr];
          if (dayData?.sleepModeStartedAt) {
            checkDate.setDate(checkDate.getDate() - 1);
            continue;
          }
          break;
        }
      }

      data.currentDay = diffDays === 0 ? consecutiveDays : consecutiveDays + 1;
    }

    let longestStreak = 0;
    let currentStreak = 0;
    let prevDate: string | null = null;

    const ascendingDates = [...sortedDates].sort((a, b) => a.localeCompare(b));

    for (const date of ascendingDates) {
      if (prevDate === null) {
        currentStreak = 1;
      } else {
        const prev = new Date(prevDate);
        const curr = new Date(date);
        const diffDays = Math.floor(
          (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (diffDays === 1) {
          currentStreak++;
        } else {
          longestStreak = Math.max(longestStreak, currentStreak);
          currentStreak = 1;
        }
      }
      prevDate = date;
    }

    data.longestStreak = Math.max(longestStreak, currentStreak);
  },

  async getCurrentDay(userId: string): Promise<number> {
    try {
      const data = await this.getCompletedDays(userId);
      if (!data) return 1;

      const storedCurrentDay = data.currentDay;

      this.updateDayAndStreak(data);

      if (data.currentDay !== storedCurrentDay) {
        const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
        await setDoc(
          docRef,
          {
            currentDay: data.currentDay,
            longestStreak: data.longestStreak,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      }

      return data.currentDay;
    } catch (error) {
      console.error("❌ [CompletedDaysService] Get current day error:", error);
      return 1;
    }
  },

  async completeDailyJournal(
    userId: string,
    date: string,
    protocolId: string,
    allProtocolIds: string[],
    journalResponses: IDailyJournalResponses
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (docSnap.exists()) {
        data = docSnap.data() as ICompletedDaysData;
      } else {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date]) {
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocolIds.length,
          allTasksCompleted: false,
          journalResponses: {},
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date].inCourseTasks) {
        data.completedDays[date].inCourseTasks = [];
      }

      if (!data.completedDays[date].journalResponses) {
        data.completedDays[date].journalResponses = {};
      }

      data.completedDays[date].journalResponses![protocolId] = journalResponses;

      if (data.completedDays[date].totalTasks === undefined) {
        data.completedDays[date].totalTasks = allProtocolIds.length;
      }

      if (!data.completedDays[date].completedTasks.includes(protocolId)) {
        data.completedDays[date].completedTasks.push(protocolId);
      }

      const allCompleted =
        data.completedDays[date].completedTasks.length ===
        data.completedDays[date].totalTasks;
      data.completedDays[date].allTasksCompleted = allCompleted;
      data.completedDays[date].updatedAt = serverTimestamp();

      if (data.completedDays[date].inCourseTasks) {
        data.completedDays[date].inCourseTasks = data.completedDays[
          date
        ].inCourseTasks!.filter((task) => task.protocolId !== protocolId);
      }

      this.updateDayAndStreak(data);

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Complete daily journal error:",
        error
      );
      throw error;
    }
  },

  async addInCourseTask(
    userId: string,
    date: string,
    inCourseTask: IInCourseTask
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (docSnap.exists()) {
        data = docSnap.data() as ICompletedDaysData;
      } else {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date]) {
        const allProtocols = await protocolService.getAllProtocols();
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocols.length,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date].inCourseTasks) {
        data.completedDays[date].inCourseTasks = [];
      }

      data.completedDays[date].inCourseTasks = data.completedDays[
        date
      ].inCourseTasks!.filter(
        (task) => task.protocolId !== inCourseTask.protocolId
      );

      data.completedDays[date].inCourseTasks!.push(inCourseTask);
      data.completedDays[date].updatedAt = serverTimestamp();

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Add in-course task error:",
        error
      );
      throw error;
    }
  },

  async removeInCourseTask(
    userId: string,
    date: string,
    protocolId: string
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return;
      }

      const data = docSnap.data() as ICompletedDaysData;

      if (
        !data.completedDays[date] ||
        !data.completedDays[date].inCourseTasks
      ) {
        return;
      }

      data.completedDays[date].inCourseTasks = data.completedDays[
        date
      ].inCourseTasks!.filter((task) => task.protocolId !== protocolId);
      data.completedDays[date].updatedAt = serverTimestamp();

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Remove in-course task error:",
        error
      );
      throw error;
    }
  },

  async getInCourseTasks(
    userId: string,
    date: string
  ): Promise<IInCourseTask[]> {
    try {
      const data = await this.getCompletedDays(userId);
      if (!data || !data.completedDays[date]) {
        return [];
      }

      return data.completedDays[date].inCourseTasks || [];
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Get in-course tasks error:",
        error
      );
      return [];
    }
  },

  async saveEarnedReward(
    userId: string,
    date: string,
    rewardId: string
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (docSnap.exists()) {
        data = docSnap.data() as ICompletedDaysData;
      } else {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date]) {
        const allProtocols = await protocolService.getAllProtocols();
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocols.length,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      data.completedDays[date].earnedRewardId = rewardId;
      data.completedDays[date].updatedAt = serverTimestamp();

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error(
        "❌ [CompletedDaysService] Save earned reward error:",
        error
      );
      throw error;
    }
  },

  async saveBaseReward(
    userId: string,
    date: string,
    rewardId: string
  ): Promise<void> {
    try {
      const docRef = doc(db, COMPLETED_DAYS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      let data: ICompletedDaysData;

      if (docSnap.exists()) {
        data = docSnap.data() as ICompletedDaysData;
      } else {
        data = {
          userId,
          completedDays: {},
          currentDay: 1,
          longestStreak: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      if (!data.completedDays[date]) {
        const allProtocols = await protocolService.getAllProtocols();
        data.completedDays[date] = {
          completedTasks: [],
          totalTasks: allProtocols.length,
          allTasksCompleted: false,
          inCourseTasks: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
      }

      data.completedDays[date].baseRewardId = rewardId;
      data.completedDays[date].updatedAt = serverTimestamp();

      await setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("❌ [CompletedDaysService] Save base reward error:", error);
      throw error;
    }
  },
};
