import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { useEffect, useState, useRef } from "react";
import { Platform } from "react-native";

import { useNotificationState } from "../../stores/notificationState";

interface INotificationState {
  token: string | null;
  permission: "granted" | "denied" | "undetermined";
  isLoading: boolean;
}

export const useNotifications = () => {
  const { permissionStatus, setPermissionStatus } = useNotificationState();
  const [state, setState] = useState<INotificationState>({
    token: null,
    permission: permissionStatus,
    isLoading: false,
  });

  const requestPermissionsRef = useRef<() => Promise<string | null>>();
  const isCheckingRef = useRef(false);
  const hasInitialized = useRef(false);

  const getProjectId = () => {
    return (
      Constants.expoConfig?.extra?.eas?.projectId ||
      (Constants.expoConfig as any)?.projectId
    );
  };

  if (!requestPermissionsRef.current) {
    requestPermissionsRef.current = async (): Promise<string | null> => {
      setState((prev) => ({ ...prev, isLoading: true }));

      try {
        const { status: existingStatus } =
          await Notifications.getPermissionsAsync();

        let finalStatus = existingStatus;

        if (existingStatus !== "granted") {
          const { status } = await Notifications.requestPermissionsAsync();
          finalStatus = status;
        }

        if (finalStatus === "granted") {
          const projectId = getProjectId();

          const tokenData = await Notifications.getExpoPushTokenAsync({
            projectId,
          });

          setState({
            token: tokenData.data,
            permission: "granted",
            isLoading: false,
          });

          setPermissionStatus("granted");
          return tokenData.data;
        } else {
          setState((prev) => ({
            ...prev,
            permission: "denied",
            isLoading: false,
          }));
          setPermissionStatus("denied");
          return null;
        }
      } catch (error) {
        setState((prev) => ({
          ...prev,
          permission: "denied",
          isLoading: false,
        }));
        setPermissionStatus("denied");
        return null;
      }
    };
  }

  const checkPermissions = async () => {
    if (isCheckingRef.current || hasInitialized.current) {
      return;
    }

    if (permissionStatus === "granted" || permissionStatus === "denied") {
      setState((prev) => ({ ...prev, permission: permissionStatus }));
      hasInitialized.current = true;
      return;
    }

    isCheckingRef.current = true;
    hasInitialized.current = true;

    try {
      const { status } = await Notifications.getPermissionsAsync();

      if (status === "granted") {
        const projectId = getProjectId();

        const tokenData = await Notifications.getExpoPushTokenAsync({
          projectId,
        });

        setState({
          token: tokenData.data,
          permission: "granted",
          isLoading: false,
        });
        setPermissionStatus("granted");
      } else {
        const newStatus = status === "denied" ? "denied" : "undetermined";
        setState((prev) => ({
          ...prev,
          permission: newStatus,
          isLoading: false,
        }));
        setPermissionStatus(newStatus);
      }

      isCheckingRef.current = false;
    } catch (error) {
      setState((prev) => ({
        ...prev,
        permission: "denied",
        isLoading: false,
      }));
      setPermissionStatus("denied");
      isCheckingRef.current = false;
    }
  };

  useEffect(() => {
    if (Platform.OS !== "web") {
      checkPermissions();
    }
  }, []);

  return {
    ...state,
    requestPermissions: requestPermissionsRef.current,
    hasPermission: state.permission === "granted",
    canRequest: state.permission === "undetermined",
  };
};
