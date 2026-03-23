import React, { useEffect, useRef, useMemo } from "react";
import { Animated, Easing, Platform } from "react-native";
import { Picker } from "react-native-wheel-pick";
import { useTheme } from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles/QuizComponents";

interface IQuizAgePickerProps {
  value: string;
  onSelect: (value: string) => void;
  onAutoNavigate?: () => void;
}

export const QuizAgePicker: React.FC<IQuizAgePickerProps> = ({
  value,
  onSelect,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(10)).current;

  const agesArray = useMemo(
    () => Array.from({ length: 101 }, (_, i) => i.toString()),
    []
  );

  const selectedAge = value || "0";
  const pickerKey = `age-${selectedAge}`;

  const handleValueChange = (selectedValue: string) => {
    onSelect(selectedValue);
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 550,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 550,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateYAnim]);

  return (
    <S.AgePickerContainer>
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: translateYAnim }],
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Picker
          key={pickerKey}
          style={{
            backgroundColor: "transparent",
            width: 200,
            height: 240,
          }}
          selectedValue={selectedAge}
          pickerData={agesArray}
          onValueChange={handleValueChange}
          textColor={theme.colors.text?.primary ?? theme.colors.textPrimary}
          textSize={Platform.OS === "android" ? 50 : undefined}
          selectBackgroundColor={
            theme.colors.input?.background ?? theme.colors.white
          }
          isShowSelectBackground={true}
          isShowSelectLine={false}
          itemStyle={
            Platform.OS === "ios"
              ? {
                  fontSize: 32,
                  fontWeight: "700",
                }
              : undefined
          }
        />
      </Animated.View>
    </S.AgePickerContainer>
  );
};
