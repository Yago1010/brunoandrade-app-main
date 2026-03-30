export type NonAuthStackParamList = {
  Welcome: undefined;
  Quiz: undefined;
  AppSelection: undefined;
};

export type AuthStackParamList = {
  PostPurchaseOnboarding: undefined;
  Home: undefined;
  Rewards: undefined;
  Profile: undefined;
  ManageApps: undefined;
  Marketplace: undefined;
  PurchasedItemDetails: {
    item: {
      id: string;
      owner: string;
      name: string;
      description: string;
      value: number;
      type: "video" | "presencialEvent" | "onlineEvent" | "community";
      imageUrl?: string;
      videoUrl?: string;
      eventDate?: any;
      eventTime?: string;
      eventLocation?: string;
      onlineEventLink?: string;
      onlineEventTime?: string;
      communityLink?: string;
      communityName?: string;
    };
  };
  TaskTimer: {
    protocol: {
      id: string;
      title: string;
      description: string;
      time: string;
      imageUrl?: string;
    };
  };
  DailyJournal: {
    protocol: {
      id: string;
      title: string;
      description: string;
      time: string;
      imageUrl?: string;
      isDaily?: boolean;
    };
  };
  AlarmTimeEdit: undefined;
  AppSelection: undefined;
};

export type RootStackParamList = {
  NonAuth: undefined;
  Auth: undefined;
};

export interface INonAuthNavigatorProps {
  onAuthRequired: () => void;
}

export interface IAuthNavigatorProps {
  onLogout: () => void;
}

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
