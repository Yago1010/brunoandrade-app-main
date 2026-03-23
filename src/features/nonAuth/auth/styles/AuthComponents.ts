import { View, Text, Pressable, TextInput } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const StyledButton = styled(Pressable)<{ disabled: boolean }>`
  background-color: ${({
    theme,
    disabled,
  }: {
    theme: DesignSystemTokens;
    disabled: boolean;
  }) => (disabled ? theme.colors.tertiary : theme.colors.primary)};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  align-items: center;
  justify-content: center;
  min-height: 48px;
  width: 100%;
`;

export const ButtonText = styled(Text)<{ disabled: boolean }>`
  color: ${({
    theme,
    disabled,
  }: {
    theme: DesignSystemTokens;
    disabled: boolean;
  }) => (disabled ? theme.colors.black : theme.colors.white)};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
`;

export const PasswordContainer = styled(View)`
  position: relative;
  width: 100%;
`;

export const PasswordStyledInput = styled(TextInput)<{ isValid: boolean }>`
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.input.border};
  border-radius: 8px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input.background};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  padding-right: 48px;
  min-height: 48px;
  width: 100%;
`;

export const PasswordToggle = styled(Pressable)`
  position: absolute;
  right: 12px;
  top: 0;
  bottom: 0;
  width: 40px;
  justify-content: center;
  align-items: center;
`;

export const InputStyledInput = styled(TextInput)<{ isValid: boolean }>`
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.input.border};
  border-radius: 8px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input.background};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  min-height: 48px;
`;

export const HeaderContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  position: relative;
  padding-left: 80px;
  z-index: 2;
`;

export const BackButtonContainer = styled(View)`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 70px;
  justify-content: center;
  align-items: flex-start;
`;

export const BackButton = styled(Pressable)`
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  margin-left: -12px;
`;

export const CenterContainer = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const BrainIconContainer = styled(View)`
  align-items: center;
  margin-left: -8px;
  justify-content: center;
`;
