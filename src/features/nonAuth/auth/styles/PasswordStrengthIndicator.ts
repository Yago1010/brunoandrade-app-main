import { Info } from "phosphor-react-native";
import { View, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Container = styled(View)`
  background-color: #202020;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const Title = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #ffffff;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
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
    theme.spacing.sm};
`;

export const WarningRow = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const WarningIcon = styled(Info)``;

export const WarningText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #ffffff;
  margin-left: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
  flex: 1;
`;
