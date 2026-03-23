import { View, Text, ScrollView } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const WelcomeContainer = styled(View)`
  flex: 1;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
`;

export const WelcomeContent = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const WelcomeTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes["2xl"]};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const WelcomeSubtitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  text-align: center;
`;

export const SuggestionsContainer = styled(ScrollView).attrs({
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerStyle: {
    paddingHorizontal: 8,
  },
})`
  max-height: 120px;
  margin-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const InputContainer = styled(View)`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-top-width: 1px;
  border-top-color: #dfe4ec;
`;
