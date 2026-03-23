import {
  collection,
  addDoc,
  updateDoc,
  doc,
  query,
  where,
  orderBy,
  getDocs,
  Timestamp,
  getDoc,
} from "firebase/firestore";

import { db } from "../../app/config/firebase";
import type {
  IFocusSession,
  ICreateFocusSessionData,
  IUpdateFocusSessionData,
} from "../../shared/types/focusSession";

const COLLECTION_NAME = "focusSessions";

export const focusSessionService = {
  async createSession(data: ICreateFocusSessionData): Promise<IFocusSession> {
    try {
      const sessionData = {
        ...data,
        startedAt: Timestamp.now(),
        completed: false,
      };

      const docRef = await addDoc(collection(db, COLLECTION_NAME), sessionData);

      return {
        id: docRef.id,
        ...sessionData,
      } as IFocusSession;
    } catch (error) {
      console.error("❌ [FocusSessionService] Error creating session:", error);
      throw error;
    }
  },

  async updateSession(
    sessionId: string,
    data: IUpdateFocusSessionData
  ): Promise<void> {
    try {
      const sessionRef = doc(db, COLLECTION_NAME, sessionId);
      await updateDoc(sessionRef, data);
    } catch (error) {
      console.error("❌ [FocusSessionService] Error updating session:", error);
      throw error;
    }
  },

  async getAllFocusSessions(userId: string): Promise<IFocusSession[]> {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        where("userId", "==", userId)
      );

      const querySnapshot = await getDocs(q);
      const sessions = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as IFocusSession[];

      return sessions.sort((a, b) => {
        const timeA = a.startedAt.toMillis();
        const timeB = b.startedAt.toMillis();
        return timeB - timeA;
      });
    } catch (error) {
      console.error("❌ [FocusSessionService] Error getting all sessions:", error);
      throw error;
    }
  },

  async getUserSessions(userId: string): Promise<IFocusSession[]> {
    return this.getAllFocusSessions(userId);
  },

  async getSession(sessionId: string): Promise<IFocusSession | null> {
    try {
      const sessionRef = doc(db, COLLECTION_NAME, sessionId);
      const sessionSnap = await getDoc(sessionRef);

      if (sessionSnap.exists()) {
        return {
          id: sessionSnap.id,
          ...sessionSnap.data(),
        } as IFocusSession;
      }

      return null;
    } catch (error) {
      console.error("❌ [FocusSessionService] Error getting session:", error);
      throw error;
    }
  },

  async getTodaySessions(userId: string): Promise<IFocusSession[]> {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        where("userId", "==", userId)
      );

      const querySnapshot = await getDocs(q);
      const allSessions = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as IFocusSession[];

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const startOfDayMs = today.getTime();

      const todaySessions = allSessions.filter((session) => {
        const sessionTime = session.startedAt.toMillis();
        return sessionTime >= startOfDayMs;
      });

      return todaySessions.sort((a, b) => {
        const timeA = a.startedAt.toMillis();
        const timeB = b.startedAt.toMillis();
        return timeB - timeA;
      });
    } catch (error) {
      console.error(
        "❌ [FocusSessionService] Error getting today sessions:",
        error
      );
      throw error;
    }
  },
};
