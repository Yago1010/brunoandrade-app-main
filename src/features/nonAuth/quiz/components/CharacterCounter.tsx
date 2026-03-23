import React from "react";
import { Text } from "react-native";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles";

interface ICharacterCounterProps {
  currentCount: number;
  minimumCount: number;
}

export const CharacterCounter: React.FC<ICharacterCounterProps> = ({
  currentCount,
  minimumCount,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const { t } = useI18n();
  
  const isMinimumMet = currentCount >= minimumCount;
  const displayCount = `${currentCount}/${minimumCount}`;
  
  return (
    <S.CharacterCounterContainer>
      <S.CharacterCounterText
        $isMinimumMet={isMinimumMet}
      >
        {displayCount} {t("quiz.characterCounter.minimumCharacters")}
      </S.CharacterCounterText>
    </S.CharacterCounterContainer>
  );
};
