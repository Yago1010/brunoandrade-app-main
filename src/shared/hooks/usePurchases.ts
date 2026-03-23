import { useCallback, useState, useEffect } from "react";
import Purchases from "react-native-purchases";

import { purchaseController } from "../../services/purchase";
import { usePurchaseStore } from "../../stores/purchaseStore";
import type { ICustomerInfo, IOfferings } from "../types";

export const usePurchases = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [offerings, setOfferings] = useState<IOfferings | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    isSubscribed,
    customerInfo,
    activeEntitlements,
    setCustomerInfo,
    updateSubscriptionState,
  } = usePurchaseStore();

  const loadOfferings = useCallback(async () => {
    try {
      setIsLoading(true);
      const availableOfferings = await Purchases.getOfferings();
      setOfferings(availableOfferings as unknown as IOfferings);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to load offerings"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOfferings();
  }, [loadOfferings]);

  const refreshCustomerInfo =
    useCallback(async (): Promise<ICustomerInfo | null> => {
      try {
        setIsLoading(true);
        const info = await purchaseController.getCustomerInfo();

        const entitlements = Object.keys(info.entitlements.active);
        const hasActive = entitlements.length > 0;

        setCustomerInfo(info);
        updateSubscriptionState(hasActive, entitlements);

        return info;
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Failed to refresh customer info"
        );
        return null;
      } finally {
        setIsLoading(false);
      }
    }, [setCustomerInfo, updateSubscriptionState]);

  const checkSubscriptionStatus = useCallback(async (): Promise<boolean> => {
    try {
      const isActive = await purchaseController.checkSubscriptionStatus();
      if (isActive !== isSubscribed) {
        await refreshCustomerInfo();
      }
      return isActive;
    } catch {
      return false;
    }
  }, [isSubscribed, refreshCustomerInfo]);

  return {
    isLoading,
    error,
    isSubscribed,
    customerInfo,
    activeEntitlements,
    offerings,
    refreshCustomerInfo,
    checkSubscriptionStatus,
  };
};
