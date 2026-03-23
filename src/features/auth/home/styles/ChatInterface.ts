import { View, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ChatContainer = styled(View)`
  flex: 1;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
`;

export const ChatHeader = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.palette?.neutral?.gray?.[300] ?? theme.colors.tertiary};
`;

export const MenuButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const LogoContainer = styled(View)`
  flex: 1;
  align-items: center;
`;

export const EmptySpace = styled(View)`
  width: 32px;
`;

export const ChatContent = styled(View)`
  flex: 1;
`;

export const ChatInputContainer = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  border-top-width: 1px;
  border-top-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.palette?.neutral?.gray?.[300] ?? theme.colors.tertiary};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
`;
