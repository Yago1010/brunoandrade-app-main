import {
  addDoc,
  collection,
  doc,
  updateDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../app/config/firebase";

const LEADS_COLLECTION = "leads";

export interface ILeadData {
  appId: string;
  email?: string;
  name?: string;
  age?: number;
  quizResponses: Record<string, any>;
  createdAt: any;
  updatedAt: any;
  quizCompletedAt?: any;
  convertedToUser: boolean;
  userId?: string;
}

export const leadService = {
  async findByEmailOrAppId(
    email?: string,
    appId?: string
  ): Promise<{ docId: string; data: ILeadData } | null> {
    try {
      const leadsRef = collection(db, LEADS_COLLECTION);

      if (email) {
        const emailQuery = query(leadsRef, where("email", "==", email));
        const emailSnapshot = await getDocs(emailQuery);
        if (!emailSnapshot.empty) {
          const leadDoc = emailSnapshot.docs[0];
          return {
            docId: leadDoc.id,
            data: leadDoc.data() as ILeadData,
          };
        }
      }

      if (appId) {
        const appIdQuery = query(leadsRef, where("appId", "==", appId));
        const appIdSnapshot = await getDocs(appIdQuery);
        if (!appIdSnapshot.empty) {
          const leadDoc = appIdSnapshot.docs[0];
          return {
            docId: leadDoc.id,
            data: leadDoc.data() as ILeadData,
          };
        }
      }

      return null;
    } catch (error) {
      console.error("❌ [Firestore] Find lead by email/appId error:", error);
      throw error;
    }
  },

  async createLead(
    appId: string,
    email?: string,
    name?: string
  ): Promise<void> {
    try {
      if (email) {
        const existing = await this.findByEmailOrAppId(email, appId);
        if (existing) {
          return;
        }
      } else {
        const existing = await this.findByEmailOrAppId(undefined, appId);
        if (existing) {
          return;
        }
      }

      const leadsRef = collection(db, LEADS_COLLECTION);
      const leadData: ILeadData = {
        appId,
        quizResponses: {},
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        convertedToUser: false,
        ...(email && { email }),
        ...(name && { name }),
      };

      await addDoc(leadsRef, leadData);
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [Firestore] Create lead error:", error);
      throw error;
    }
  },

  async updateQuizResponse(
    appId: string,
    stepId: string,
    response: any,
    email?: string
  ): Promise<void> {
    try {
      const existing = await this.findByEmailOrAppId(email, appId);
      if (!existing) {
        throw new Error("Lead not found");
      }

      const leadRef = doc(db, LEADS_COLLECTION, existing.docId);
      await updateDoc(leadRef, {
        [`quizResponses.${stepId}`]: response,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [Firestore] Update quiz response error:", error);
      throw error;
    }
  },

  async updateLeadInfo(
    appId: string,
    info: { name?: string; email?: string; age?: number }
  ): Promise<void> {
    try {
      const existing = await this.findByEmailOrAppId(info.email, appId);
      if (!existing) {
        throw new Error("Lead not found");
      }

      const leadRef = doc(db, LEADS_COLLECTION, existing.docId);

      const updateData: Record<string, any> = {
        updatedAt: serverTimestamp(),
      };

      if (info.name !== undefined && info.name !== null) {
        updateData.name = info.name;
      }
      if (info.email !== undefined && info.email !== null) {
        updateData.email = info.email;
      }
      if (info.age !== undefined && info.age !== null) {
        updateData.age = info.age;
      }

      await updateDoc(leadRef, updateData);
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [Firestore] Update lead info error:", error);
      throw error;
    }
  },

  async completeQuiz(appId: string, email?: string): Promise<void> {
    try {
      const existing = await this.findByEmailOrAppId(email, appId);
      if (!existing) {
        throw new Error("Lead not found");
      }

      const leadRef = doc(db, LEADS_COLLECTION, existing.docId);
      await updateDoc(leadRef, {
        quizCompletedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [Firestore] Complete quiz error:", error);
      throw error;
    }
  },

  async getLeadByAppId(appId: string): Promise<ILeadData | null> {
    try {
      const existing = await this.findByEmailOrAppId(undefined, appId);
      return existing ? existing.data : null;
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [Firestore] Get lead by appId error:", error);
      throw error;
    }
  },

  async getLeadByEmail(email: string): Promise<ILeadData | null> {
    try {
      const leadsRef = collection(db, LEADS_COLLECTION);
      const q = query(leadsRef, where("email", "==", email));

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const leadDoc = querySnapshot.docs[0];
        return leadDoc.data() as ILeadData;
      }
      return null;
    } catch (error) {
      console.error("❌ [Firestore] Get lead by email error:", error);
      throw error;
    }
  },

  async markAsConverted(
    email: string,
    userId: string,
    appId?: string
  ): Promise<void> {
    try {
      const existing = await this.findByEmailOrAppId(email, appId);
      if (!existing) {
        return;
      }

      const leadRef = doc(db, LEADS_COLLECTION, existing.docId);
      await updateDoc(leadRef, {
        convertedToUser: true,
        userId,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [Firestore] Mark as converted error:", error);
      throw error;
    }
  },

  async convertLeadToUser(
    email: string,
    uid: string,
    displayName?: string
  ): Promise<ILeadData | null> {
    try {
      const existing = await this.findByEmailOrAppId(email);
      if (!existing) {
        return null;
      }

      await this.markAsConverted(email, uid, existing.data.appId);

      return existing.data;
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [Firestore] Convert lead to user error:", error);
      throw error;
    }
  },
};
