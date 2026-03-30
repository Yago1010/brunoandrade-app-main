import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useRef } from "react";
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components";

import { blockedAppsService } from "../../../../services/firebase/blockedAppsService";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { usePaywall } from "../../paywall/hooks/usePaywall";
import { useQuizState } from "../store/quizState";

const SafeAreaContainer = styled(SafeAreaView)`
  flex: 1;
  width: 100%;
  background-color: #000000;
`;

const Container = styled(View)`
  flex: 1;
  width: 100%;
  background-color: #000000;
`;

const BackgroundImage = styled(ImageBackground)`
  flex: 1;
  width: 100%;
  resize-mode: cover;
`;

const ContentContainer = styled(ScrollView)`
  flex: 1;
  width: 100%;
`;

const ContentWrapper = styled(View)`
  width: 100%;
  align-items: center;
  justify-content: flex-start;
  padding-horizontal: 24px;
  padding-top: 10%;
  padding-bottom: 50px;
`;

const BackButtonContainer = styled(View)`
  width: 100%;
  align-items: flex-start;
  margin-bottom: 24px;
`;

const BackButton = styled(TouchableOpacity)`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

const Title = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 28.8px;
  letter-spacing: 0px;
  text-align: center;
  margin-bottom: 16px;
`;

const HighlightText = styled(Text)`
  color: #0084ff;
`;

const Subtitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  line-height: 16px;
  letter-spacing: -0.32px;
  text-align: center;
  margin-bottom: 24px;
`;

const DateBox = styled(View)`
  background-color: #ffffff;
  padding-horizontal: 12px;
  padding-vertical: 18px;
  border-radius: 7px;
  margin-bottom: 32px;
  min-width: 200px;
  align-items: center;
`;

const DateText = styled(Text)`
  color: #000000;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  letter-spacing: 0px;
  text-align: center;
`;

const BenefitsContainer = styled(View)`
  width: 100%;
  margin-bottom: 24px;
  align-items: center;
`;

const BenefitItem = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  width: 100%;
`;

const CheckIcon = styled(Text)`
  color: #ffffff;
  font-size: 18px;
  margin-right: 12px;
`;

const BenefitText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: -0.28px;
  text-align: center;
`;

const TopImage = styled(Image)`
  width: 80%;
  max-height: 400px;
  resize-mode: contain;
  margin-bottom: 64px;
`;

const BottomImage = styled(Image)`
  width: 100%;
  height: 200px;
  resize-mode: contain;
  margin-bottom: 24px;
`;

const ButtonContainer = styled(View)`
  width: 100%;
  margin-top: 32px;
  margin-bottom: 40px;
`;

const ButtonWrapper = styled(TouchableOpacity)`
  width: 100%;
  border-radius: 12px;
  border-width: 1px;
  border-color: #ffffff;
  overflow: hidden;
`;

const ButtonGradient = styled(LinearGradient)`
  width: 100%;
  padding-vertical: 16px;
  align-items: center;
  justify-content: center;
`;

const ButtonText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  text-align: center;
`;

const renderTitleWithHighlight = (text: string, days: number) => {
  const highlight = `${days} dias`;
  const parts: (string | JSX.Element)[] = [];
  const index = text.indexOf(highlight);

  if (index !== -1) {
    parts.push(text.substring(0, index));
    parts.push(<HighlightText key="highlight">{highlight}</HighlightText>);
    parts.push(text.substring(index + highlight.length));
  } else {
    parts.push(text);
  }

  return <Title>{parts}</Title>;
};

interface IQuizPrePaywallProps {
  onNavigateToAuth?: () => void;
  onDismiss?: () => void;
}

