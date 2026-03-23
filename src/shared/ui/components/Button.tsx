import React from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../types/designTokens";

interface IButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "quiz";
}

const StyledButton = styled(Pressable)<{ disabled: boolean; variant: string }>`
  background-color: ${({
    theme,
    disabled,
    variant,
  }: {
    theme: DesignSystemTokens;
    disabled: boolean;
    variant: string;
  }) => {
    if (disabled) return theme.colors.tertiary;
    if (variant === "quiz") return theme.colors.input.nextButton;
    return variant === "secondary"
      ? theme.colors.secondary
      : theme.colors.primary;
  }};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  align-items: center;
  justify-content: center;
  min-height: 48px;
  width: 100%;
`;

const ButtonText = styled(Text)<{ disabled: boolean; variant: string }>`
  color: ${({
    theme,
    disabled,
    variant,
  }: {
    theme: DesignSystemTokens;
    disabled: boolean;
    variant: string;
  }) => {
    if (disabled) return theme.colors.black;
    if (variant === "quiz") return theme.colors.black;
    return theme.colors.white;
  }};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
`;

export const Button: React.FC<IButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
}) => {
  const isDisabled = disabled || loading;

  return (
    <StyledButton onPress={onPress} disabled={isDisabled} variant={variant}>
      {loading ? (
        <ActivityIndicator size="small" color="#FFFFFF" />
      ) : (
        <ButtonText disabled={isDisabled} variant={variant}>
          {title}
        </ButtonText>
      )}
    </StyledButton>
  );
};
