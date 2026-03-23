import type { Timestamp } from "firebase/firestore";

export interface IBlockedAppData {
  appName: string;
  packageName: string;
  isBlocked: boolean;
  icon?: string;
  iconUrl?: string;
  blockedAt?: Timestamp;
  unblockedAt?: Timestamp;
  updatedAt: Timestamp;
}

export interface IBlockedAppsDocument {
  userId: string;
  apps: {
    [packageName: string]: IBlockedAppData;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ISetAppBlockData {
  appName: string;
  packageName: string;
  isBlocked: boolean;
  icon?: string;
  iconUrl?: string;
}
