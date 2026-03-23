import { Pressable, View, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../ui/types/designTokens";

export const HeaderContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  z-index: 2;
`;

export const BackButton = styled(Pressable)`
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
`;

export const Title = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  text-align: center;
`;

export const ProgressContainer = styled(View)`
  flex: 1;
  height: 8px;
  background-color: #202020;
  border-radius: 4px;
  overflow: hidden;
`;

export const ProgressBar = styled(View)<{ width: number }>`
  height: 100%;
  background-color: #FFFFFF;
  width: ${({ width }: { width: number }) => `${width}%`};
  border-radius: 4px;
`;
