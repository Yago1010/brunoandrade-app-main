import { Eye, EyeSlash } from "phosphor-react-native";
import React from "react";
import { useTheme } from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles";
import type { IPasswordInputProps } from "../types";

export const PasswordInput: React.FC<IPasswordInputProps> = ({
  value,
  placeholder,
  onChangeText,
  isValid,
  isPasswordVisible,
  onToggleVisibility,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  return (
    <S.PasswordContainer>
      <S.PasswordStyledInput
        key={`password-input-${placeholder}-${isPasswordVisible}`}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        isValid={isValid}
        secureTextEntry={!isPasswordVisible}
        autoCorrect={false}
        autoCapitalize="none"
        placeholderTextColor={theme.colors.tertiary}
        textContentType="password"
        importantForAutofill="no"
      />
      <S.PasswordToggle onPress={onToggleVisibility}>
        {isPasswordVisible ? (
          <EyeSlash size={20} color={theme.colors.tertiary} />
        ) : (
          <Eye size={20} color={theme.colors.tertiary} />
        )}
      </S.PasswordToggle>
    </S.PasswordContainer>
  );
};
