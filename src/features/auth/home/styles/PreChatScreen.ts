import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Container = styled(View)`
  flex: 1;
  background-color: #0f0f0f;
`;

export const Header = styled(View)`
  flex-direction: row;
  justify-content: flex-end;
  padding: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg || "16px"};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.sm || "8px"};
`;

export const Content = styled(View)`
  flex: 1;
  padding: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg || "16px"};
  align-items: center;
`;

export const Title = styled(Text)`
  font-family: "Gebuk-Regular";
  font-size: 24px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.medium || "500"};
  color: #ffffff;
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xl || "24px"};
  line-height: 32px;
`;

export const TopicsContainer = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  max-width: 380px;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xl || "24px"};
  padding: 0 20px;
`;

export const TopicButton = styled(Pressable)<{ color: string }>`
  width: 110px;
  height: 110px;
  justify-content: center;
  align-items: center;
  margin: 25px 5px;
  position: relative;
  transform: scale(1);

  &:active {
    transform: scale(0.95);
  }
`;

export const CircleLayer = styled(View)<{
  color: string;
  size: number;
  opacity: number;
  offsetX?: number;
  offsetY?: number;
}>`
  position: absolute;
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  border-radius: ${({ size }) => size / 2}px;
  background-color: ${({ color }) => color};
  opacity: ${({ opacity }) => opacity};
  shadow-color: ${({ color }) => color};
  shadow-offset: 0px 3px;
  shadow-opacity: 0.3;
  shadow-radius: 8px;
  elevation: 4;
  transform: translateX(${({ offsetX = 0 }) => offsetX}px)
    translateY(${({ offsetY = 0 }) => offsetY}px);
`;

export const TopicContent = styled(View)`
  align-items: center;
  justify-content: center;
  z-index: 10;
  position: relative;
`;

export const TopicTitle = styled(Text)`
  font-family: "Gebuk-Regular";
  font-size: 18px;
  font-weight: bold;
  color: #000000;
  text-align: center;
  line-height: 20px;
  text-shadow: none;
`;

export const TopicSubtitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary || "System"};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.sm || "14px"};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.medium || "500"};
  color: #000000;
  text-align: center;
  opacity: 0.8;
`;
