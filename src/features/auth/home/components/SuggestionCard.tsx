import React, { useState, useRef, useEffect } from "react";
import { Animated } from "react-native";
import { useTheme } from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles/SuggestionCard";
import type { ISuggestionCardProps } from "../types/chat";

export const SuggestionCard: React.FC<ISuggestionCardProps> = ({
  suggestion,
  onPress,
  index,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const [isPressed, setIsPressed] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 300,
      delay: index * 100,
      useNativeDriver: true,
    }).start();
  }, [opacityAnim, index]);

  const handlePressIn = () => {
    setIsPressed(true);
    Animated.timing(scaleAnim, {
      toValue: 0.95,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    setIsPressed(false);
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    onPress();
  };

  return (
    <Animated.View
      style={{
        opacity: opacityAnim,
        transform: [{ scale: scaleAnim }],
      }}
    >
      <S.SuggestionCardContainer
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        android_disableSound={true}
        delayLongPress={3000}
        unstable_pressDelay={0}
        style={{
          opacity: isPressed ? 0.8 : 1,
        }}
      >
        <S.SuggestionCardText>{suggestion.text}</S.SuggestionCardText>
      </S.SuggestionCardContainer>
    </Animated.View>
  );
};
