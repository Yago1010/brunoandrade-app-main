import { User } from "phosphor-react-native";
import React from "react";

import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import * as S from "../styles/profileHeader";

export const ProfileHeader: React.FC = () => {
  const { user } = useAuthState();
  const { t } = useI18n();

  return (
    <S.HeaderContainer>
      <S.TopRow>
        <S.Title>{t("profile.header.title")}</S.Title>
      </S.TopRow>

      <S.ProfileInfo>
        <S.AvatarContainer>
          <S.AvatarPlaceholder>
            <User size={40} color="#FFFFFF" weight="fill" />
          </S.AvatarPlaceholder>
        </S.AvatarContainer>

        <S.UserName>
          {user?.name || t("profile.header.defaultUserName")}
        </S.UserName>
        <S.UserEmail>
          {user?.email || t("profile.header.defaultEmail")}
        </S.UserEmail>
      </S.ProfileInfo>
    </S.HeaderContainer>
  );
};
