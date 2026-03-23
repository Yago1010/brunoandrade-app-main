import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ModalOverlay = styled(Pressable)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

export const ModalContainer = styled(View)`
  width: 90%;
  max-width: 400px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.colors?.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.borderRadius?.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.lg};
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.25;
  shadow-radius: 12px;
  elevation: 10;
`;

export const ModalHeader = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xl};
`;

export const ModalTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme?.colors?.black};
`;

export const CloseButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.xs};
`;

export const CloseButtonText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.colors?.primary};
`;

export const EmptyContainer = styled(View)`
  align-items: center;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xl};
`;

export const EmptyIconContainer = styled(View)`
  width: 80px;
  height: 80px;
  border-radius: 40px;
  background-color: rgba(0, 0, 0, 0.05);
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
`;

export const EmptyTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.semiBold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme?.colors?.black};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.sm};
`;

export const EmptyDescription = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.colors?.tertiary};
  text-align: center;
`;