export const QuizPrePaywall: React.FC<IQuizPrePaywallProps> = ({
  onNavigateToAuth,
  onDismiss,
}) => {
  const { t } = useI18n();
  const { data, goToPreviousStep } = useQuizState();
  const { user, isAuthenticated, refreshUser } = useAuthState();
  const { showPaywall, isLoadingPaywall } = usePaywall();
  const hasRedirectedRef = useRef(false);
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  const navigation = useNavigation<any>();

  React.useEffect(() => {
    //Silently fail
  }, [isAuthenticated, user]);

  const challengeDuration = parseInt(data.challengeDuration || "21", 10);

  const handlePurchaseSuccess = async () => {
    if (hasRedirectedRef.current) {
      return;
    }

    hasRedirectedRef.current = true;

    let userIdToUpdate: string | null = null;

    if (user?.id) {
      userIdToUpdate = user.id;
    } else {
      try {
        const { appIdService } =
          await import("../../../../services/appIdService");
        const appId = await appIdService.getOrCreateAppId();

        const { leadService } = await import("../../../../services/firebase");
        const leadData = await leadService.getLeadByAppId(appId);

        if (leadData?.email) {
          const userByEmail = await firestoreService.getUserProfileByEmail(
            leadData.email
          );

          if (userByEmail) {
            userIdToUpdate = userByEmail.uid;
          }
        }
      } catch {
        //Silently fail
      }
    }

    if (userIdToUpdate) {
      try {
        await firestoreService.updateUserProfile(userIdToUpdate, {
          quizCompleted: true,
          isPremium: true,
        });

        if (isAuthenticated && user?.id === userIdToUpdate) {
          try {
            const blockedApps =
              await blockedAppsService.getActiveBlockedApps(userIdToUpdate);
            const hasBlockedApps = blockedApps.length > 0;

            if (!hasBlockedApps) {
              navigation.navigate("AppSelection" as never);
              return;
            }

            await refreshUser();
          } catch {
            await refreshUser();
          }
        } else {
          navigation.navigate("Welcome");
        }
      } catch {
        //Silently fail
      }
    } else {
      navigation.navigate("Welcome");
    }
  };

  const handleBack = () => {
    goToPreviousStep();
  };

  const handleDevBypass = async () => {
    if (hasRedirectedRef.current) return;
    hasRedirectedRef.current = true;

    try {
      const { storage } = await import("../../../../app/config/mmkv");
      storage.delete("hasSeenTaskIntro");
    } catch {}

    const { useFirebaseAuthStore } = await import(
      "../../../../stores/useFirebaseAuthState"
    );
    useFirebaseAuthStore.setState({
      isAuthenticated: true,
      isLoading: false,
      user: {
        id: user?.id || "dev-user",
        email: user?.email || "dev@test.com",
        name: user?.name || "Dev User",
        app_id: user?.app_id || "dev-app-id",
        subscription_active: true,
        subscription_trial: false,
        subscription_expires_at: "",
        quizCompleted: true,
        isPremium: true,
      },
    });
  };

  const handleButtonPress = () => {
    if (__DEV__) {
      handleDevBypass();
      return;
    }
    showPaywall(() => {
      handlePurchaseSuccess();
    });
  };
  const endDate = useMemo(() => {
    const today = new Date();
    const end = new Date(today);
    end.setDate(today.getDate() + challengeDuration);

    const months = [
      "jan.",
      "fev.",
      "mar.",
      "abr.",
      "mai.",
      "jun.",
      "jul.",
      "ago.",
      "set.",
      "out.",
      "nov.",
      "dez.",
    ];

    const day = end.getDate();
    const month = months[end.getMonth()];
    const year = end.getFullYear();

    return `${day} de ${month} de ${year}`;
  }, [challengeDuration]);

  const benefits = [
    t("quiz.steps.prePaywall1.benefit1"),
    t("quiz.steps.prePaywall1.benefit2"),
    t("quiz.steps.prePaywall1.benefit3"),
    t("quiz.steps.prePaywall1.benefit4"),
  ];

  return (
    <SafeAreaContainer>
      <Container>
        <BackgroundImage
          source={require("../../../../../assets/pre-paywall/background.png")}
        >
          <ContentContainer
            contentContainerStyle={{
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={false}
            bounces={true}
            alwaysBounceVertical={false}
          >
            <ContentWrapper>
              <BackButtonContainer>
                <BackButton onPress={handleBack}>
                  <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
                </BackButton>
              </BackButtonContainer>

              {renderTitleWithHighlight(
                t("quiz.steps.prePaywall1.title", { days: challengeDuration }),
                challengeDuration
              )}

              <Subtitle>{t("quiz.steps.prePaywall1.subtitle")}</Subtitle>

              <DateBox>
                <DateText>{endDate}</DateText>
              </DateBox>

              <BenefitsContainer>
                {benefits.map((benefit, index) => (
                  <BenefitItem key={index}>
                    <CheckIcon>✓</CheckIcon>
                    <BenefitText>{benefit}</BenefitText>
                  </BenefitItem>
                ))}
              </BenefitsContainer>

              <TopImage
                source={require("../../../../../assets/pre-paywall/one.png")}
              />

              <BottomImage
                source={require("../../../../../assets/pre-paywall/three.png")}
              />

              <ButtonContainer>
                <ButtonWrapper
                  onPress={handleButtonPress}
                  disabled={isLoadingPaywall || hasRedirectedRef.current}
                >
                  <ButtonGradient
                    colors={["#0084FF", "#000000"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                  >
                    <ButtonText>
                      {t("quiz.steps.prePaywall1.button")}
                    </ButtonText>
                  </ButtonGradient>
                </ButtonWrapper>
              </ButtonContainer>
            </ContentWrapper>
          </ContentContainer>
        </BackgroundImage>
      </Container>
    </SafeAreaContainer>
  );
};
