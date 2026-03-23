export interface IAuthState {
  isLoading: boolean;
  isModalVisible: boolean;
  mode: "login" | "register";
  error: string | null;
}

export interface IAuthFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export type IAuthMode = "login" | "register";

export interface IUseAuthNavigation {
  handleNavigateBack: () => void;
}
