import React from "react";
import Svg, { Path } from "react-native-svg";

import { LanguageDropdown } from "../languageSelection";

import * as S from "./styles";
import type { INonAuthHeaderProps } from "./types/nonAuthHeader";

export const NonAuthHeader: React.FC<INonAuthHeaderProps> = ({
  onBack,
  showProgress = false,
  currentStep = 0,
  totalSteps = 1,
  disabled = false,
}) => {
  const progress = showProgress ? ((currentStep + 1) / totalSteps) * 100 : 0;

  return (
    <>
      <S.HeaderContainer>
        {onBack && (
          <S.BackButton onPress={onBack} disabled={disabled}>
            <Svg width="22" height="22" viewBox="0 0 18 18" fill="none">
              <Path
                d="M0.287705 8.30069L6.78814 1.80011C6.9737 1.61455 7.22101 1.5127 7.48472 1.5127C7.74872 1.5127 7.99589 1.61469 8.18145 1.80011L8.77164 2.39044C8.95705 2.57571 9.0592 2.82317 9.0592 3.08702C9.0592 3.35073 8.95705 3.60653 8.77164 3.7918L4.97938 7.5924H17.0276C17.5708 7.5924 18 8.01767 18 8.56103V9.39561C18 9.93897 17.5708 10.4071 17.0276 10.4071H4.93635L8.77149 14.2289C8.9569 14.4145 9.05905 14.6552 9.05905 14.9191C9.05905 15.1826 8.9569 15.4269 8.77149 15.6123L8.1813 16.2007C7.99574 16.3863 7.74857 16.4874 7.48457 16.4874C7.22087 16.4874 6.97355 16.385 6.78799 16.1994L0.287559 9.69897C0.101561 9.51283 -0.000730663 9.26434 1.0381e-06 9.0002C-0.000584323 8.73517 0.101561 8.48654 0.287705 8.30069Z"
                fill="white"
              />
            </Svg>
          </S.BackButton>
        )}

        {showProgress && (
          <S.ProgressContainer>
            <S.ProgressBar width={progress} />
          </S.ProgressContainer>
        )}

        <LanguageDropdown />
      </S.HeaderContainer>
    </>
  );
};
