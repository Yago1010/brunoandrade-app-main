import { X } from "phosphor-react-native";
import React from "react";

import { useI18n } from "../../../shared/i18n";
import * as S from "../styles";
import type { IHamburgerMenuProps } from "../types";

export const HamburgerMenu: React.FC<IHamburgerMenuProps> = ({
  isVisible,
  onClose,
}) => {
  const { t } = useI18n();

  if (!isVisible) return null;

  return (
    <S.MenuFullScreenContainer>
      <S.MenuHeader>
        <S.MenuButton onPress={onClose}>
          <X size={24} color="#000000" style={{ marginTop: 30 }} />
        </S.MenuButton>
        <S.MenuTitle>{t("home.menu.title")}</S.MenuTitle>
        <S.MenuEmptyView />
      </S.MenuHeader>

      <S.MenuContent>
        <S.MenuText>{t("home.menu.noHistory")}</S.MenuText>
      </S.MenuContent>
    </S.MenuFullScreenContainer>
  );
};
