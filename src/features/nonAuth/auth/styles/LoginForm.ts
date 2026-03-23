import { View, Text, Pressable, TextInput } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const FormWrapper = styled(View)`
  flex: 1;
`;

export const FormContainer = styled(View)`
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const BackButton = styled(Pressable)`
  position: absolute;
  top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  left: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: #faf7f3;
  align-items: center;
  justify-content: center;
  z-index: 10;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 2;
`;

export const TitleContainer = styled(View)`
  align-items: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

export const LogoContainer = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  align-items: center;
  justify-content: center;
`;

export const Title = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 18px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: #faf7f3;
  margin-bottom: 8px;
`;

export const Subtitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #faf7f3;
  text-align: center;
  margin-bottom: 24px;
`;

export const InputsContainer = styled(View)`
  margin-bottom: 20px;
`;

export const InputLabel = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #faf7f3;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

interface IInputProps {
  isValid: boolean;
}

export const StyledInput = styled(TextInput)<IInputProps>`
  background-color: #faf7f3;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: #0f0f0f;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  border-width: 1px;
  border-color: ${({
    theme,
    isValid,
  }: {
    theme: DesignSystemTokens;
    isValid: boolean;
  }) => (isValid ? "#faf7f3" : theme.colors.error)};
`;

export const PasswordInputContainer = styled(View)`
  position: relative;
  width: 100%;
`;

export const PasswordStyledInput = styled(StyledInput)`
  padding-right: 50px;
`;

export const PasswordToggleButton = styled(Pressable)`
  position: absolute;
  right: 12px;
  top: 14px;
  padding: 4px;
  z-index: 1;
`;

export const CheckboxContainer = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

interface ICheckboxProps {
  selected: boolean;
}

export const Checkbox = styled(View)<ICheckboxProps>`
  width: 20px;
  height: 20px;
  border-radius: 4px;
  border-width: 2px;
  border-color: ${({
    theme,
    selected,
  }: {
    theme: DesignSystemTokens;
    selected: boolean;
  }) => (selected ? "#faf7f3" : "#c8c5c0")};
  background-color: ${({
    theme,
    selected,
  }: {
    theme: DesignSystemTokens;
    selected: boolean;
  }) => (selected ? "#faf7f3" : "#0f0f0f")};
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const CheckboxLabel = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #faf7f3;
  flex: 1;
`;

export const ErrorText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  text-align: center;
`;

export const ButtonsContainer = styled(View)``;

interface ISubmitButtonProps {
  disabled?: boolean;
}

export const SubmitButton = styled(Pressable)<ISubmitButtonProps>`
  background-color: #faf7f3;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  opacity: ${({ disabled }) => (disabled ? 0.3 : 1)};
`;

export const SubmitButtonText = styled(Text)`
  color: #0f0f0f;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
`;

export const SubmitButtonContent = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const OrContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const OrLine = styled(View)`
  flex: 1;
  height: 1px;
  background-color: #c8c5c0;
`;

export const OrText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #faf7f3;
  margin-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const SocialButtonsRow = styled(View)`
  flex-direction: row;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const AppleButton = styled(Pressable)`
  width: 50px;
  height: 50px;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: #faf7f3;
  border-width: 1px;
  border-color: #c8c5c0;
  align-items: center;
  justify-content: center;
`;

export const FooterText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 12px;
  color: #faf7f3;
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const FooterLink = styled(Text)`
  color: #faf7f3;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
`;

export const TermsText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 11px;
  color: #c8c5c0;
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  line-height: 16px;
`;
