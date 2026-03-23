import React, { useEffect } from "react";
import { Image, ActivityIndicator, Platform, View, Text } from "react-native";

import { useScreenTimePermissions } from "../../../../shared/hooks/useScreenTimePermissions";
import { useI18n } from "../../../../shared/i18n";
import * as SS from "../styles/QuizScreen";

interface IQuizScreenPermissionImageProps {
  onPermissionGranted: () => void;
}

export const QuizScreenPermissionImage: React.FC<
  IQuizScreenPermissionImageProps
> = ({ onPermissionGranted }) => {
  const { t } = useI18n();
  const { isLoading, hasPermission, isDenied, isUnavailable, isAvailable } =
    useScreenTimePermissions();

  useEffect(() => {
    if (hasPermission) {
      setTimeout(() => {
        onPermissionGranted();
      }, 1500);
    }
  }, [hasPermission, onPermissionGranted]);
  const renderTexts = () => (
    <SS.TextContainer>
      <SS.ScreenPermissionTextFirst style={{ marginTop: -24 }}>
        {t("quiz.steps.screenTimePermissionImage.text1")}
      </SS.ScreenPermissionTextFirst>
      <SS.ScreenPermissionText>
        {t("quiz.steps.screenTimePermissionImage.text2")}
      </SS.ScreenPermissionText>
      <SS.ScreenPermissionTextRow>
        <SS.ScreenPermissionText>
          {t("quiz.steps.screenTimePermissionImage.text3")}{" "}
        </SS.ScreenPermissionText>
        <SS.ScreenPermissionTextHighlight>
          {t("quiz.steps.screenTimePermissionImage.text3Highlight")}
        </SS.ScreenPermissionTextHighlight>
        <SS.ScreenPermissionText>.</SS.ScreenPermissionText>
      </SS.ScreenPermissionTextRow>
      <SS.ScreenPermissionText>
        {t("quiz.steps.screenTimePermissionImage.text4")}
      </SS.ScreenPermissionText>
    </SS.TextContainer>
  );

  if (!isAvailable) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        {renderTexts()}
        <Image
          source={require("../../../../../assets/permissions/screen.png")}
          style={{
            width: "100%",
            flex: 1,
            resizeMode: "contain",
          }}
        />
      </View>
    );
  }

  if (isUnavailable || Platform.OS !== "ios") {
    return (
      <View style={{ flex: 1 }}>
        {renderTexts()}
        <Image
          source={require("../../../../../assets/permissions/screen.png")}
          style={{
            width: "100%",
            flex: 1,
            resizeMode: "contain",
          }}
        />
      </View>
    );
  }

  if (hasPermission) {
    return (
      <View style={{ flex: 1 }}>
        {renderTexts()}
        <Image
          source={require("../../../../../assets/permissions/screen.png")}
          style={{
            width: "100%",
            flex: 1,
            resizeMode: "contain",
          }}
        />
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={{ flex: 1 }}>
        {renderTexts()}
        <Image
          source={require("../../../../../assets/permissions/screen.png")}
          style={{
            width: "100%",
            flex: 1,
            resizeMode: "contain",
          }}
        />
        <View style={{ alignItems: "center", marginTop: 16 }}>
          <ActivityIndicator size="large" color="#4a9eff" />
          <Text style={{ color: "#a8a29e", marginTop: 8, fontSize: 14 }}>
            Solicitando permissão...
          </Text>
        </View>
      </View>
    );
  }

  if (isDenied) {
    return (
      <View style={{ flex: 1 }}>
        {renderTexts()}
        <Image
          source={require("../../../../../assets/permissions/screen.png")}
          style={{
            width: "100%",
            flex: 1,
            resizeMode: "contain",
          }}
        />
        <View style={{ alignItems: "center", marginTop: 16 }}>
          <Text style={{ color: "#FFFFFF", fontSize: 18, marginBottom: 8 }}>
            ❌ Permissão Negada
          </Text>
          <Text
            style={{
              color: "#a8a29e",
              fontSize: 14,
              textAlign: "center",
              paddingHorizontal: 20,
            }}
          >
            Para continuar, por favor conceda a permissão de Screen Time nas
            Configurações.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {renderTexts()}
      <Image
        source={require("../../../../../assets/permissions/screen.png")}
        style={{
          width: "100%",
          flex: 1,
          resizeMode: "contain",
        }}
      />
    </View>
  );
};
