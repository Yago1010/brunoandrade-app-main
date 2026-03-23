import * as StoreReview from "expo-store-review";
import { useCallback, useRef } from "react";
import { Platform } from "react-native";

export const useStoreReview = () => {
  const hasRequestedRef = useRef(false);

  const canRequestReview = useCallback(async (): Promise<boolean> => {
    try {
      if (Platform.OS === "web") {
        return false;
      }

      const isAvailable = await StoreReview.hasAction();

      if (!isAvailable) {
        return false;
      }

      return true;
    } catch (error) {
      return false;
    }
  }, []);

  const requestReview = useCallback(async (): Promise<void> => {
    if (hasRequestedRef.current) {
      return;
    }

    try {
      const canRequest = await canRequestReview();

      if (!canRequest) {
        return;
      }

      await StoreReview.requestReview();
      hasRequestedRef.current = true;
    } catch (error) {}
  }, [canRequestReview]);

  return {
    requestReview,
    canRequestReview,
  };
};
