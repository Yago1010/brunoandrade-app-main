import { View, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../ui/types/designTokens";

export const SplashContainer = styled(View)`
  flex: 1;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  align-items: center;
  justify-content: center;
`;

export const SplashErrorContainer = styled(View)`
  flex: 1;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

export const SplashTitle = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes["3xl"]};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  margin-bottom: 32px;
`;

export const SplashErrorTitle = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes["2xl"]};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  margin-bottom: 8px;
`;

export const SplashErrorMessage = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  text-align: center;
  margin-bottom: 24px;
`;

export const SplashInfoContainer = styled(View)`
  align-items: center;
  gap: 16px;
`;

export const SplashLoadingText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
`;

export const SplashProgressText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
`;

export const SplashRetryText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.primary};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
`;

export const PreloadedImageFallbackContainer = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primaryLight};
  align-items: center;
  justify-content: center;
`;

export const PreloadedImageFallbackText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
`;
