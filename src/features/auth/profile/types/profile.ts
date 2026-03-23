export type IProfileActionType = "logout" | "deleteAccount";

export interface IUserProfile {
  id: string;
  name: string;
  nickname: string;
  email: string;
  birth_day: string;
  birth_month: string;
  birth_year: string;
  has_notification: boolean;
  expo_notification_token: string;
  app_id: string;
  subscription_active: boolean;
  subscription_trial: boolean;
  subscription_expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface IEditProfileForm {
  firstName: string;
  lastName?: string;
  email?: string;
  birthDate?: string;
  gender?: string;
}

export interface IChangePasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
