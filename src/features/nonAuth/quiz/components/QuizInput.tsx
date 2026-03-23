import React, { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";

import { colors } from "../../../../shared/ui/styles/designSystem";
import * as S from "../styles";
import type { IQuizInputProps } from "../types";

export const QuizInput: React.FC<IQuizInputProps> = ({
  value,
  placeholder,
  onChangeText,
  isValid,
}) => {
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
      <S.QuizStyledInput
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        isValid={isValid}
        autoCorrect={false}
        autoCapitalize="words"
        placeholderTextColor={colors.palette.neutral.gray[600]}
      />
    </Animated.View>
  );
};
