import type { Timestamp } from "firebase/firestore";

export interface IDailyStats {
  userId: string;
  date: string;
  totalFocusTime: number;
  sessionsCount: number;
  completedSessions: number;
  abandonedSessions: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface IUpdateDailyStatsData {
  totalFocusTime: number;
  sessionsCount: number;
  completedSessions: number;
  abandonedSessions: number;
}
