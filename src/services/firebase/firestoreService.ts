import {
  collection,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
  increment,
} from "firebase/firestore";

import { db } from "../../app/config/firebase";
import { getLocalDateString } from "../../utils/dateUtils";

import { leadService, ILeadData } from "./leadService";

const USERS_COLLECTION = "users";
const FOCUS_SESSIONS_COLLECTION = "focusSessions";
const DAILY_STATS_COLLECTION = "dailyStats";

export interface IUserData {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: any;
  updatedAt: any;

  isPremium: boolean;
  subscriptionStatus?: string;
  subscriptionStartedAt?: any;
  subscriptionExpiresAt?: any;

  appId?: string;
  quizCompleted: boolean;
  quizData?: {
    responses: Record<string, any>;
    completedAt: any;
  };

  //Focus Statistics
  totalFocusTime: number;
  focusSessionsCount: number;
  longestStreak: number;
  currentStreak: number;
  lastFocusDate?: any;

  //Settings
  settings?: {
    language: string;
    notifications: boolean;
    theme?: string;
    dailyAlarmEnabled?: boolean;
    dailyAlarmNotificationId?: string;
    lastAlarmScheduleDate?: string;
  };

  //Balance
  balance?: number;

  //Alarm Time
  alarmTime?: string;

  //Gender
  gender?: string;
}

export interface IQuizResponse {
  userId: string;
  responses: Record<string, any>;
  completedAt: any;
}

export interface IFocusSession {
  userId: string;
  duration: number;
  startedAt: any;
  endedAt: any;
  type?: string;
  completed: boolean;
  blockedApps?: string[];
}

export interface IDailyStats {
  userId: string;
  date: string;
  totalFocusTime: number;
  sessionsCount: number;
  completedSessions: number;
  abandonedSessions: number;
  createdAt: any;
  updatedAt: any;
}

