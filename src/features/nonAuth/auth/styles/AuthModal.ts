import { View, Text, Pressable, TextInput } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ModalBackdrop = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContainer = styled(View)`
  background-color: #0f0f0f;
  border: 1px solid #c8c5c0;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  width: 90%;
  max-width: 400px;
  min-width: 300px;
`;

export const ModalHeader = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const ModalTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: #faf7f3;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
`;

export const CloseButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const ModalContent = styled(View)`
  width: 100%;
`;

export const InputsContainer = styled(View)`
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const BirthDateContainer = styled(View)`
  flex-direction: row;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const BirthDateInput = styled(TextInput)`
  flex: 1;
  height: 50px;
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: 0 ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.base};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
`;

export const ButtonContainer = styled(View)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const SocialButtonsContainer = styled(View)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const ErrorText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  text-align: center;
`;

export const ForgotPasswordText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  text-align: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const ModeToggleLink = styled(Pressable)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  align-items: center;
`;

export const ModeToggleText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  text-decoration-line: underline;
`;
