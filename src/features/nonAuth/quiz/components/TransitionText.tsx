import React from "react";

import { useI18n } from "../../../../shared/i18n";
import * as S from "../styles/TransitionText";

interface ITransitionTextProps {
  userName: string;
  transitionId?: string;
}

export const TransitionText: React.FC<ITransitionTextProps> = ({
  userName,
  transitionId = "transition1",
}) => {
  const { t } = useI18n();

  const transitionText = t(`quiz.transitions.${transitionId}`, { name: userName });

  return (
    <S.Container>
      <S.StyledText>{transitionText}</S.StyledText>
    </S.Container>
  );
};
