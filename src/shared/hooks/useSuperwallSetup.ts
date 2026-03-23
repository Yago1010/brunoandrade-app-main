import Superwall from "@superwall/react-native-superwall";
import { useCallback } from "react";

export const useSuperwallSetup = () => {
  const identifyUser = useCallback(async (appId: string) => {
    try {
      await Superwall.shared.identify({ userId: appId });

      await Superwall.shared.setUserAttributes({
        app_id: appId,
      });
    } catch {}
  }, []);

  return {
    identifyUser,
  };
};
