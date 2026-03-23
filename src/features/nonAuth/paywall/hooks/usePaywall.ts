import Superwall from "@superwall/react-native-superwall";
import { useCallback, useState } from "react";

export interface IPaywallState {
  isLoadingPaywall: boolean;
  showPaywall: (onSuccess: () => void) => Promise<void>;
}

export const usePaywall = (): IPaywallState => {
  const [isLoadingPaywall, setIsLoadingPaywall] = useState(false);

  const showPaywall = useCallback(
    async (onSuccess: () => void): Promise<void> => {
      setIsLoadingPaywall(true);

      try {
        await Superwall.shared.register({
          placement: "campaign_protocol",
          feature: () => {
            onSuccess();
          },
        });
      } catch {
        setIsLoadingPaywall(false);
      } finally {
        setIsLoadingPaywall(false);
      }
    },
    []
  );

  return {
    isLoadingPaywall,
    showPaywall,
  };
};
