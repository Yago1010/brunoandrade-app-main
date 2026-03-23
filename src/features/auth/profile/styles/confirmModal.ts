import { LinearGradient } from "expo-linear-gradient";
import { View, Text, TouchableOpacity, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Overlay = styled(TouchableOpacity)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

export const GradientContainer = styled(LinearGradient)`
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  width: 85%;
  max-width: 340px;
  background-color: #202020;
`;

export const Container = styled(TouchableOpacity)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  align-items: center;
`;

export const IconContainer = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const Title = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #faf7f3;
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const Description = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: #c8c5c0;
  text-align: center;
  line-height: 22px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const ButtonContainer = styled(View)`
  width: 90%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

export const CancelButton = styled(Pressable)`
  width: 100%;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  align-items: center;
  justify-content: center;
`;

export const CancelButtonText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
`;

export const ConfirmButton = styled(Pressable)`
  width: 100%;
  background-color: #faf7f3;
  border-width: 1px;
  border-color: #4a4742;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  align-items: center;
  justify-content: center;
`;

export const ConfirmButtonText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #0c111d;
`;
