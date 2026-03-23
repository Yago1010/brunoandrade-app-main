import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import React, { useState, useEffect } from "react";
import { View, Text, Image, Alert } from "react-native";
import styled from "styled-components";

import type { NonAuthStackParamList } from "../../../../app/navigation/navigationTypes";
import { appStoreIconService } from "../../../../services/appStoreIconService";
import { blockedAppsFirestoreService } from "../../../../services/screenTime/blockedAppsFirestoreService";
import { screenTimeService } from "../../../../services/screenTime/ScreenTimeService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import * as S from "../styles/QuizComponents";
import * as SS from "../styles/QuizScreen";

const Container = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-horizontal: 24px;
`;

const ContentContainer = styled(View)`
  align-items: center;
  gap: 32px;
  width: 100%;
`;

const InstructionText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
`;

const AppsContainer = styled(View)`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 16px;
  width: 100%;
  margin-vertical: 16px;
`;

const AppCard = styled(View)`
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  padding: 12px;
  gap: 12px;
  flex: 1;
`;

const AppIconContainer = styled(View)`
  width: 56px;
  height: 56px;
  align-items: center;
  justify-content: center;
`;

const AppIcon = styled(Image)`
  width: 56px;
  height: 56px;
  border-radius: 12px;
`;

const AppName = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 14px;
  text-align: center;
`;

const ProtocolText = styled(Text)`
  color: #838485;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.32px;
  text-align: center;
  margin-bottom: 64px;
`;

const ButtonContainer = styled(View)`
  width: 100%;
  margin-top: 64px;
`;

interface IApp {
  name: string;
  bundleId: string;
  iconUrl?: string;
}

const TARGET_APPS: IApp[] = [
  { name: "Instagram", bundleId: "com.burbn.instagram" },
  { name: "YouTube", bundleId: "com.google.ios.youtube" },
  { name: "TikTok", bundleId: "com.zhiliaoapp.musically" },
];

interface IQuizAppSelectionProps {
  onComplete: () => void;
}

type NavigationProp = StackNavigationProp<NonAuthStackParamList>;

export const QuizAppSelection: React.FC<IQuizAppSelectionProps> = ({
  onComplete,
}) => {
  const { t } = useI18n();
  const { user } = useAuthState();
  const navigation = useNavigation<NavigationProp>();
  const [apps, setApps] = useState<IApp[]>(TARGET_APPS);

  useEffect(() => {
    const loadIcons = async () => {
      const bundleIds = TARGET_APPS.map((app) => app.bundleId);
      const iconUrls = await appStoreIconService.getMultipleAppIcons(bundleIds);

      setApps((prevApps) =>
        prevApps.map((app) => ({
          ...app,
          iconUrl: iconUrls[app.bundleId] || undefined,
        }))
      );
    };

    loadIcons();
  }, []);

  const handleContinue = async () => {
    if (!user?.id) {
      Alert.alert(
        t("auth.authenticationExpired.title"),
        t("auth.authenticationExpired.message"),
        [
          {
            text: t("auth.authenticationExpired.confirmButton"),
            onPress: () => {
              navigation.navigate("Welcome");
            },
          },
        ]
      );
      return;
    }

    try {
      const authStatus = await screenTimeService.checkAuthorizationStatus();

      if (!authStatus.authorized) {
        Alert.alert(
          "Permissão Necessária",
          "Para bloquear apps, precisamos de permissão do Screen Time. Deseja conceder?",
          [
            { text: "Cancelar", style: "cancel" },
            {
              text: "Conceder",
              onPress: async () => {
                try {
                  await screenTimeService.requestAuthorization();
                  handleContinue();
                } catch {
                  Alert.alert("Erro", "Não foi possível obter permissão");
                }
              },
            },
          ]
        );
        return;
      }

      const selectionJSON = await blockedAppsFirestoreService.openAppPicker(
        user.id
      );

      if (selectionJSON) {
        Alert.alert(
          "✅ Bloqueio Configurado!",
          "Os apps selecionados serão bloqueados permanentemente pelo sistema iOS até você removê-los manualmente através deste seletor.",
          [
            {
              text: "Entendi",
              onPress: () => {
                setTimeout(() => {
                  onComplete();
                }, 500);
              },
            },
          ]
        );
      }
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error opening app picker:", error);
      Alert.alert(
        "Erro",
        (error as { message?: string })?.message ||
          "Não foi possível abrir seletor de apps"
      );
    }
  };

  return (
    <SS.StyledSafeAreaView>
      <SS.BackgroundImageContainer>
        <SS.BackgroundImage
          source={require("../../../../../assets/home/background.png")}
          resizeMode="cover"
        />
      </SS.BackgroundImageContainer>
      <SS.ContentWrapper>
        <Container>
          <ContentContainer>
            <InstructionText>
              {t("quiz.steps.appSelection.instruction") ||
                "Selecione esses aplicativos na próxima tela"}
            </InstructionText>

            <AppsContainer>
              {apps.map((app, index) => (
                <AppCard key={index}>
                  <AppIconContainer>
                    {app.iconUrl ? (
                      <AppIcon source={{ uri: app.iconUrl }} />
                    ) : (
                      <View
                        style={{
                          width: 56,
                          height: 56,
                          backgroundColor: "rgba(255, 255, 255, 0.2)",
                          borderRadius: 6,
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Text style={{ color: "#FFFFFF", fontSize: 20 }}>
                          {app.name[0]}
                        </Text>
                      </View>
                    )}
                  </AppIconContainer>
                  <AppName>{app.name}</AppName>
                </AppCard>
              ))}
            </AppsContainer>

            <ProtocolText>
              {t("quiz.steps.appSelection.protocolText") ||
                "Isso faz parte do protocolo"}
            </ProtocolText>

            <ButtonContainer>
              <S.NextButton onPress={handleContinue}>
                <S.NextButtonText>
                  {t("common.buttons.next") || "Continuar"}
                </S.NextButtonText>
              </S.NextButton>
            </ButtonContainer>
          </ContentContainer>
        </Container>
      </SS.ContentWrapper>
    </SS.StyledSafeAreaView>
  );
};
