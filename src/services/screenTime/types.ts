export interface IScreenTimeAuthStatus {
  status: "granted" | "denied" | "not_determined" | "unknown";
  authorized: boolean;
}

export interface IScreenTimePermissionState {
  isLoading: boolean;
  hasPermission: boolean;
  permissionStatus:
    | "granted"
    | "denied"
    | "not_determined"
    | "unknown"
    | "unavailable";
  isDenied: boolean;
  isNotDetermined: boolean;
  isUnavailable: boolean;
}

export interface IScreenTimeData {
  authorized: boolean;
  message?: string;
}
