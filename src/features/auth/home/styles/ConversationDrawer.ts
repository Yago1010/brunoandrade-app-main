import { View, Text, Pressable, ScrollView, Modal } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const DrawerOverlay = styled(Pressable)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.4);
  justify-content: flex-start;
`;

export const DrawerContainer = styled(View)`
  width: 85%;
  max-width: 320px;
  height: 100%;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.black};
  shadow-offset: 2px 0px;
  shadow-opacity: 0.25;
  shadow-radius: 8px;
  elevation: 10;
`;

export const DrawerHeader = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  border-bottom-width: 1px;
  border-bottom-color: #dfe4ec;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const DrawerTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
`;

export const NewChatButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm}
    ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const NewChatButtonText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
`;

export const ConversationsList = styled(ScrollView).attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    paddingBottom: 20,
  },
})`
  flex: 1;
`;

export const DateSection = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md}
    ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const DateSectionTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  text-transform: uppercase;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const EmptyState = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const EmptyStateText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  text-align: center;
`;

export const LoadingContainer = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  align-items: center;
`;

export const CloseButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const HeaderActions = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const IconButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const LoadMoreButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.secondaryLight};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md}px;
  align-items: center;
`;

export const LoadMoreText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
`;
