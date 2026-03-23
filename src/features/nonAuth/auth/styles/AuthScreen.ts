import { LinearGradient } from "expo-linear-gradient";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const GradientContainer = styled(LinearGradient)`
  flex: 1;
`;

export const StyledSafeAreaView = styled(SafeAreaView)`
  flex: 1;
`;

export const Container = styled(View)`
  flex: 1;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const ContentContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const AuthButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  width: 100%;
`;

export const AuthButtonText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
`;

export const AppleButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.black};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  width: 100%;
`;

export const AppleButtonText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
`;
