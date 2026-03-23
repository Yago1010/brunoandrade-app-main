import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../ui/types/designTokens";

export const ModalBackdrop = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

export const ModalContainer = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  width: 90%;
  max-width: 350px;
  min-width: 280px;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.black};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.25;
  shadow-radius: 8px;
  elevation: 8;
`;

export const ModalHeader = styled(View)`
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const ModalTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  text-align: center;
`;

export const ModalContent = styled(View)`
  align-items: center;
`;

export const MessageText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const SubMessageText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const ButtonContainer = styled(View)`
  width: 100%;
`;

export const ConfirmButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.base}
    ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  align-items: center;
  justify-content: center;
  min-height: 50px;
`;

export const ButtonText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
`;
