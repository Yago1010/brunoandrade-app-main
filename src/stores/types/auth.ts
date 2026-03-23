export interface IAuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: IAuthUser | null;
  login: (token: string, user?: IAuthUser) => void;
  clearAuth: () => void;
  logout: () => void;
  setUser: (user: IAuthUser) => void;
  getUserFromToken: () => IAuthUser | null;
}

export interface IAuthUser {
  id: string;
  email: string;
  name: string;
  nickname?: string;
  avatar?: string;
  birth_day?: string;
  birth_month?: string;
  birth_year?: string;
  app_id: string;
  subscription_active: boolean;
  subscription_trial: boolean;
  subscription_expires_at: string;
  quizCompleted?: boolean;
  isPremium?: boolean;
}
