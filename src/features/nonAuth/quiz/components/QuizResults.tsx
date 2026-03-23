import React from "react";
import { View } from "react-native";

import * as S from "../styles/QuizComponents";

interface IQuizResultsProps {
  title: string;
  benefits: string[];
  finalText: string;
}

export const QuizResults: React.FC<IQuizResultsProps> = ({
  title,
  benefits,
  finalText,
}) => {
  return (
    <S.ResultsContainer>
      <S.ResultsTitle>{title}</S.ResultsTitle>
      
      <S.BenefitsList>
        {benefits.map((benefit, index) => (
          <S.BenefitItem key={index}>
            <S.CheckIcon>✓</S.CheckIcon>
            <S.BenefitText>{benefit}</S.BenefitText>
          </S.BenefitItem>
        ))}
      </S.BenefitsList>
      
      <S.FistBumpContainer>
        <S.FistEmoji>👊</S.FistEmoji>
        <S.FistBumpText>{finalText}</S.FistBumpText>
        <S.TapToContinue>Tap to continue</S.TapToContinue>
      </S.FistBumpContainer>
    </S.ResultsContainer>
  );
};

















