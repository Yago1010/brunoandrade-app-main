import { User, Bell } from "phosphor-react-native";
import React, { useState } from "react";

import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import * as S from "../styles/DashboardHeader";

import { NotificationsModal } from "./NotificationsModal";

interface IDashboardHeaderProps {
  userName?: string;
  customTitle?: string;
  customSubtitle?: string;
  invertLayout?: boolean;
}

export const DashboardHeader: React.FC<IDashboardHeaderProps> = ({
  userName,
  customTitle,
  customSubtitle,
  invertLayout,
}) => {
  const { user } = useAuthState();
  const { t, currentLanguage } = useI18n();
  const displayName = userName || user?.name || t("home.defaultUserName");
  const [showNotifications, setShowNotifications] = useState(false);

  const getFormattedDate = () => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    const locale =
      currentLanguage === "pt"
        ? "pt-BR"
        : currentLanguage === "es"
          ? "es-ES"
          : "en-US";

    try {
      return date.toLocaleDateString(locale, options);
    } catch (error) {
      return date.toLocaleDateString("en-US", options);
    }
  };

  return (
    <>
      <S.HeaderContainer>
        <S.UserInfoContainer>
          <S.AvatarContainer>
            <User size={24} color="#FFFFFF" weight="fill" />
          </S.AvatarContainer>
          <S.UserDetailsContainer>
            {invertLayout ? (
              <>
                <S.UserName>{customTitle || displayName}</S.UserName>
                <S.DateText>{customSubtitle || getFormattedDate()}</S.DateText>
              </>
            ) : (
              <>
                <S.DateText>{customSubtitle || getFormattedDate()}</S.DateText>
                <S.UserName>{customTitle || displayName}</S.UserName>
              </>
            )}
          </S.UserDetailsContainer>
        </S.UserInfoContainer>

        <S.NotificationButton onPress={() => setShowNotifications(true)}>
          <Bell size={28} color="#faf7f3" weight="regular" />
        </S.NotificationButton>
      </S.HeaderContainer>

      <NotificationsModal
        visible={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </>
  );
};
