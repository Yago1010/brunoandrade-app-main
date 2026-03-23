import React, { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";

import { colors } from "../../../../shared/ui/styles/designSystem";
import * as S from "../styles";
import type { IQuizTextAreaProps } from "../types";
import {
  MIN_TRANSCRIPTION_CHARACTERS,
  MAX_TRANSCRIPTION_CHARACTERS,
} from "../types/voice";

import { CharacterCounter } from "./CharacterCounter";

export const QuizTextArea: React.FC<IQuizTextAreaProps> = ({
  value,
  placeholder,
  onChangeText,
  isValid,
}) => {
  const characterCount = value?.length || 0;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateYAnim]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: translateYAnim }],
      }}
    >
      <S.QuizStyledTextArea
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        isValid={isValid}
        multiline
        numberOfLines={4}
        autoCorrect={false}
        autoCapitalize="sentences"
        placeholderTextColor={colors.palette.neutral.gray[600]}
        maxLength={MAX_TRANSCRIPTION_CHARACTERS}
      />
      <CharacterCounter
        currentCount={characterCount}
        minimumCount={MIN_TRANSCRIPTION_CHARACTERS}
      />
    </Animated.View>
  );
};
