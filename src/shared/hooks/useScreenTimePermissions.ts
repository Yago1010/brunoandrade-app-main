import { useCallback, useEffect, useState } from "react";
import { Platform } from "react-native";

import { screenTimeService } from "../../services/screenTime";
import type { IScreenTimePermissionState } from "../../services/screenTime/types";

export const useScreenTimePermissions = () => {
  const [state, setState] = useState<IScreenTimePermissionState>({
    isLoading: false,
    hasPermission: false,
    permissionStatus: "not_determined",
    isDenied: false,
    isNotDetermined: true,
    isUnavailable: Platform.OS !== "ios",
  });

  /**
   * Check current authorization status
   */
  const checkPermission = useCallback(async () => {
    if (Platform.OS !== "ios" || !screenTimeService.isAvailable()) {
      setState((prev) => ({
        ...prev,
        isUnavailable: true,
        permissionStatus: "unavailable",
      }));
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      const result = await screenTimeService.checkAuthorizationStatus();

      setState({
        isLoading: false,
        hasPermission: result.authorized,
        permissionStatus: result.status,
        isDenied: result.status === "denied",
        isNotDetermined: result.status === "not_determined",
        isUnavailable: false,
      });
    } catch (error) {
      console.error("Error checking Screen Time permission:", error);
      setState((prev) => ({
        ...prev,
        isLoading: false,
        hasPermission: false,
        permissionStatus: "unknown",
      }));
    }
  }, []);

  /**
   * Request Screen Time authorization
   * This will show the native iOS authorization dialog
   */
  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (Platform.OS !== "ios" || !screenTimeService.isAvailable()) {
      return false;
    }

    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      const result = await screenTimeService.requestAuthorization();

      setState({
        isLoading: false,
        hasPermission: result.authorized,
        permissionStatus: result.status,
        isDenied: result.status === "denied",
        isNotDetermined: result.status === "not_determined",
        isUnavailable: false,
      });

      return result.authorized;
    } catch (error) {
      console.error("Error requesting Screen Time permission:", error);
      setState((prev) => ({
        ...prev,
        isLoading: false,
        hasPermission: false,
        permissionStatus: "unknown",
      }));
      return false;
    }
  }, []);

  /**
   * Revoke Screen Time authorization
   */
  const revokePermission = useCallback(async (): Promise<boolean> => {
    if (Platform.OS !== "ios" || !screenTimeService.isAvailable()) {
      return false;
    }

    try {
      const result = await screenTimeService.revokeAuthorization();

      if (result.success) {
        setState({
          isLoading: false,
          hasPermission: false,
          permissionStatus: "not_determined",
          isDenied: false,
          isNotDetermined: true,
          isUnavailable: false,
        });
      }

      return result.success;
    } catch (error) {
      console.error("Error revoking Screen Time permission:", error);
      return false;
    }
  }, []);

  /**
   * Get Screen Time data (requires authorization)
   */
  const getScreenTimeData = useCallback(async () => {
    if (
      Platform.OS !== "ios" ||
      !screenTimeService.isAvailable() ||
      !state.hasPermission
    ) {
      return null;
    }

    try {
      const data = await screenTimeService.getScreenTimeData();
      return data;
    } catch (error) {
      console.error("Error getting Screen Time data:", error);
      return null;
    }
  }, [state.hasPermission]);

  /**
   * Block specific applications (requires authorization)
   */
  const blockApplications = useCallback(
    async (applicationTokens: string[]) => {
      if (
        Platform.OS !== "ios" ||
        !screenTimeService.isAvailable() ||
        !state.hasPermission
      ) {
        return false;
      }

      try {
        const result = await screenTimeService.blockApplications(
          applicationTokens
        );
        return result.success;
      } catch (error) {
        console.error("Error blocking applications:", error);
        return false;
      }
    },
    [state.hasPermission]
  );

  // Check permission on mount
  useEffect(() => {
    checkPermission();
  }, [checkPermission]);

  return {
    ...state,
    requestPermission,
    checkPermission,
    revokePermission,
    getScreenTimeData,
    blockApplications,
    isAvailable: screenTimeService.isAvailable(),
  };
};

















