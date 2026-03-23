import React, { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";
import { Picker } from "react-native-wheel-pick";
import { useTheme } from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import { useQuizDatePicker } from "../hooks";
import * as S from "../styles";
import type { IQuizDatePickerProps } from "../types";

export const QuizDatePicker: React.FC<IQuizDatePickerProps> = ({
  day,
  month,
  year,
  yearsArray,
  onDayChange,
  onMonthChange,
  onYearChange,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(10)).current;

  const {
    daysArray,
    monthsArray,
    dayPickerKey,
    monthPickerKey,
    yearPickerKey,
    handleDayChange,
    handleMonthChange,
    handleYearChange,
  } = useQuizDatePicker({
    day,
    month,
    year,
    yearsArray,
    onDayChange,
    onMonthChange,
    onYearChange,
  });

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
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: translateYAnim }],
      }}
    >
      <S.QuizDatePickerMainContainer>
        <S.QuizDatePickerContainer>
          <Picker
            key={dayPickerKey}
            style={{
              backgroundColor: "transparent",
              width: 130,
              height: 200,
            }}
            selectedValue={day}
            pickerData={daysArray}
            onValueChange={handleDayChange}
            textColor={theme.colors.text?.primary ?? theme.colors.textPrimary}
            selectBackgroundColor={
              theme.colors.input?.background ?? theme.colors.white
            }
            isShowSelectBackground={true}
            isShowSelectLine={false}
          />
        </S.QuizDatePickerContainer>

        <S.QuizDatePickerContainer>
          <Picker
            key={monthPickerKey}
            style={{
              backgroundColor: "transparent",
              width: 130,
              height: 200,
            }}
            selectedValue={month}
            pickerData={monthsArray}
            onValueChange={handleMonthChange}
            textColor={theme.colors.text?.primary ?? theme.colors.textPrimary}
            selectBackgroundColor={
              theme.colors.input?.background ?? theme.colors.white
            }
            isShowSelectBackground={true}
            isShowSelectLine={false}
          />
        </S.QuizDatePickerContainer>

        <S.QuizDatePickerContainer>
          <Picker
            key={yearPickerKey}
            style={{
              backgroundColor: "transparent",
              width: 130,
              height: 200,
            }}
            selectedValue={year}
            pickerData={yearsArray}
            onValueChange={handleYearChange}
            textColor={theme.colors.text?.primary ?? theme.colors.textPrimary}
            selectBackgroundColor={
              theme.colors.input?.background ?? theme.colors.white
            }
            isShowSelectBackground={true}
            isShowSelectLine={false}
          />
        </S.QuizDatePickerContainer>
      </S.QuizDatePickerMainContainer>
    </Animated.View>
  );
};
