import { View, Text, ScrollView, TextInput, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const ScrollContainer = styled(ScrollView)`
  flex: 1;
`;

export const ContentContainer = styled(View)`
  flex: 1;
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const FormContainer = styled(View)`
  background-color: transparent;
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const ButtonContainer = styled(View)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const SectionTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: #c8c5c0;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const FormField = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const Label = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #faf7f3;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const WhiteInput = styled(TextInput)<{ hasError?: boolean }>`
  border: 1px solid
    ${({
      theme,
      hasError,
    }: {
      theme: DesignSystemTokens;
      hasError?: boolean;
    }) => (hasError ? theme.colors.error : "#E0E0E0")};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: #faf7f3;
  color: #0f0f0f;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  min-height: 48px;
`;

export const InputContainer = styled(View)`
  width: 100%;
`;

export const ErrorText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const SaveButton = styled(Pressable)<{ disabled?: boolean }>`
  background-color: ${({
    theme,
    disabled,
  }: {
    theme: DesignSystemTokens;
    disabled?: boolean;
  }) =>
    disabled ? theme.colors.primaryDisabled : theme.colors.input.nextButton};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  align-items: center;
  justify-content: center;
  min-height: 48px;
`;

export const SaveButtonText = styled(Text)<{ disabled?: boolean }>`
  color: ${({
    theme,
    disabled,
  }: {
    theme: DesignSystemTokens;
    disabled?: boolean;
  }) => (disabled ? theme.colors.textSecondary : theme.colors.black)};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
`;

export const GenderContainer = styled(View)`
  flex-direction: row;
  gap: 0px;
  border: 2px solid #ffffff;
  border-radius: 12px;
  overflow: hidden;
`;

export const GenderButton = styled(Pressable)<{
  isSelected: boolean;
  isFirst?: boolean;
}>`
  flex: 1;
  padding-vertical: 16px;
  align-items: center;
  justify-content: center;
  background-color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#FFFFFF" : "#000000"};
  border-right-width: ${({ isFirst }: { isFirst?: boolean }) =>
    isFirst ? "1px" : "0px"};
  border-right-color: #ffffff;
  border-radius: 10px;
`;

export const GenderButtonText = styled(Text)<{ isSelected: boolean }>`
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#000000" : "#FFFFFF"};
`;
