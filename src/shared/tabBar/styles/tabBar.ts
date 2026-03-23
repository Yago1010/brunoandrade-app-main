import { Pressable, View, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../ui/types/designTokens";

interface ITabBarContainerProps {
  bottomInset: number;
}

export const TabBarContainer = styled(View)<ITabBarContainerProps>`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  background-color: transparent;
  border-top-width: 0;
  border-top-color: transparent;
  padding-left: 20px;
  padding-right: 20px;
  padding-top: 12px;
  padding-bottom: ${({
    theme,
    bottomInset,
  }: {
    theme: DesignSystemTokens;
    bottomInset: number;
  }) => {
    const defaultPadding = 8;
    return `${defaultPadding + bottomInset}px`;
  }};
`;

export const TabButton = styled(Pressable)`
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  min-width: 60px;
`;

interface ITabLabelProps {
  isActive?: boolean;
}

export const TabLabel = styled(Text)<ITabLabelProps>`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary || "System"};
  font-size: 11px;
  font-weight: 600;
  color: ${({ isActive }: { isActive?: boolean }) =>
    isActive ? "#FFFFFF" : "#666666"};
  margin-top: 4px;
`;
