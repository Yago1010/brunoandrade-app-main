import { LinearGradient } from "expo-linear-gradient";
import { Pressable, ScrollView, Text, View } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const BackgroundImageContainer = styled(View)`
  flex: 1;
  background-color: #000000;
`;

export const Container = styled(View)`
  flex: 1;
  background-color: transparent;
`;

export const ScrollContainer = styled(ScrollView)`
  flex: 1;
`;

export const HeaderContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const Title = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: #FFFFFF;
`;

export const ProfileInfo = styled(View)`
  align-items: center;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const AvatarContainer = styled(View)`
  width: 100px;
  height: 100px;
  margin-bottom: 20px;
`;

export const AvatarPlaceholder = styled(View)`
  width: 100px;
  height: 100px;
  border-radius: 50px;
  background-color: #4a4742;
  justify-content: center;
  align-items: center;
`;

export const MenuContainer = styled(View)`
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
  gap: 22px;
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const MenuButton = styled(Pressable)`
  background-color: #000000;
  border-radius: 12px;
  padding-vertical: 18px;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  align-items: center;
  justify-content: center;
  border: 2px solid #FFFFFF;
`;

export const MenuButtonText = styled(Text)`
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #FFFFFF;
`;

export const DangerMenuButton = styled(Pressable)`
  background-color: #000000;
  border-radius: 12px;
  padding-vertical: 18px;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  align-items: center;
  justify-content: center;
  border: 1px solid #E53430;
`;

export const DangerMenuButtonText = styled(Text)`
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: #FFFFFF;
`;

export const EditProfileContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  elevation: 10;
`;

// Old styles kept for backward compatibility
export const GradientContainer = styled(LinearGradient)`
  flex: 1;
`;

export const ContentContainer = styled(View)`
  flex: 1;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const Section = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const SectionTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #c8c5c0;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const MenuItemWrapper = styled(View)``;

export const MenuItem = styled(Pressable)`
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const MenuItemContent = styled(View)`
  flex-direction: row;
  align-items: center;
`;

export const MenuItemIcon = styled(View)`
  width: 36px;
  height: 36px;
  justify-content: center;
  align-items: center;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const MenuItemText = styled(Text)`
  flex: 1;
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: #faf7f3;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
`;

export const Divider = styled(View)`
  height: 2px;
  background-color: #4a4742;
`;

export const DangerSection = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 3px;
  elevation: 3;
`;

export const DangerSectionHeader = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const DangerIcon = styled(View)`
  width: 32px;
  height: 32px;
  border-radius: 16px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
  justify-content: center;
  align-items: center;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const DangerTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
`;

export const DangerDescription = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  line-height: 20px;
`;

export const DangerButton = styled(Pressable)<{ isLast?: boolean }>`
  flex-direction: row;
  align-items: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  margin-bottom: ${({
    theme,
    isLast,
  }: {
    theme: DesignSystemTokens;
    isLast?: boolean;
  }) => (isLast ? "0px" : theme.spacing.md)};
`;

export const DangerButtonText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;
