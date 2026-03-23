import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const SectionContainer = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xl};
`;

export const SectionHeader = styled(View)`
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
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme?.colors?.black};
  margin-bottom: 4px;
`;

export const SectionSubtitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.colors?.tertiary};
`;

export const SuggestionCard = styled(Pressable)`
  width: 180px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.colors?.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.borderRadius?.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.md};
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  elevation: 3;
`;

export const IconContainer = styled(View)`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.sm};
`;

export const SuggestionText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme?.colors?.black};
  line-height: 18px;
`;
