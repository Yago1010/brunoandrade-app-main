import React from "react";
import { ScrollView } from "react-native";

import { useI18n } from "../../../../shared/i18n/hooks/useI18n";
import { useQuizMultiSelect } from "../hooks";
import * as S from "../styles";
import type { IQuizMultiSelectProps } from "../types";

import { CheckboxOption } from "./CheckboxOption";

export const QuizMultiSelect: React.FC<IQuizMultiSelectProps> = ({
  options,
  selectedValues,
  onSelect,
  stepId,
}) => {
  const { t } = useI18n();
  const { toggleOption } = useQuizMultiSelect({
    selectedValues,
    onSelect,
  });

  const safeSelectedValues = selectedValues || [];
  const shouldUseScroll = options.length > 4;

  const renderOptions = () => (
    <>
      {options.map((key: string, index: number) => {
        return (
          <CheckboxOption
            key={key}
            title={t(`quiz.options.${stepId}.${key}`)}
            isSelected={safeSelectedValues.includes(key)}
            onPress={() => toggleOption(key)}
            index={index}
          />
        );
      })}
    </>
  );

  return (
    <S.QuizMultiSelectContainer>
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
    </S.QuizMultiSelectContainer>
  );
};
