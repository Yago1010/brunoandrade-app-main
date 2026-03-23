import * as Haptics from "expo-haptics";
import React, { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";

import * as S from "../styles";
import type { ICheckboxOptionProps } from "../types";

export const CheckboxOption: React.FC<ICheckboxOptionProps> = ({
  title,
  isSelected,
  onPress,
  index = 0,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(12)).current;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay: index * 80,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 600,
        delay: index * 80,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, fadeAnim, translateYAnim]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: translateYAnim }],
      }}
    >
      <S.CheckboxOptionCard
        isSelected={isSelected}
        onPress={handlePress}
        android_disableSound={true}
        delayLongPress={3000}
        unstable_pressDelay={0}
      >
        <S.CheckboxOptionText isSelected={isSelected}>
          {title}
        </S.CheckboxOptionText>
      </S.CheckboxOptionCard>
    </Animated.View>
  );
};
