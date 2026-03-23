import { View, TextInput, Pressable, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const MessageInputContainer = styled(View)`
  flex-direction: row;
  align-items: flex-end;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const InputWrapper = styled(View)`
  flex: 1;
  flex-direction: row;
  align-items: flex-end;
  background-color: #faf7f3;
  border: 1px solid #dfe4ec;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
  min-height: 48px;
  max-height: 120px;
`;

export const StyledTextInput = styled(TextInput)`
  flex: 1;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: #0f0f0f;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  max-height: 100px;
`;

export const SendButton = styled(Pressable)`
  background-color: #faf7f3;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.full};
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
`;

export const CharacterCounter = styled(Text)<{ $isValid: boolean }>`
  position: absolute;
  bottom: 4px;
  right: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  color: ${({
    theme,
    $isValid,
  }: {
    theme: DesignSystemTokens;
    $isValid: boolean;
  }) => ($isValid ? theme.colors.tertiary : theme.colors.error)};
`;
