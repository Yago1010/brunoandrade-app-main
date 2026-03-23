import { Animated, View } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const AnimatedScreenContainer = styled(Animated.View)`
  flex: 1;
  width: 100%;
`;

export const AnimatedStepContainer = styled(Animated.View)`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const AnimatedInputContainer = styled(Animated.View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const AnimatedRadioOptionCard = styled(Animated.View)<{
  isSelected: boolean;
}>`
  flex-direction: row;
  align-items: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: ${({
    theme,
    isSelected,
  }: {
    theme: DesignSystemTokens;
    isSelected: boolean;
  }) =>
    isSelected
      ? theme.colors.input.selected
      : theme.colors.input.alternativeBg};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const AnimatedCheckboxOptionCard = styled(Animated.View)<{
  isSelected: boolean;
}>`
  flex-direction: row;
  align-items: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: ${({
    theme,
    isSelected,
  }: {
    theme: DesignSystemTokens;
    isSelected: boolean;
  }) =>
    isSelected
      ? theme.colors.input.selected
      : theme.colors.input.alternativeBg};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const AnimatedQuizInput = styled(Animated.View)`
  width: 100%;
`;

export const AnimatedQuizTextArea = styled(Animated.View)`
  width: 100%;
`;

export const AnimatedQuizDatePicker = styled(Animated.View)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-left: -10px;
`;

export const AnimatedQuizAudio = styled(Animated.View)`
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const AnimatedQuizSingleSelectContainer = styled(Animated.View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const AnimatedQuizMultiSelectContainer = styled(Animated.View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const AnimatedElementWrapper = styled(Animated.View)`
  width: 100%;
`;

export const AnimatedOptionWrapper = styled(Animated.View)`
  width: 100%;
`;

export const AnimatedCascadeContainer = styled(View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;
