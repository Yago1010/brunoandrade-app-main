import React, { useEffect, useRef } from "react";
import { ScrollView } from "react-native";

import { useI18n } from "../../../../shared/i18n/hooks/useI18n";
import * as S from "../styles";
import type { IQuizSingleSelectProps } from "../types";

import { RadioOption } from "./RadioOption";

export const QuizSingleSelect: React.FC<IQuizSingleSelectProps> = ({
  options,
  selectedValue,
  onSelect,
  onAutoNavigate,
  onContinue,
  stepId,
  genderForInterpolation,
}) => {
  const { t, currentLanguage } = useI18n();
  const hasNavigatedRef = useRef(false);
  const previousSelectedValueRef = useRef<string | undefined>(undefined);
  const isInitialMountRef = useRef(true);
  const hasUserInteractedRef = useRef(false);

  const shouldUseScroll = options.length > 4;

  useEffect(() => {
    isInitialMountRef.current = true;
    hasNavigatedRef.current = false;
    hasUserInteractedRef.current = false;
    previousSelectedValueRef.current = selectedValue;

    const timer = setTimeout(() => {
      isInitialMountRef.current = false;
    }, 100);

    return () => clearTimeout(timer);
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepId]);

  useEffect(() => {
    if (
      selectedValue &&
      selectedValue !== previousSelectedValueRef.current &&
      options.includes(selectedValue) &&
      !hasNavigatedRef.current &&
      !hasUserInteractedRef.current
    ) {
      if (previousSelectedValueRef.current === undefined && onAutoNavigate) {
        hasNavigatedRef.current = true;
        onAutoNavigate(selectedValue);
      }
    }
    previousSelectedValueRef.current = selectedValue;
  }, [selectedValue, options, onAutoNavigate]);

  const handleSelect = (key: string) => {
    hasUserInteractedRef.current = true;
    onSelect(key);

    const isValid = !!key && options.includes(key);
    if (isValid) {
      hasNavigatedRef.current = true;

      if (onContinue) {
        onContinue(key);
      } else if (onAutoNavigate) {
        onAutoNavigate(key);
      }
    }
  };

  const getOptionTitle = (key: string) => {
    const translationKey = `quiz.options.${stepId}.${key}`;
    let title = t(translationKey);

    if (key === "becomeImpressive" && genderForInterpolation) {
      const genderLabel = t(`quiz.options.gender.${genderForInterpolation}`);
      let convertedGender = genderLabel;

      if (currentLanguage === "pt") {
        if (genderLabel === "Masculino") convertedGender = "um homem";
        else if (genderLabel === "Feminino") convertedGender = "uma mulher";
        else if (genderLabel === "Outro") convertedGender = "um outro";
      } else if (currentLanguage === "en") {
        if (genderLabel === "Male") convertedGender = "a man";
        else if (genderLabel === "Female") convertedGender = "a woman";
        else if (genderLabel === "Other") convertedGender = "a person";
      } else if (currentLanguage === "es") {
        if (genderLabel === "Masculino") convertedGender = "un hombre";
        else if (genderLabel === "Femenino") convertedGender = "una mujer";
        else if (genderLabel === "Otro") convertedGender = "un otro";
      }

      if (title.includes("um {{gender}}")) {
        title = title.replace("um {{gender}}", convertedGender);
      } else {
        title = title.replace("{{gender}}", convertedGender);
      }
    }

    return title;
  };

  const renderOptions = () => (
    <>
      {options.map((key, index) => {
        const isSelected = selectedValue === key;

        return (
          <RadioOption
            key={key}
            title={getOptionTitle(key)}
            isSelected={isSelected}
            onPress={() => handleSelect(key)}
            index={index}
          />
        );
      })}
    </>
  );

  return (
    <>
      <S.QuizSingleSelectContainer>
        {shouldUseScroll ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              paddingTop: 16,
              paddingBottom: 16,
              gap: 8,
            }}
          >
            {renderOptions()}
          </ScrollView>
        ) : (
          renderOptions()
        )}
      </S.QuizSingleSelectContainer>
    </>
  );
};
