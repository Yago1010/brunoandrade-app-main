import { LinearGradient } from "expo-linear-gradient";
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  TextInput,
  ScrollView,
} from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Overlay = styled(TouchableOpacity)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

export const GradientContainer = styled(LinearGradient)`
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  width: 90%;
  max-width: 380px;
  max-height: 85%;
`;

export const Container = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const ScrollContainer = styled(ScrollView)``;

export const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const Title = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #faf7f3;
  flex: 1;
  text-align: center;
  margin-left: 30px;
`;

export const CloseButton = styled(TouchableOpacity)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const FormContainer = styled(View)`
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

export const InputGroup = styled(View)`
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const Label = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: #faf7f3;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const InputContainer = styled(View)`
  position: relative;
`;

export const PasswordInput = styled(TextInput)<{ hasError?: boolean }>`
  background-color: #faf7f3;
  border-width: 1px;
  border-color: ${({
    theme,
    hasError,
  }: {
    theme: DesignSystemTokens;
    hasError?: boolean;
      }) => (hasError ? theme.colors.error : "#E0E0E0")};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: 18px
    ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  padding-right: 50px;
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: #0f0f0f;
`;

export const EyeButton = styled(TouchableOpacity)`
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-12px);
`;

export const ErrorText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const ValidationContainer = styled(View)`
  background-color: #2a2a2a;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const ValidationTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: #faf7f3;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const ValidationRow = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const ValidationText = styled(Text)<{ isValid: boolean }>`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({
    theme,
    isValid,
  }: {
    theme: DesignSystemTokens;
    isValid: boolean;
  }) => (isValid ? theme.colors.success : "#c8c5c0")};
  flex: 1;
`;

export const ButtonContainer = styled(View)`
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const SaveButton = styled(Pressable)<{ disabled?: boolean }>`
  width: 100%;
  background-color: ${({
    theme,
    disabled,
  }: {
    theme: DesignSystemTokens;
    disabled?: boolean;
  }) => (disabled ? "#D0D5DD" : "#faf7f3")};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  border-width: 1px;
  border-color: #000000;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  align-items: center;
  justify-content: center;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

export const SaveButtonText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #0f0f0f;
`;

export const CancelButton = styled(Pressable)`
  width: 100%;
  background-color: transparent;
  border-width: 1px;
  border-color: #faf7f3;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  align-items: center;
  justify-content: center;
`;

export const CancelButtonText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #faf7f3;
`;
