import { Pressable, Text, View } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const HeaderContainer = styled(View)`
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const TopRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const BackButton = styled(Pressable)`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #faf7f3;
  justify-content: center;
  align-items: center;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 2;
`;

export const Title = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: #faf7f3;
`;

export const DotsButton = styled(Pressable)`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #faf7f3;
  justify-content: center;
  align-items: center;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 2;
`;

export const ProfileInfo = styled(View)`
  align-items: center;
`;

export const AvatarContainer = styled(View)`
  width: 80px;
  height: 80px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const AvatarPlaceholder = styled(View)`
  width: 80px;
  height: 80px;
  border-radius: 40px;
  background-color: #4a4742;
  justify-content: center;
  align-items: center;
`;

export const AvatarInitials = styled(Text)`
  font-size: 28px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
`;

export const UserName = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes["2xl"]};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #faf7f3;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const UserEmail = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: #c8c5c0;
`;
