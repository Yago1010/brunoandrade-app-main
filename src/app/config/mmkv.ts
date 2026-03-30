import { MMKV } from "react-native-mmkv";

export const storage = new MMKV({
  id: "froide-app-storage",
  encryptionKey: "froide-app-encryption-key",
});

export const storageKeys = {
  USERS: "users",
  SETTINGS: "settings",
  STATS: "stats",
  LANGUAGE: "language",
  FIRST_TIME: "firstTime",
  LAST_ACCESS: "lastAccess",
  NAVIGATION_STATE: "navigation-state",
  NAVIGATION_PERSISTENCE: "navigation-persistence-enabled",
  POST_PURCHASE_ONBOARDING: "postPurchaseOnboardingComplete",
} as const;

export const zustandMMKVAdapter = {
  getItem: (name: string) => {
    const value = storage.getString(name);
    return value ? JSON.parse(value) : null;
  },
  setItem: (name: string, value: unknown) => {
    storage.set(name, JSON.stringify(value));
  },
  removeItem: (name: string) => {
    storage.delete(name);
  },
};
