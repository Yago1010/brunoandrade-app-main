import React from "react";

import * as S from "../styles/screen";
import type { IScreenProps } from "../types/components";

export const Screen: React.FC<IScreenProps> = ({
  children,
  scrollable = false,
}) => {
  return (
    <S.StyledSafeAreaView>
      {scrollable ? (
        <S.StyledScrollView>{children}</S.StyledScrollView>
      ) : (
        <S.StyledContainer>{children}</S.StyledContainer>
      )}
    </S.StyledSafeAreaView>
  );
};
