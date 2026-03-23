import React from "react";

import { useI18n } from "../../../../shared/i18n";
import * as S from "../styles";
import type { IQuizInputToggleProps } from "../types/components";
import { VoiceInputMode } from "../types/voice";

export const QuizInputToggle: React.FC<IQuizInputToggleProps> = ({
  currentMode,
  onToggle,
}) => {
  const { t } = useI18n();

  const getText = () => {
    if (currentMode === VoiceInputMode.AUDIO) {
      return t("quiz.inputToggle.typeText");
    }
    return t("quiz.inputToggle.recordAudio");
  };

  return (
    <S.QuizInputToggleButton onPress={onToggle}>
      <S.QuizInputToggleText>{getText()}</S.QuizInputToggleText>
    </S.QuizInputToggleButton>
  );
};
