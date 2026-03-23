import { Microphone, ChatTeardrop } from "phosphor-react-native";
import React, { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles";
import { VoiceInputMode } from "../types/voice";

import { QuizTextInput } from "./QuizTextInput";

interface IQuizAudioProps {
  isRecording: boolean;
  recordingTime: number;
  onToggleRecording: () => void;
  formatTime: (ms: number) => string;
  inputMode: VoiceInputMode;
  currentValue: string;
  characterCount: number;
  onToggleMode: () => void;
  onTextChange: (text: string) => void;
  title: string;
  subtitle?: string;
}

export const QuizAudio: React.FC<IQuizAudioProps> = ({
  isRecording,
  recordingTime,
  onToggleRecording,
  formatTime,
  inputMode,
  currentValue,
  characterCount,
  onToggleMode,
  onTextChange,
  title,
  subtitle,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const { t } = useI18n();

  const audioButtonFade = useRef(new Animated.Value(0)).current;
  const audioButtonTranslateY = useRef(new Animated.Value(12)).current;
  const textButtonFade = useRef(new Animated.Value(0)).current;
  const textButtonTranslateY = useRef(new Animated.Value(12)).current;
  const recordButtonFade = useRef(new Animated.Value(0)).current;
  const recordButtonTranslateY = useRef(new Animated.Value(10)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(audioButtonFade, {
        toValue: 1,
        duration: 600,
        delay: 0,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(audioButtonTranslateY, {
        toValue: 0,
        duration: 600,
        delay: 0,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(textButtonFade, {
        toValue: 1,
        duration: 600,
        delay: 80,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(textButtonTranslateY, {
        toValue: 0,
        duration: 600,
        delay: 80,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(recordButtonFade, {
        toValue: 1,
        duration: 600,
        delay: 160,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(recordButtonTranslateY, {
        toValue: 0,
        duration: 600,
        delay: 160,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
    ]).start();
  }, [
    audioButtonFade,
    audioButtonTranslateY,
    textButtonFade,
    textButtonTranslateY,
    recordButtonFade,
    recordButtonTranslateY,
  ]);

  const handleAudioChoice = () => {
    if (inputMode !== VoiceInputMode.AUDIO) {
      onToggleMode();
    }
  };

  const handleTextChoice = () => {
    if (inputMode !== VoiceInputMode.TEXT) {
      onToggleMode();
    }
    if (isRecording) {
      onToggleRecording();
    }
  };

  const renderButtons = () => (
    <S.QuizAudioChoiceContainer>
      <Animated.View
        style={{
          opacity: audioButtonFade,
          transform: [{ translateY: audioButtonTranslateY }],
        }}
      >
        <S.QuizAudioChoiceButton
          onPress={handleAudioChoice}
          $color={theme.colors.primaryLight}
          $isActive={inputMode === VoiceInputMode.AUDIO}
        >
          <Microphone size={32} color={theme.colors.black} />
        </S.QuizAudioChoiceButton>
      </Animated.View>

      <Animated.View
        style={{
          opacity: textButtonFade,
          transform: [{ translateY: textButtonTranslateY }],
        }}
      >
        <S.QuizAudioChoiceButton
          onPress={handleTextChoice}
          $color={theme.colors.primaryLight}
          $isActive={inputMode === VoiceInputMode.TEXT}
        >
          <ChatTeardrop size={32} color={theme.colors.black} />
        </S.QuizAudioChoiceButton>
      </Animated.View>
    </S.QuizAudioChoiceContainer>
  );

  const renderAudioRecording = () => {
    const getButtonText = () => {
      if (isRecording) {
        return t("quiz.audio.stopRecording");
      }
      if (currentValue) {
        return t("quiz.audio.recordAgain");
      }
      return t("quiz.audio.startRecording");
    };

    return (
      <Animated.View
        style={{
          opacity: recordButtonFade,
          transform: [{ translateY: recordButtonTranslateY }],
        }}
      >
        {(isRecording || currentValue) && (
          <S.QuizAudioTimerContainer>
            <S.QuizAudioTimerText>
              {formatTime(recordingTime)}
            </S.QuizAudioTimerText>
          </S.QuizAudioTimerContainer>
        )}

        <S.QuizAudioTextButton onPress={onToggleRecording}>
          <S.QuizAudioTextButtonText>
            {getButtonText()}
          </S.QuizAudioTextButtonText>
        </S.QuizAudioTextButton>
      </Animated.View>
    );
  };

  const renderTextMode = () => (
    <>
      <QuizTextInput
        value={currentValue}
        onChangeText={onTextChange}
        characterCount={characterCount}
        isValid={characterCount >= 25}
      />
    </>
  );

  return (
    <S.QuizAudioContainer>
      {renderButtons()}

      <S.QuizAudioTitle>{title}</S.QuizAudioTitle>
      {subtitle && <S.QuizAudioSubtitle>{subtitle}</S.QuizAudioSubtitle>}

      {inputMode === VoiceInputMode.AUDIO
        ? renderAudioRecording()
        : renderTextMode()}
    </S.QuizAudioContainer>
  );
};
