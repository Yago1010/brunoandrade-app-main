import { Pressable, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const SuggestionCardContainer = styled(Pressable)`
  background-color: #daeaff;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  margin-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  min-width: 150px;
  max-width: 200px;
  align-items: center;
  justify-content: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.08;
  shadow-radius: 4px;
  elevation: 2;
`;

export const SuggestionCardText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  text-align: center;
`;
