export interface IQuizPermissionState {
  isFirstTimeRequest: boolean;
  shouldShowPermissionModal: boolean;
  hasRequestedInSession: boolean;
  speechPermissionRequested?: boolean;
}

export interface IQuizPermissionActions {
  requestPermissions: () => Promise<void>;
  handlePermissionResult: (granted: boolean) => void;
  dismissPermissionModal: () => void;
}

export type QuizPermissionStatus =
  | "not-requested"
  | "requesting"
  | "granted"
  | "denied"
  | "blocked";
