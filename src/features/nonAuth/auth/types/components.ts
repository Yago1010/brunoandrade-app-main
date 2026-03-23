export interface IAuthScreenProps {
  onNavigateToAuth: () => void;
  onNavigateToAnalysis?: () => void;
  onNavigateToWelcome: () => void;
  onNavigateToQuiz?: () => void;
}

export interface IAuthModalProps {
  isVisible: boolean;
  onClose: () => void;
  mode: "login" | "register";
  onModeChange: (mode: "login" | "register") => void;
  onSuccess: () => void;
}

export interface IPasswordInputProps {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  isValid: boolean;
  isPasswordVisible: boolean;
  onToggleVisibility: () => void;
}

export interface ILoginFormProps {
  onSubmit: (
    formData: any,
    rememberMe: boolean,
    mode: "login" | "register"
  ) => void;
  onAppleSignIn: () => void;
  onBack?: () => void;
  onNavigateToQuiz?: () => void;
  isLoading: boolean;
  error: string | null;
}
