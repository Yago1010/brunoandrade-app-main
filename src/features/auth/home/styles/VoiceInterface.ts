import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ModalContainer = styled(View)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.7);
  justify-content: center;
  align-items: center;
`;

export const ModalContent = styled(View)`
  flex: 1;
  width: 100%;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  padding: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing["2xl"]};
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.black};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.25;
  shadow-radius: 10px;
  elevation: 10;
`;

export const ContentContainer = styled(View)`
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing["2xl"]};
`;

export const MainCircle = styled(View)<{
  isListening?: boolean;
  isSpeaking?: boolean;
}>`
  width: 280px;
  height: 280px;
  border-radius: 140px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-width: ${({ isListening }) => (isListening ? "4px" : "0px")};
  border-color: ${({
    theme,
    isListening,
  }: {
    theme: DesignSystemTokens;
    isListening?: boolean;
  }) => (isListening ? theme.colors.error : "transparent")};
  align-items: center;
  justify-content: center;
  shadow-color: ${({
    theme,
    isListening,
  }: {
    theme: DesignSystemTokens;
    isListening?: boolean;
  }) => (isListening ? theme.colors.error : theme.colors.black)};
  shadow-offset: 0px 0px;
  shadow-opacity: ${({ isListening }) => (isListening ? 0.4 : 0.2)};
  shadow-radius: ${({ isListening }) => (isListening ? "30px" : "20px")};
  elevation: ${({ isListening }) => (isListening ? 15 : 10)};
`;

export const CircleCenter = styled(View)`
  align-items: center;
  justify-content: center;
  position: relative;
`;

export const SpeakingWave = styled(View)`
  width: 200px;
  height: 200px;
  border-radius: 100px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    `${theme.colors.primary}1A`};
  position: absolute;
`;

export const SpeakingWaveSmall = styled(View)`
  width: 140px;
  height: 140px;
  border-radius: 70px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    `${theme.colors.primary}33`};
`;

export const DotsContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  margin-top: 40px;
  height: 20px;
`;

export const Dot = styled(View)`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
`;

export const StatusText = styled(Text)<{ isListening?: boolean }>`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({
    theme,
    isListening,
  }: {
    theme: DesignSystemTokens;
    isListening?: boolean;
  }) => (isListening ? theme.colors.error : theme.colors.primary)};
  margin-top: 20px;
  text-align: center;
  min-height: 40px;
`;

export const ConfiguringContainer = styled(View)`
  align-items: center;
  justify-content: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    `${theme.colors.primary}15`};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  margin-top: 20px;
  min-width: 280px;
`;

export const ConfiguringText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes["2xl"]};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.primary};
  text-align: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

export const ControlsContainer = styled(View)`
  margin-top: 60px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 20px;
`;

export const StopButton = styled(Pressable)`
  width: 64px;
  height: 64px;
  border-radius: 32px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
  align-items: center;
  justify-content: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.error};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.3;
  shadow-radius: 8px;
  elevation: 5;
`;

export const PauseButton = styled(Pressable)`
  width: 64px;
  height: 64px;
  border-radius: 32px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  align-items: center;
  justify-content: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.3;
  shadow-radius: 8px;
  elevation: 5;
`;
