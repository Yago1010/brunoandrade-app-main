export type TabType = "home" | "rewards" | "profile";

export interface ITabBarProps {
  activeTab?: TabType;
  onTabChange?: (tab: TabType) => void;
}

export interface IUseTabBarProps {
  onTabChange?: (tab: TabType) => void;
}
