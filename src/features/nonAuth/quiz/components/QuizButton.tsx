import * as Haptics from "expo-haptics";
import React from "react";

import * as S from "../styles";
import type { IQuizButtonProps } from "../types";

export const QuizButton: React.FC<IQuizButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  showIcon = false,
}) => {
  const isDisabled = disabled || loading;

  const handlePress = () => {
    if (!isDisabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress();
    }
  };

  if (showIcon) {
    return (
      <S.NextButton
        disabled={isDisabled}
        onPress={handlePress}
        android_disableSound={true}
        delayLongPress={3000}
        unstable_pressDelay={0}
      >
        <S.NextButtonText disabled={isDisabled}>
          {loading ? "..." : title}
        </S.NextButtonText>
      </S.NextButton>
    );
  }

  return (
    <S.QuizMainButton
      disabled={isDisabled}
      onPress={handlePress}
      android_disableSound={true}
      delayLongPress={3000}
      unstable_pressDelay={0}
    >
      <S.QuizMainButtonText disabled={isDisabled}>
        {loading ? "..." : title}
      </S.QuizMainButtonText>
    </S.QuizMainButton>
  );
};
