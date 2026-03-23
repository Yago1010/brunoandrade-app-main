export interface IWelcomeState {
  isLoading: boolean;
  hasSeenWelcome: boolean;
}

export interface IWelcomeHookReturn {
  t: (key: string) => string;
  handleNavigateToOnboarding: () => Promise<void>;
  handleResetAppId: () => Promise<void>;
  isLoading: boolean;
}
