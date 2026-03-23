import { Text, View } from "react-native";
import styled from "styled-components/native";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Container = styled(View)<{ hasError: boolean }>`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  background-color: #202020;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  border-width: 1px;
  border-color: ${({
    hasError,
  }: {
    hasError: boolean;
  }) => (hasError ? "#F44336" : "#4CAF50")};
`;

export const Title = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #FFFFFF;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const RequirementRow = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const RequirementText = styled(Text)<{ met: boolean }>`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ met }: { met: boolean }) => (met ? "#4CAF50" : "#FFFFFF")};
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  flex: 1;
`;

export const WarningRow = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  border-top-width: 1px;
  border-top-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.tertiary};
`;

export const WarningText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #FFFFFF;
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  flex: 1;
`;
