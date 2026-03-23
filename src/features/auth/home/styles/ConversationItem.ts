import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ConversationItemContainer = styled(Pressable)<{
  $isActive?: boolean;
}>`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md}
    ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  background-color: ${({ $isActive }) =>
    $isActive ? "#e6e3de" : "transparent"};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  margin-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const ConversationItemContent = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const ConversationItemInfo = styled(View)`
  flex: 1;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const ConversationTitle = styled(Text).attrs({
  numberOfLines: 1,
  ellipsizeMode: "tail",
})`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const ConversationPreview = styled(Text).attrs({
  numberOfLines: 1,
  ellipsizeMode: "tail",
})`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
`;

export const ConversationMeta = styled(View)`
  align-items: flex-end;
`;

export const ConversationTime = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const MessageCount = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  padding-vertical: 2px;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.full};
  min-width: 20px;
  align-items: center;
`;

export const MessageCountText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
`;

export const DeleteButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;
