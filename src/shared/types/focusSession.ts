import type { Timestamp } from "firebase/firestore";

export interface IFocusSession {
  id: string;
  userId: string;
  duration: number;
  startedAt: Timestamp;
  endedAt?: Timestamp;
  type?: "pomodoro" | "deep_work" | "custom";
  completed: boolean;
  blockedApps?: string[];
}

export interface ICreateFocusSessionData {
  userId: string;
  duration: number;
  type?: "pomodoro" | "deep_work" | "custom";
  blockedApps?: string[];
}

export interface IUpdateFocusSessionData {
  endedAt: Timestamp;
  completed: boolean;
}
