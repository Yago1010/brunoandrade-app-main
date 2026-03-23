import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const SectionContainer = styled(View)`
  margin-bottom: 0;
`;

export const SectionHeader = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
`;

export const SectionTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.xl};
  font-weight: normal;
  color: #faf7f3;
`;

export const SeeMoreButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.xs};
`;

export const SeeMoreText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.sm};
  color: #5ba4ff;
`;

export const AchievementCard = styled(View)`
  width: 200px;
  background-color: #202020;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.borderRadius?.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.md};
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.3;
  shadow-radius: 8px;
  elevation: 3;
`;

export const IconContainer = styled(View)`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: rgba(91, 164, 255, 0.1);
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.sm};
`;

export const CardContent = styled(View)`
  flex: 1;
`;

export const AchievementTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.semiBold};
  color: #faf7f3;
  margin-bottom: 4px;
`;

export const AchievementDescription = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.xs};
  color: #c8c5c0;
  line-height: 16px;
`;

export const ProgressContainer = styled(View)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.sm};
`;

export const ProgressBar = styled(View)`
  height: 8px;
  background-color: rgba(0, 0, 0, 0.05);
  border-radius: 4px;
  overflow: hidden;
`;

export const ProgressFill = styled(View)`
  height: 100%;
  background-color: #5ba4ff;
  border-radius: 4px;
`;

export const EmptyStateContainer = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.xl};
  align-items: center;
`;

export const EmptyStateText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.colors?.tertiary};
  text-align: center;
`;
