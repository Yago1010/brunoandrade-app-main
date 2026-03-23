import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const HeaderContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-bottom-width: 1px;
  border-bottom-color: #dfe4ec;
`;

export const HeaderLeft = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const MenuButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const HeaderTitle = styled(Text).attrs({
  numberOfLines: 1,
  ellipsizeMode: "tail",
})`
  flex: 1;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const HeaderActions = styled(View)`
  flex-direction: row;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const ActionButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;