export const firestoreService = {
  async createUserProfileFromLead(
    uid: string,
    email: string,
    displayName?: string
  ): Promise<void> {
    try {
      const leadData = await leadService.convertLeadToUser(
        email,
        uid,
        displayName
      );

      const userRef = doc(db, USERS_COLLECTION, uid);

      const hasQuizData =
        leadData?.quizResponses &&
        Object.keys(leadData.quizResponses).length > 0 &&
        leadData.quizCompletedAt;

      const userData: IUserData = {
        uid,
        email,
        displayName: displayName || leadData?.name || "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isPremium: false,
        quizCompleted: !!hasQuizData,
        totalFocusTime: 0,
        focusSessionsCount: 0,
        longestStreak: 0,
        currentStreak: 0,
        settings: {
          language: "en",
          notifications: true,
        },
      };

      if (hasQuizData) {
        userData.appId = leadData.appId;
        userData.quizData = {
          responses: leadData.quizResponses,
          completedAt: leadData.quizCompletedAt || null,
        };
      }

      await setDoc(userRef, userData);
    } catch (error) {
      console.error(
        "❌ [Firestore] Create user profile from lead error:",
        error
      );
      throw error;
    }
  },

  async createUserProfile(
    uid: string,
    email: string,
    displayName?: string
  ): Promise<void> {
    try {
      const userRef = doc(db, USERS_COLLECTION, uid);
      const userData: IUserData = {
        uid,
        email,
        displayName: displayName || "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isPremium: false,
        quizCompleted: false,
        totalFocusTime: 0,
        focusSessionsCount: 0,
        longestStreak: 0,
        currentStreak: 0,
        settings: {
          language: "en",
          notifications: true,
        },
      };

      await setDoc(userRef, userData);
    } catch (error) {
      console.error("❌ [Firestore] Create user profile error:", error);
      throw error;
    }
  },

  async getUserProfile(uid: string): Promise<IUserData | null> {
    try {
      const userRef = doc(db, USERS_COLLECTION, uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        return userSnap.data() as IUserData;
      }
      return null;
    } catch (error) {
      console.error("❌ [Firestore] Get user profile error:", error);
      throw error;
    }
  },

  async getUserProfileByEmail(
    email: string
  ): Promise<{ uid: string; data: IUserData } | null> {
    try {
      if (!email || typeof email !== "string" || email.trim() === "") {
        return null;
      }

      const usersRef = collection(db, USERS_COLLECTION);
      const q = query(usersRef, where("email", "==", email.trim()));

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const userDoc = querySnapshot.docs[0];
        return {
          uid: userDoc.id,
          data: userDoc.data() as IUserData,
        };
      }

      return null;
    } catch (error) {
      console.error("❌ [Firestore] Get user profile by email error:", error);
      throw error;
    }
  },

  async updateUserProfile(
    uid: string,
    updates: Partial<IUserData>
  ): Promise<void> {
    try {
      const userRef = doc(db, USERS_COLLECTION, uid);

      const cleanUpdates: Record<string, any> = {
        updatedAt: serverTimestamp(),
      };

      Object.keys(updates).forEach((key) => {
        const value = updates[key as keyof IUserData];
        if (value !== undefined && value !== null) {
          cleanUpdates[key] = value;
        }
      });

      await updateDoc(userRef, cleanUpdates);

      const updatedDoc = await getDoc(userRef);
      if (!updatedDoc.exists()) {
        throw new Error("User document not found after update");
      }

      const updatedData = updatedDoc.data() as IUserData;

      const criticalFields = ["quizCompleted", "isPremium"];
      const failedUpdates: string[] = [];
      criticalFields.forEach((field) => {
        if (updates[field as keyof IUserData] !== undefined) {
          const requestedValue = updates[field as keyof IUserData];
          const actualValue = updatedData[field as keyof IUserData];
          if (actualValue !== requestedValue) {
            failedUpdates.push(field);
          }
        }
      });

      if (failedUpdates.length > 0) {
        throw new Error(
          `Failed to update critical fields: ${failedUpdates.join(", ")}`
        );
      }
    } catch (error) {
      console.error("❌ [Firestore] Update user profile error:", error);
      throw error;
    }
  },

  async logFocusSession(session: IFocusSession): Promise<void> {
    try {
      const sessionRef = doc(collection(db, FOCUS_SESSIONS_COLLECTION));
      await setDoc(sessionRef, {
        ...session,
        startedAt: session.startedAt || serverTimestamp(),
        endedAt: session.endedAt || serverTimestamp(),
      });

      const userRef = doc(db, USERS_COLLECTION, session.userId);
      await updateDoc(userRef, {
        totalFocusTime: increment(session.duration),
        focusSessionsCount: increment(1),
        lastFocusDate: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const today = getLocalDateString();
      await this.updateDailyStats(
        session.userId,
        today,
        session.duration,
        session.completed
      );
    } catch (error) {
      console.error("❌ [Firestore] Log focus session error:", error);
      throw error;
    }
  },

  async getUserFocusSessions(userId: string): Promise<IFocusSession[]> {
    try {
      const sessionsRef = collection(db, FOCUS_SESSIONS_COLLECTION);
      const q = query(sessionsRef, where("userId", "==", userId));
      const querySnapshot = await getDocs(q);

      const sessions: IFocusSession[] = [];
      querySnapshot.forEach((doc) => {
        sessions.push(doc.data() as IFocusSession);
      });

      return sessions;
    } catch (error) {
      console.error("❌ [Firestore] Get focus sessions error:", error);
      throw error;
    }
  },

  async updateDailyStats(
    userId: string,
    date: string,
    duration: number,
    completed: boolean
  ): Promise<void> {
    try {
      const statId = `${userId}_${date}`;
      const statRef = doc(db, DAILY_STATS_COLLECTION, statId);

      const statSnap = await getDoc(statRef);

      if (statSnap.exists()) {
        await updateDoc(statRef, {
          totalFocusTime: increment(duration),
          sessionsCount: increment(1),
          completedSessions: increment(completed ? 1 : 0),
          abandonedSessions: increment(completed ? 0 : 1),
          updatedAt: serverTimestamp(),
        });
      } else {
        const newStats: IDailyStats = {
          userId,
          date,
          totalFocusTime: duration,
          sessionsCount: 1,
          completedSessions: completed ? 1 : 0,
          abandonedSessions: completed ? 0 : 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(statRef, newStats);
      }
    } catch (error) {
      console.error("❌ [Firestore] Update daily stats error:", error);
      throw error;
    }
  },

  async getUserDailyStats(
    userId: string,
    startDate: string,
    endDate: string
  ): Promise<IDailyStats[]> {
    try {
      const statsRef = collection(db, DAILY_STATS_COLLECTION);
      const q = query(
        statsRef,
        where("userId", "==", userId),
        where("date", ">=", startDate),
        where("date", "<=", endDate)
      );

      const querySnapshot = await getDocs(q);
      const stats: IDailyStats[] = [];
      querySnapshot.forEach((doc) => {
        stats.push(doc.data() as IDailyStats);
      });

      return stats.sort((a, b) => a.date.localeCompare(b.date));
    } catch (error) {
      console.error("❌ [Firestore] Get daily stats error:", error);
      throw error;
    }
  },

  async updatePremiumStatus(
    uid: string,
    isPremium: boolean,
    subscriptionData?: {
      status: string;
      startedAt: any;
      expiresAt: any;
    }
  ): Promise<void> {
    try {
      const updates: Partial<IUserData> = { isPremium };

      if (subscriptionData) {
        updates.subscriptionStatus = subscriptionData.status;
        if (subscriptionData.startedAt !== undefined) {
          updates.subscriptionStartedAt = subscriptionData.startedAt;
        }
        if (subscriptionData.expiresAt !== undefined) {
          updates.subscriptionExpiresAt = subscriptionData.expiresAt;
        }
      }

      await this.updateUserProfile(uid, updates);
    } catch (error) {
      console.error("❌ [Firestore] Update premium status error:", error);
      throw error;
    }
  },

  async incrementUserBalance(uid: string, amount: number): Promise<void> {
    try {
      const userRef = doc(db, USERS_COLLECTION, uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        throw new Error(`User ${uid} not found`);
      }

      const currentBalance = (userSnap.data() as IUserData).balance || 0;
      const newBalance = currentBalance + amount;

      await updateDoc(userRef, {
        balance: newBalance,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("❌ [Firestore] Increment user balance error:", error);
      throw error;
    }
  },

  async updateUserBalance(uid: string, newBalance: number): Promise<void> {
    try {
      const userRef = doc(db, USERS_COLLECTION, uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        throw new Error(`User ${uid} not found`);
      }

      await updateDoc(userRef, {
        balance: newBalance,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("❌ [Firestore] Update user balance error:", error);
      throw error;
    }
  },
};
