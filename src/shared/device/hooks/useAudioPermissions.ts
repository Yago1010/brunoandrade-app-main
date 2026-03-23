import { useCallback, useEffect, useState } from "react";
import { Platform } from "react-native";
import {
  PERMISSIONS,
  RESULTS,
  request,
  check,
  openSettings,
  type PermissionStatus,
} from "react-native-permissions";

import type { IAudioPermissionState, IAudioPermissions } from "../types/device";

export const useAudioPermissions = (): IAudioPermissionState &
  IAudioPermissions => {
  const [state, setState] = useState<IAudioPermissionState>({
    isLoading: false,
    hasPermission: false,
    permissionStatus: RESULTS.UNAVAILABLE,
    isDenied: false,
    isBlocked: false,
  });

  const getPermission = useCallback(() => {
    return Platform.OS === "ios"
      ? PERMISSIONS.IOS.MICROPHONE
      : PERMISSIONS.ANDROID.RECORD_AUDIO;
  }, []);

  const checkPermission = useCallback(async (): Promise<PermissionStatus> => {
    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      setState({
        isLoading: false,
        hasPermission: false,
        permissionStatus: RESULTS.UNAVAILABLE,
        isDenied: false,
        isBlocked: false,
      });

      return RESULTS.UNAVAILABLE;
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        hasPermission: false,
        permissionStatus: RESULTS.UNAVAILABLE,
        isDenied: false,
        isBlocked: false,
      }));
      return RESULTS.UNAVAILABLE;
    }
  }, [getPermission]);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      setState({
        isLoading: false,
        hasPermission: false,
        permissionStatus: RESULTS.UNAVAILABLE,
        isDenied: false,
        isBlocked: false,
      });

      return false;
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        hasPermission: false,
        permissionStatus: RESULTS.UNAVAILABLE,
        isDenied: false,
        isBlocked: false,
      }));
      return false;
    }
  }, [getPermission]);

  const openSettingsHandler = useCallback(() => {
    openSettings();
  }, []);

  useEffect(() => {
    checkPermission();
  }, [checkPermission]);

  return {
    ...state,
    requestPermission,
    checkPermission,
    openSettings: openSettingsHandler,
  };
};
