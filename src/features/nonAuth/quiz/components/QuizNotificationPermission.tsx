import * as Notifications from "expo-notifications";
import React, { useEffect, useState } from "react";
import { Switch, Pressable } from "react-native";

import { useNotifications } from "../../../../shared/hooks/useNotifications";
import { useI18n } from "../../../../shared/i18n";
import * as SS from "../styles/QuizScreen";

interface IQuizNotificationPermissionProps {
  onPermissionGranted?: () => void;
}

export const QuizNotificationPermission: React.FC<
  IQuizNotificationPermissionProps
> = ({ onPermissionGranted }) => {
  const { t } = useI18n();
  const { requestPermissions, hasPermission } = useNotifications();
  const [isEnabled, setIsEnabled] = useState(hasPermission);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsEnabled(hasPermission);
  }, [hasPermission]);

  const handleToggle = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      if (requestPermissions) {
        await requestPermissions();
        const { status } = await Notifications.getPermissionsAsync();
        setIsEnabled(status === "granted");
        if (status === "granted" && onPermissionGranted) {
          setTimeout(() => {
            onPermissionGranted();
          }, 500);
        }
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SS.TextContainer>
      <SS.NotificationPermissionTitle>
        {t("quiz.steps.notificationPermission.title")}
      </SS.NotificationPermissionTitle>

      <Pressable onPress={handleToggle} disabled={isLoading}>
        <SS.NotificationCard $isEnabled={isEnabled}>
          <SS.NotificationCardHeader>
            <SS.NotificationCardTitle $isEnabled={isEnabled}>
              {t("quiz.steps.notificationPermission.cardTitle")}
            </SS.NotificationCardTitle>
            <SS.NotificationSwitchContainer>
              <SS.NotificationSwitchWrapper>
                <Switch
                  value={isEnabled}
                  onValueChange={handleToggle}
                  disabled={isLoading}
                  trackColor={{ false: "#424242", true: "#4a9eff" }}
                  thumbColor={isEnabled ? "#ffffff" : "#ffffff"}
                  ios_backgroundColor="#424242"
                />
              </SS.NotificationSwitchWrapper>
            </SS.NotificationSwitchContainer>
          </SS.NotificationCardHeader>
          <SS.NotificationCardText $isEnabled={isEnabled}>
            {t("quiz.steps.notificationPermission.cardText")}
          </SS.NotificationCardText>
        </SS.NotificationCard>
      </Pressable>
    </SS.TextContainer>
  );
};
