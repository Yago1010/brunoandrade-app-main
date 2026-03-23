import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const SectionContainer = styled(View)`
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
`;

export const SectionHeader = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
`;

export const SectionTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.xl};
  font-weight: normal;
  color: #FFFFFF;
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

export const SingleCardContainer = styled(View)`
  background-color: #faf7f3;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.borderRadius?.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.md};
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 8px;
  elevation: 3;
`;

export const CardInnerHeader = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
`;

export const ItemsContainer = styled(View)`
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.md};
`;

export const AnalysisItem = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const ItemLeft = styled(View)`
  flex-direction: row;
  align-items: center;
  flex: 0.4;
`;

export const IconContainer = styled(View)`
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xs};
`;

export const ItemTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.base};
  color: #FFFFFF;
`;

interface IScoreTextProps {
  color: string;
}

export const ScoreText = styled(Text)<IScoreTextProps>`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.bold};
  color: ${({ color }) => color};
`;

export const ProgressBarContainer = styled(View)`
  flex: 0.3;
  height: 10px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 5px;
  overflow: hidden;
`;

interface IProgressBarFillProps {
  color: string;
}

export const ProgressBarFill = styled(View)<IProgressBarFillProps>`
  height: 100%;
  background-color: ${({ color }) => color};
  border-radius: 5px;
`;
