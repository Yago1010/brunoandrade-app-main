import { Animated, View } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

const shimmer = `
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.2) 20%,
    rgba(255, 255, 255, 0.5) 60%,
    rgba(255, 255, 255, 0)
  );
`;

export const SkeletonContainer = styled(View)`
  flex: 1;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm}px;
`;

export const SkeletonItem = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md}px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs}px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md}px;
`;

export const SkeletonContent = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const SkeletonInfo = styled(View)`
  flex: 1;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md}px;
`;

export const SkeletonTitle = styled(Animated.View)`
  width: 60%;
  height: 18px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.secondaryLight};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.sm}px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs}px;
`;

export const SkeletonPreview = styled(Animated.View)`
  width: 80%;
  height: 14px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.secondaryLight};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.sm}px;
`;

export const SkeletonMeta = styled(View)`
  align-items: flex-end;
`;

export const SkeletonTime = styled(Animated.View)`
  width: 40px;
  height: 14px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.secondaryLight};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.sm}px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs}px;
`;

export const SkeletonBadge = styled(Animated.View)`
  width: 24px;
  height: 24px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.secondaryLight};
  border-radius: 12px;
`;
