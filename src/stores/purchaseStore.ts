import { MMKV } from "react-native-mmkv";
import { create } from "zustand";

import type { ICustomerInfo, SubscriptionStatus } from "../shared/types";

interface IPurchaseState {
  isSubscribed: boolean;
  subscriptionStatus: SubscriptionStatus;
  customerInfo: ICustomerInfo | null;
  activeEntitlements: string[];
  lastCheckedAt: string | null;

  setSubscriptionStatus: (status: SubscriptionStatus) => void;
  setCustomerInfo: (info: ICustomerInfo | null) => void;
  updateSubscriptionState: (
    isSubscribed: boolean,
    entitlements: string[]
  ) => void;
  resetState: () => void;
}

const storage = new MMKV({ id: "purchase-storage" });
const STORAGE_KEYS = {
  IS_SUBSCRIBED: "isSubscribed",
  SUBSCRIPTION_STATUS: "subscriptionStatus",
  CUSTOMER_INFO: "customerInfo",
  ACTIVE_ENTITLEMENTS: "activeEntitlements",
  LAST_CHECKED: "lastCheckedAt",
} as const;

const getStoredValue = <T>(key: string, defaultValue: T): T => {
  try {
    const stored = storage.getString(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setStoredValue = <T>(key: string, value: T): void => {
  try {
    storage.set(key, JSON.stringify(value));
  } catch {}
};

export const usePurchaseStore = create<IPurchaseState>((set) => ({
  isSubscribed: getStoredValue(STORAGE_KEYS.IS_SUBSCRIBED, false),
  subscriptionStatus: getStoredValue(
    STORAGE_KEYS.SUBSCRIPTION_STATUS,
    "UNKNOWN" as SubscriptionStatus
  ),
  customerInfo: getStoredValue(STORAGE_KEYS.CUSTOMER_INFO, null),
  activeEntitlements: getStoredValue(STORAGE_KEYS.ACTIVE_ENTITLEMENTS, []),
  lastCheckedAt: getStoredValue(STORAGE_KEYS.LAST_CHECKED, null),

  setSubscriptionStatus: (status) => {
    setStoredValue(STORAGE_KEYS.SUBSCRIPTION_STATUS, status);
    set({ subscriptionStatus: status });
  },

  setCustomerInfo: (info) => {
    setStoredValue(STORAGE_KEYS.CUSTOMER_INFO, info);
    set({ customerInfo: info });
  },

  updateSubscriptionState: (isSubscribed, entitlements) => {
    const now = new Date().toISOString();

    setStoredValue(STORAGE_KEYS.IS_SUBSCRIBED, isSubscribed);
    setStoredValue(STORAGE_KEYS.ACTIVE_ENTITLEMENTS, entitlements);
    setStoredValue(STORAGE_KEYS.LAST_CHECKED, now);
    setStoredValue(
      STORAGE_KEYS.SUBSCRIPTION_STATUS,
      isSubscribed ? "ACTIVE" : "INACTIVE"
    );

    set({
      isSubscribed,
      activeEntitlements: entitlements,
      lastCheckedAt: now,
      subscriptionStatus: isSubscribed
        ? ("ACTIVE" as SubscriptionStatus)
        : ("INACTIVE" as SubscriptionStatus),
    });
  },

  resetState: () => {
    Object.values(STORAGE_KEYS).forEach((key) => {
      storage.delete(key);
    });

    set({
      isSubscribed: false,
      subscriptionStatus: "UNKNOWN" as SubscriptionStatus,
      customerInfo: null,
      activeEntitlements: [],
      lastCheckedAt: null,
    });
  },
}));
