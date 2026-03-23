import type * as Device from "expo-device";
import type { PermissionStatus } from "react-native-permissions";

export interface IDeviceInfo {
  deviceName: string | null;
  deviceType: Device.DeviceType | null;
  brand: string | null;
  modelName: string | null;
  osName: string | null;
  osVersion: string | null;
}

export interface IAudioPermissionState {
  isLoading: boolean;
  hasPermission: boolean;
  permissionStatus: PermissionStatus;
  isDenied: boolean;
  isBlocked: boolean;
}

export interface IAudioPermissions {
  requestPermission: () => Promise<boolean>;
  checkPermission: () => Promise<PermissionStatus>;
  openSettings: () => void;
}
