import { useNavigation, useRoute } from "@react-navigation/native";
import { useCallback } from "react";

import type { IUseTabBarProps, TabType } from "../types";

export const useTabBar = ({ onTabChange }: IUseTabBarProps) => {
  const navigation = useNavigation();
  const route = useRoute();

  const getCurrentTab = (): TabType => {
    switch (route.name) {
      case "Home":
        return "home";
      case "Rewards":
        return "rewards";
      case "Profile":
        return "profile";
      default:
        return "home";
    }
  };

  const handleTabPress = useCallback(
    (tab: TabType) => {
      const screenName = getScreenName(tab);
      
      if (screenName) {
        navigation.navigate(screenName as never);
      }
      
      if (onTabChange) {
        onTabChange(tab);
      }
    },
    [onTabChange, navigation]
  );

  return {
    handleTabPress,
    currentTab: getCurrentTab(),
  };
};

const getScreenName = (tab: TabType): string | null => {
  switch (tab) {
    case "home":
      return "Home";
    case "rewards":
      return "Rewards";
    case "profile":
      return "Profile";
    default:
      return null;
  }
};
