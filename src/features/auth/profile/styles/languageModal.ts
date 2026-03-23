import { View, Text, TouchableOpacity, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Overlay = styled(TouchableOpacity)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

export const Container = styled(TouchableOpacity)`
  background-color: #202020;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  width: 90%;
  max-width: 400px;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const Header = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const Title = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #faf7f3;
`;

export const CloseButton = styled(Pressable)`
  width: 32px;
  height: 32px;
  justify-content: center;
  align-items: center;
`;

export const Content = styled(View)``;

export const LanguageItem = styled(Pressable)<{ isSelected?: boolean }>`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
  background-color: ${({
    theme,
    isSelected,
  }: {
    theme: DesignSystemTokens;
    isSelected?: boolean;
  }) => (isSelected ? "#2a2a2a" : "#1a1a1a")};
`;

export const LanguageInfo = styled(View)`
  flex-direction: row;
  align-items: center;
`;

export const LanguageFlag = styled(Text)`
  font-size: 24px;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const LanguageName = styled(Text)<{ isSelected?: boolean }>`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({
    theme,
    isSelected,
  }: {
    theme: DesignSystemTokens;
    isSelected?: boolean;
  }) =>
    isSelected
      ? theme.typography.weights.semiBold
      : theme.typography.weights.regular};
  color: ${({
    theme,
    isSelected,
  }: {
    theme: DesignSystemTokens;
    isSelected?: boolean;
  }) => (isSelected ? "#faf7f3" : "#c8c5c0")};
`;
