import React from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import styled from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

const Container = styled(View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.base};
`;

const InputContainer = styled(View)`
  position: relative;
`;

const StyledInput = styled(TextInput)<{ isValid: boolean }>`
  width: 100%;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input.background};
  border-radius: 16px;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.text.inverse};
  border-width: 2px;
  border-color: ${({
    theme,
    isValid,
  }: {
    theme: DesignSystemTokens;
    isValid: boolean;
  }) => (isValid ? theme.colors.input.border : theme.colors.error)};
  min-height: 56px;
`;

const SkipButton = styled(TouchableOpacity)`
  align-items: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

const SkipText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
`;

export interface IQuizEmailInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSkip: () => void;
  placeholder?: string;
  isValid?: boolean;
}

export const QuizEmailInput: React.FC<IQuizEmailInputProps> = ({
  value,
  onChangeText,
  onSkip,
  placeholder,
  isValid = true,
}) => {
  const { t } = useI18n();

  return (
    <Container>
      <InputContainer>
        <StyledInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder || t("quiz.steps.email.placeholder")}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          isValid={isValid}
        />
      </InputContainer>

      <SkipButton onPress={onSkip}>
        <SkipText>{t("quiz.steps.email.skip")}</SkipText>
      </SkipButton>
    </Container>
  );
};
