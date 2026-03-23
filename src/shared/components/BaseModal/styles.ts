import { LinearGradient } from "expo-linear-gradient";
import { View, Text, TouchableOpacity, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../ui/types/designTokens";

export const Overlay = styled(TouchableOpacity)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

interface IContainerWrapperProps {
  maxWidth?: number;
}

export const ContainerWrapper = styled(View)<IContainerWrapperProps>`
  width: 85%;
  max-width: ${({ maxWidth }) => maxWidth || 340}px;
`;

export const GradientContainer = styled(LinearGradient)`
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
`;

interface IContainerProps {
  padding?: "sm" | "md" | "lg" | "xl";
}

export const Container = styled(TouchableOpacity)<IContainerProps>`
  padding: ${({
    theme,
    padding,
  }: {
    theme: DesignSystemTokens;
    padding?: string;
  }) => (padding ? theme.spacing[padding] : theme.spacing.lg)};
  align-items: center;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
`;

export const Header = styled(View)`
  width: 100%;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const HeaderTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  flex: 1;
  text-align: center;
`;

export const CloseButton = styled(Pressable)`
  width: 32px;
  height: 32px;
  justify-content: center;
  align-items: center;
  position: absolute;
  right: 0;
  top: 0;
`;

export const Content = styled(View)`
  width: 100%;
`;

interface IFooterProps {
  alignment?: "center" | "space-between" | "flex-end";
}

export const Footer = styled(View)<IFooterProps>`
  width: 90%;
  flex-direction: row;
  justify-content: ${({ alignment }) => alignment || "center"};
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

interface IButtonProps {
  variant?: "primary" | "secondary" | "danger";
  fullWidth?: boolean;
  disabled?: boolean;
}

const getButtonBackground = (
  variant: string = "primary",
  theme: DesignSystemTokens
) => {
  switch (variant) {
    case "danger":
      return theme.colors.error;
    case "secondary":
      return theme.colors.white;
    default:
      return theme.colors.primary;
  }
};

const getButtonBorder = (variant: string = "primary") => {
  return variant === "secondary" ? "#bddbff" : "transparent";
};

export const ModalButton = styled(Pressable)<IButtonProps>`
  flex: ${({ fullWidth }) => (fullWidth ? 1 : 0)};
  background-color: ${({
    theme,
    variant,
    disabled,
  }: {
    theme: DesignSystemTokens;
    variant?: string;
    disabled?: boolean;
  }) =>
    disabled
      ? theme.colors.primaryDisabled
      : getButtonBackground(variant, theme)};
  border-width: ${({ variant }) => (variant === "secondary" ? 1 : 0)}px;
  border-color: ${({ variant }) => getButtonBorder(variant)};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  align-items: center;
  justify-content: center;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

interface IButtonTextProps {
  variant?: "primary" | "secondary" | "danger";
}

const getButtonTextColor = (variant: string = "primary") => {
  return variant === "secondary" ? "#0C111D" : "#FFFFFF";
};

export const ModalButtonText = styled(Text)<IButtonTextProps>`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({ variant }) => getButtonTextColor(variant)};
`;
