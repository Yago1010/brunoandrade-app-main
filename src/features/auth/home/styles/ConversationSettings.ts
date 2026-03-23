import { View, Text, Pressable, TextInput } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ModalOverlay = styled(Pressable)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

export const ModalContent = styled(Pressable)`
  width: 90%;
  max-width: 400px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.black};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.2;
  shadow-radius: 8px;
  elevation: 10;
`;

export const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.palette?.neutral?.gray?.[300] ?? theme.colors.tertiary};
`;

export const HeaderTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
`;

export const CloseButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const SettingsContainer = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const SettingItem = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const SettingLabel = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const TitleInputContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const TitleInput = styled(TextInput)`
  flex: 1;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  border-width: 1px;
  border-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
`;

export const TitleActions = styled(View)`
  flex-direction: row;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const IconButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const TitleDisplayContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const TitleText = styled(Text)`
  flex: 1;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
`;

export const EditButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm}
    ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.palette?.primary?.[100] ?? theme.colors.primaryLight};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
`;

export const EditButtonText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.primary};
`;

export const Separator = styled(View)`
  height: 1px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.palette?.neutral?.gray?.[300] ?? theme.colors.tertiary};
  margin-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const InfoRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const InfoLabel = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
`;

export const InfoValue = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
`;

export const DeleteButton = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const DeleteButtonText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
`;
