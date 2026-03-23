import {
  doc,
  setDoc,
  getDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

import { db } from "../../app/config/firebase";
import type {
  IBlockedAppsDocument,
  IBlockedAppData,
  ISetAppBlockData,
} from "../../shared/types/blockedApp";

const COLLECTION_NAME = "blockedApps";

const sanitizePackageName = (packageName: string): string => {
  return packageName.replace(/\./g, "_");
};

const unsanitizePackageName = (sanitized: string): string => {
  return sanitized.replace(/_/g, ".");
};

export const blockedAppsService = {
  async setAppBlockStatus(
    userId: string,
    data: ISetAppBlockData
  ): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      const docSnap = await getDoc(docRef);
      const now = Timestamp.now();

      const safeKey = sanitizePackageName(data.packageName);

      const appData: Partial<IBlockedAppData> = {
        appName: data.appName,
        packageName: data.packageName,
        isBlocked: data.isBlocked,
        updatedAt: now,
      };

      if (data.icon) appData.icon = data.icon;
      if (data.iconUrl) appData.iconUrl = data.iconUrl;

      if (data.isBlocked) {
        appData.blockedAt = now;
      } else {
        appData.unblockedAt = now;
      }

      if (docSnap.exists()) {
        await updateDoc(docRef, {
          [`apps.${safeKey}`]: appData,
          updatedAt: now,
        });
      } else {
        const newDoc: IBlockedAppsDocument = {
          userId,
          apps: {
            [safeKey]: appData as IBlockedAppData,
          },
          createdAt: now,
          updatedAt: now,
        };

        await setDoc(docRef, newDoc);
      }
    } catch (error) {
      console.error("❌ [BlockedAppsService] Error setting app block status:", error);
      throw error;
    }
  },

  async getUserBlockedApps(userId: string): Promise<IBlockedAppData[]> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return [];
      }

      const data = docSnap.data() as IBlockedAppsDocument;
      const apps = Object.values(data.apps || {});

      return apps;
    } catch (error) {
      console.error("❌ [BlockedAppsService] Error getting blocked apps:", error);
      throw error;
    }
  },

  async getActiveBlockedApps(userId: string): Promise<IBlockedAppData[]> {
    try {
      const allApps = await this.getUserBlockedApps(userId);
      const blockedApps = allApps.filter((app) => app.isBlocked);

      return blockedApps;
    } catch (error) {
      console.error("❌ [BlockedAppsService] Error getting active blocked apps:", error);
      throw error;
    }
  },

  async getAppBlockStatus(
    userId: string,
    packageName: string
  ): Promise<IBlockedAppData | null> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return null;
      }

      const data = docSnap.data() as IBlockedAppsDocument;
      const safeKey = sanitizePackageName(packageName);
      return data.apps?.[safeKey] || null;
    } catch (error) {
      console.error("❌ [BlockedAppsService] Error getting app status:", error);
      throw error;
    }
  },

  async removeApp(userId: string, packageName: string): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, userId);
      const safeKey = sanitizePackageName(packageName);

      await updateDoc(docRef, {
        [`apps.${safeKey}`]: null,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error("❌ [BlockedAppsService] Error removing app:", error);
      throw error;
    }
  },

  async blockMultipleApps(
    userId: string,
    apps: Array<ISetAppBlockData>
  ): Promise<void> {
    try {
      const promises = apps.map((app) =>
        this.setAppBlockStatus(userId, {
          ...app,
          isBlocked: true,
        })
      );

      await Promise.all(promises);
    } catch (error) {
      console.error("❌ [BlockedAppsService] Error blocking multiple apps:", error);
      throw error;
    }
  },
};
