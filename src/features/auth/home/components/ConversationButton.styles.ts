import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ConversationContainer = styled(View)`
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const ConversationButton = styled(Pressable)<{
  backgroundColor: string;
  disabled: boolean;
}>`
  background-color: ${({ backgroundColor }) => backgroundColor};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.full};
  width: 80px;
  height: 80px;
  align-items: center;
  justify-content: center;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.tertiary};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 8px;
  elevation: 3;
`;

export const ConversationButtonText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  text-align: center;
`;

export const ConversationErrorContainer = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border: 2px solid
    ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  align-items: center;
  max-width: 300px;
`;

export const ConversationErrorTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.primary};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const ConversationErrorText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const ConversationErrorHelp = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  text-align: center;
  font-style: italic;
`;

export const ConversationDebugContainer = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  max-width: 300px;
`;

export const ConversationDebugTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const ConversationDebugText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  text-align: left;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;
