import { useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";

import { useAuthHeader } from "../../../../shared/authHeader/hooks";
import type { TabType } from "../../../../shared/tabBar/types";
import type { IHomeState } from "../types";

import { useCentralAnimation } from "./useCentralAnimation";
import { useSubscriptionCheck } from "./useSubscriptionCheck";

export const useHome = () => {
  const navigation = useNavigation();
  const [state, setState] = useState<IHomeState>({
    activeTab: "home",
  });

  const { animationRef } = useCentralAnimation();
  const { isMenuOpen, toggleMenu, closeMenu } = useAuthHeader();
  const { isCheckingSubscription, hasActiveSubscription, isPaywallBlocking } =
    useSubscriptionCheck();

  const handleTabChange = useCallback(
    (tab: TabType) => {
      setState((prev) => ({ ...prev, activeTab: tab }));

      if (tab === "goals") {
        navigation.navigate("Goals" as never);
      }
      if (tab === "profile") {
        navigation.navigate("Profile" as never);
      }
    },
    [navigation]
  );

  return {
    activeTab: state.activeTab,
    handleTabChange,
    animationRef,
    isMenuOpen,
    toggleMenu,
    closeMenu,
    isCheckingSubscription,
    hasActiveSubscription,
    isPaywallBlocking,
  };
};
