import {
  collection,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";

import { db } from "../../app/config/firebase";
import { getLocalDateString } from "../../utils/dateUtils";

import type {
  IDailyStats,
  IUpdateDailyStatsData,
} from "../../shared/types/dailyStats";

const COLLECTION_NAME = "dailyStats";

export const dailyStatsService = {
  async updateDailyStats(
    userId: string,
    date: string,
    data: Partial<IUpdateDailyStatsData>
  ): Promise<void> {
    try {
      const docId = `${userId}_${date}`;
      const statsRef = doc(db, COLLECTION_NAME, docId);
      const statsSnap = await getDoc(statsRef);

      if (statsSnap.exists()) {
        const currentData = statsSnap.data() as IDailyStats;
        await updateDoc(statsRef, {
          totalFocusTime:
            (currentData.totalFocusTime || 0) + (data.totalFocusTime || 0),
          sessionsCount:
            (currentData.sessionsCount || 0) + (data.sessionsCount || 0),
          completedSessions:
            (currentData.completedSessions || 0) +
            (data.completedSessions || 0),
          abandonedSessions:
            (currentData.abandonedSessions || 0) +
            (data.abandonedSessions || 0),
          updatedAt: Timestamp.now(),
        });
      } else {
        await setDoc(statsRef, {
          userId,
          date,
          totalFocusTime: data.totalFocusTime || 0,
          sessionsCount: data.sessionsCount || 0,
          completedSessions: data.completedSessions || 0,
          abandonedSessions: data.abandonedSessions || 0,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        });
      }
    } catch (error) {
      console.error("❌ [DailyStatsService] Error updating stats:", error);
      throw error;
    }
  },

  async getDailyStats(userId: string, date: string): Promise<IDailyStats | null> {
    try {
      const docId = `${userId}_${date}`;
      const statsRef = doc(db, COLLECTION_NAME, docId);
      const statsSnap = await getDoc(statsRef);

      if (statsSnap.exists()) {
        return statsSnap.data() as IDailyStats;
      }

      return null;
    } catch (error) {
      console.error("❌ [DailyStatsService] Error getting stats:", error);
      throw error;
    }
  },

  async getTodayStats(userId: string): Promise<IDailyStats | null> {
    const today = getLocalDateString();
    return this.getDailyStats(userId, today);
  },
};

