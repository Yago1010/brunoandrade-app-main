import { LinearGradient } from "expo-linear-gradient";
import { View, Text, Pressable, ScrollView } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const GradientContainer = styled(LinearGradient)`
  flex: 1;
`;

export const Container = styled(View)`
  flex: 1;
  background-color: transparent;
`;

export const ContentContainer = styled(ScrollView)`
  flex: 1;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const Section = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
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
