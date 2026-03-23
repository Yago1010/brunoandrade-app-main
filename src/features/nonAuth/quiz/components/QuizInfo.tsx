import React from "react";

import * as S from "../styles/QuizComponents";

interface IQuizInfoProps {
  title: string;
  subtitle?: string;
  icon?: string;
}

const getIcon = (iconName?: string) => {
  switch (iconName) {
    case "wave":
      return "👋";
    case "chart":
      return "📉";
    case "trophy":
      return "🏆";
    case "link":
      return "🔗";
    case "lock":
      return "🔐";
    case "faceId":
      return "🆔";
    case "fist":
      return "👊";
    default:
      return "ℹ️";
  }
};

export const QuizInfo: React.FC<IQuizInfoProps> = ({
  title,
  subtitle,
  icon,
}) => {
  return (
    <S.InfoContainer>
      {icon && <S.InfoIcon>{getIcon(icon)}</S.InfoIcon>}
      <S.InfoTitle>{title}</S.InfoTitle>
      {subtitle && <S.InfoSubtitle>{subtitle}</S.InfoSubtitle>}
    </S.InfoContainer>
  );
};

