export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
}

export interface IUser extends User {
  avatar?: string;
}

export interface IUserProfile extends Omit<User, "birthDate"> {
  avatar?: string;
}

export interface AppSettings {
  lastAccess: string;
}

export interface AppStats {
  totalUsers: number;
  lastUserCreated?: string;
}

export interface StorageData {
  users: User[];
  settings: AppSettings;
  stats: AppStats;
}

export type StorageKeys = keyof StorageData;
