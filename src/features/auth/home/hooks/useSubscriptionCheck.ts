import Superwall from "@superwall/react-native-superwall";
import { useEffect, useState } from "react";

import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import type { ISubscriptionCheckState } from "../types";

export const useSubscriptionCheck = () => {
  const { user } = useAuthState();
  const [state, setState] = useState<ISubscriptionCheckState>({
    isCheckingSubscription: false,
    hasActiveSubscription: false,
    isPaywallBlocking: false,
  });

  useEffect(() => {
    const checkSubscriptionAndShowPaywall = async () => {
      if (!user) return;

      setState((prev) => ({ ...prev, isCheckingSubscription: true }));

      const isActive = user.subscription_active;

      if (!isActive) {
        setState((prev) => ({
          ...prev,
          hasActiveSubscription: false,
          isPaywallBlocking: true,
          isCheckingSubscription: false,
        }));

        await Superwall.shared.register({
          placement: "identity_alias",
          params: {
            alias: "froide-home",
          },
        });
      } else {
        setState((prev) => ({
          ...prev,
          hasActiveSubscription: true,
          isPaywallBlocking: false,
          isCheckingSubscription: false,
        }));
      }
    };

    checkSubscriptionAndShowPaywall();
  }, [user]);

  return state;
};
