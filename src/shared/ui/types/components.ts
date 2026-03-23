export interface IErrorBoundaryFallbackProps {
  error?: Error;
  resetError: () => void;
}

export interface IErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<IErrorBoundaryFallbackProps>;
}

export interface IErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export interface IHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export interface IScreenProps {
  children: React.ReactNode;
  scrollable?: boolean;
  keyboardAware?: boolean;
}

export interface ISplashScreenProps {
  isVisible: boolean;
  onAnimationComplete?: () => void;
}
