import { LinearGradient } from "expo-linear-gradient";
import { View, Text, Pressable, ScrollView } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const BackgroundImageContainer = styled(View)`
  flex: 1;
  background-color: #000;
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
  color: #ffffff;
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

export const FormContainer = styled(View)`
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const FieldContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  background-color: #000000;
  border: 2px solid #ffffff;
  border-radius: 12px;
  padding-vertical: 16px;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

export const FieldIcon = styled(View)`
  width: 24px;
  height: 24px;
  justify-content: center;
  align-items: center;
`;

export const FieldText = styled(Text)`
  flex: 1;
  font-size: 16px;
  color: #ffffff;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
`;

export const GenderContainer = styled(View)`
  flex-direction: row;
  gap: 0px;
  border: 2px solid #ffffff;
  border-radius: 12px;
  overflow: hidden;
`;

export const GenderButton = styled(Pressable)<{
  isSelected: boolean;
  isFirst?: boolean;
}>`
  flex: 1;
  padding-vertical: 16px;
  align-items: center;
  justify-content: center;
  background-color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#FFFFFF" : "#000000"};
  border-right-width: ${({ isFirst }: { isFirst?: boolean }) =>
    isFirst ? "1px" : "0px"};
  border-right-color: #ffffff;
  border-radius: 10px;
`;

export const GenderButtonText = styled(Text)<{ isSelected: boolean }>`
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#000000" : "#FFFFFF"};
`;

export const LinkContainer = styled(Pressable)`
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  align-items: center;
`;

export const LinkText = styled(Text)`
  font-size: 16px;
  color: #ffffff;
  text-decoration-line: underline;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
`;

export const DeleteButton = styled(Pressable)`
  background-color: #e53430;
  border-radius: 12px;
  padding-vertical: 18px;
  align-items: center;
  justify-content: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  border: 1px solid #fff;
`;

export const DeleteButtonText = styled(Text)`
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: #ffffff;
`;

export const GradientContainer = styled(LinearGradient)`
  flex: 1;
`;

export const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const BackButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
`;

export const EmptySpace = styled(View)`
  width: 40px;
`;
