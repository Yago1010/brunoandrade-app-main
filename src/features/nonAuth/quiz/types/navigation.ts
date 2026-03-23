export interface IQuizNavigationProps {
  onNavigateToAuth: () => void;
}

export interface IQuizBackHandler {
  onBack: () => void;
}

export interface IQuizProgressProps {
  currentStep: number;
  totalSteps: number;
}
