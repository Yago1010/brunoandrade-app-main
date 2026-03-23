import { Play } from "phosphor-react-native";
import React from "react";

import * as S from "../styles/profileHeader";

interface IEditProfileHeaderProps {
  onBack: () => void;
  title: string;
}

export const EditProfileHeader: React.FC<IEditProfileHeaderProps> = ({
  onBack,
  title,
}) => {
  return (
    <S.HeaderContainer>
      <S.TopRow>
        <S.BackButton onPress={onBack}>
          <Play
            size={14}
            color="#000"
            weight="fill"
            style={{ transform: [{ rotate: "180deg" }] }}
          />
        </S.BackButton>

        <S.Title>{title}</S.Title>

        {/* Botão de 3 pontinhos removido */}
      </S.TopRow>
    </S.HeaderContainer>
  );
};
