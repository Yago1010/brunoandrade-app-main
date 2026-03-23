import { useEffect } from "react";

import { useNotifications } from "../../../../shared/hooks";
import { useNotificationState } from "../../../../stores/notificationState";

export const useAuthPermissions = () => {
  const { requestPermissions, canRequest, hasPermission } = useNotifications();
  const { setNotificationToken, notificationToken } = useNotificationState();

  useEffect(() => {
    const requestNotificationPermissions = async () => {
      if (notificationToken) {
        return;
      }

      if (canRequest && !hasPermission && requestPermissions) {
        const token = await requestPermissions();

        if (token) {
          setNotificationToken(token);
        }
      }
    };

    requestNotificationPermissions();
  }, [
    canRequest,
    hasPermission,
    requestPermissions,
    setNotificationToken,
    notificationToken,
  ]);
};
