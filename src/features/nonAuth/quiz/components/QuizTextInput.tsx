import React, { useRef } from "react";
import { TextInput } from "react-native";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles";
import type { IQuizTextInputProps } from "../types/components";
import { CharacterCounter } from "./CharacterCounter";
import { MIN_TRANSCRIPTION_CHARACTERS, MAX_TRANSCRIPTION_CHARACTERS } from "../types/voice";

export const QuizTextInput: React.FC<IQuizTextInputProps> = ({
  value,
  onChangeText,
  characterCount,
  isValid,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const { t } = useI18n();
  const textInputRef = useRef<TextInput>(null);

  return (
    <S.QuizAudioContainer>
      <S.QuizToggleTextInput
        ref={textInputRef}
        value={value}
        onChangeText={onChangeText}
        placeholder={t("quiz.textInput.placeholder")}
        multiline={true}
        numberOfLines={4}
        textAlignVertical="top"
        maxLength={MAX_TRANSCRIPTION_CHARACTERS}
        placeholderTextColor={theme.colors.palette.neutral.gray[600]}
        isValid={isValid}
      />
      <CharacterCounter
        currentCount={characterCount}
        minimumCount={MIN_TRANSCRIPTION_CHARACTERS}
      />
    </S.QuizAudioContainer>
  );
};
