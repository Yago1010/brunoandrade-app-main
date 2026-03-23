import { View, Text, Pressable, Modal } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ModalOverlay = styled(View)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

export const ModalContent = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  width: 90%;
  max-width: 400px;
  align-items: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.black};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.25;
  shadow-radius: 8px;
  elevation: 5;
`;

export const VoiceAnimationContainer = styled(View)`
  width: 200px;
  height: 200px;
  align-items: center;
  justify-content: center;
  margin-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const VoiceStatusText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const VoiceButtonsContainer = styled(View)`
  flex-direction: row;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const StopButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.full};
  width: 80px;
  height: 80px;
  align-items: center;
  justify-content: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.2;
  shadow-radius: 4px;
  elevation: 3;
`;

export const BackButton = styled(Pressable)`
  background-color: #f2f4f7;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.full};
  width: 80px;
  height: 80px;
  align-items: center;
  justify-content: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.tertiary};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 2;
`;

export const ButtonLabel = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
  text-align: center;
`;
