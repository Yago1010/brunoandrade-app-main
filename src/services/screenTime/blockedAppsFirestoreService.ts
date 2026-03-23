import { doc, getDoc, setDoc, Timestamp } from "firebase/firestore";

import { db } from "../../app/config/firebase";

import { screenTimeService } from "./ScreenTimeService";

const COLLECTION_NAME = "blockedApps";

interface IBlockedAppsDocument {
  userId: string;
  selectionJSON: string;
  updatedAt: any;
  createdAt: any;
}

export const blockedAppsFirestoreService = {
  async openAppPicker(userId: string): Promise<string | null> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      const docSnap = await getDoc(docRef);

      const initialSelectionJSON = docSnap.exists()
        ? (docSnap.data() as IBlockedAppsDocument).selectionJSON
        : null;

      const result = await screenTimeService.openPickerWithSelection(
        initialSelectionJSON || undefined
      );

      if (result?.selectionJSON) {
        await this.saveSelection(userId, result.selectionJSON);
        return result.selectionJSON;
      }

      return null;
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [BlockedAppsFirestore] Error opening picker:", error);
      throw error;
    }
  },

  async loadBlockedSelection(userId: string): Promise<string | null> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return null;
      }

      const data = docSnap.data() as IBlockedAppsDocument;
      return data.selectionJSON;
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error(
        "❌ [BlockedAppsFirestore] Error loading selection:",
        error
      );
      throw error;
    }
  },

  async saveSelection(userId: string, selectionJSON: string): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      const docSnap = await getDoc(docRef);

      const now = Timestamp.now();

      if (docSnap.exists()) {
        await setDoc(
          docRef,
          {
            selectionJSON,
            updatedAt: now,
          },
          { merge: true }
        );
      } else {
        const newDoc: IBlockedAppsDocument = {
          userId,
          selectionJSON,
          createdAt: now,
          updatedAt: now,
        };
        await setDoc(docRef, newDoc);
      }
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [BlockedAppsFirestore] Error saving selection:", error);
      throw error;
    }
  },

  async applyStoredShield(userId: string): Promise<void> {
    try {
      const selectionJSON = await this.loadBlockedSelection(userId);

      if (!selectionJSON) {
        return;
      }

      await screenTimeService.applyShieldFromJSON(selectionJSON);
    } catch {
      //Silently fail
    }
  },

  async getBlockedAppsCount(userId: string): Promise<number> {
    try {
      const selectionJSON = await this.loadBlockedSelection(userId);

      if (!selectionJSON) {
        return 0;
      }

      const selection = JSON.parse(selectionJSON);
      const appCount = selection?.applicationTokens?.length || 0;
      return appCount;
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error(
        "❌ [BlockedAppsFirestore] Error getting blocked apps count:",
        error
      );
      return 0;
    }
  },

  async clearSelection(userId: string): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      await setDoc(
        docRef,
        {
          selectionJSON: null,
          updatedAt: Timestamp.now(),
        },
        { merge: true }
      );

      await screenTimeService.unblockApplications();
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error(
        "❌ [BlockedAppsFirestore] Error clearing selection:",
        error
      );
      throw error;
    }
  },
};
