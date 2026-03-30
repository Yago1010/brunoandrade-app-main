import React from "react";
import { Alert } from "react-native";

import { ASSETS } from "../../../../app/constants/assets";
import { useOAuthAuth } from "../../auth/hooks/useOAuthAuth";
import { SuitIcon, AppleIcon, GoogleIcon } from "../components";
import { useWelcome } from "../hooks/useWelcome";
import * as S from "../styles/WelcomeScreen";
import type { IWelcomeScreenProps } from "../types";

export const WelcomeScreen: React.FC<IWelcomeScreenProps> = ({
  onNavigateToOnboarding,
  onNavigateToAuth,
}) => {
  const { t, handleNavigateToOnboarding } = useWelcome();
  const { authenticateWithOAuth, isLoading: isOAuthLoading } = useOAuthAuth();

  const handleApplePress = async () => {
    try {
      await authenticateWithOAuth(
        "apple",
        () => {
          // Silently fail
        },
        () => {
          onNavigateToOnboarding();
        }
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : t("common.errors.authError");
      Alert.alert(t("common.messages.error"), message);
    }
  };

  // Agora o botão Google pula a autenticação
  const handleGooglePress = async () => {
    onNavigateToOnboarding();
  };

  const isLoading = isOAuthLoading;

  const userCount = "+10.000";

  return (
    <S.ScreenContainer>
      <S.BackgroundContainer>
        <S.BackgroundOverlay />
        <S.BackgroundImage
          source={ASSETS.welcome.background}
          resizeMode="cover"
        />
        <S.Container>
          <S.TopText>{t("welcome.protocoloBruceWayne")}</S.TopText>

          <S.CenterContent>
            <S.WelcomeSubtitle>{t("welcome.sejaBemVindoAo")}</S.WelcomeSubtitle>
            <S.WelcomeTitle>{t("welcome.protocoloBruceWayne")}</S.WelcomeTitle>
          </S.CenterContent>

          <S.ButtonsContainer>
            <S.SuitIconContainer>
              <SuitIcon width={50} height={50} />
            </S.SuitIconContainer>

            <S.ChallengeText numberOfLines={1}>
              {t("welcome.cliqueNoBotao")}
            </S.ChallengeText>

            <S.ButtonsWrapper>
              <S.AuthButton onPress={handleApplePress} disabled={isLoading}>
                <S.ButtonIcon>
                  <AppleIcon width={26} height={26} />
                </S.ButtonIcon>
                <S.ButtonText>
                  {t("welcome.buttons.continueWithApple")}
                </S.ButtonText>
              </S.AuthButton>

              <S.AuthButton onPress={handleGooglePress} disabled={isLoading}>
                <S.ButtonIcon>
                  <GoogleIcon width={26} height={26} />
                </S.ButtonIcon>
                <S.ButtonText>
                  {t("welcome.buttons.continueWithGoogle")}
                </S.ButtonText>
              </S.AuthButton>
            </S.ButtonsWrapper>

            <S.UsersText>
              {userCount} {t("welcome.usuarios")}
            </S.UsersText>
          </S.ButtonsContainer>
        </S.Container>
      </S.BackgroundContainer>
    </S.ScreenContainer>
  );
};