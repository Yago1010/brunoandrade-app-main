import { List, X } from "phosphor-react-native";
import React from "react";
import { Image } from "react-native";
import { useTheme } from "styled-components";

import { ASSETS } from "../../app/constants/assets";
import { LanguageDropdown } from "../languageSelection";
import type { DesignSystemTokens } from "../ui/types/designTokens";

import { HamburgerMenu } from "./components/HamburgerMenu";
import { useAuthHeader } from "./hooks";
import * as S from "./styles";
import type { IAuthHeaderProps } from "./types/authHeader";

export const AuthHeader: React.FC<IAuthHeaderProps> = ({
  showLanguageDropdown = false,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const { isMenuOpen, toggleMenu, closeMenu } = useAuthHeader();

  return (
    <>
      <S.HeaderContainer>
        <S.MenuButton onPress={toggleMenu}>
          {isMenuOpen ? (
            <X size={24} color={theme.colors.black} />
          ) : (
            <List size={24} color={theme.colors.black} />
          )}
        </S.MenuButton>

        <S.BrainIconContainer>
          <Image
            source={ASSETS.images.logo}
            style={{ width: 100, height: 35 }}
            resizeMode="contain"
          />
        </S.BrainIconContainer>

        {showLanguageDropdown ? <LanguageDropdown /> : <S.EmptyView />}
      </S.HeaderContainer>

      <HamburgerMenu isVisible={isMenuOpen} onClose={closeMenu} />
    </>
  );
};
