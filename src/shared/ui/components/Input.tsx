import React from "react";
import { TextInput, TextInputProps, View, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../types/designTokens";

interface IInputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: TextInputProps["keyboardType"];
  maxLength?: number;
  autoCapitalize?: TextInputProps["autoCapitalize"];
}

const InputContainer = styled(View)`
  width: 100%;
`;

const StyledInput = styled(TextInput)<{ hasError: boolean }>`
  border: 1px solid
    ${({
      theme,
      hasError,
    }: {
      theme: DesignSystemTokens;
      hasError: boolean;
    }) => (hasError ? theme.colors.error : theme.colors.input.border)};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input.background};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  min-height: 48px;
`;

const ErrorText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.error};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const Input: React.FC<IInputProps> = ({
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = "default",
  maxLength,
  autoCapitalize = "none",
  ...props
}) => {
  return (
    <InputContainer>
      <StyledInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999999"
        hasError={!!error}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        maxLength={maxLength}
        autoCapitalize={autoCapitalize}
        {...props}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </InputContainer>
  );
};
