import { LinearGradient } from "expo-linear-gradient";
import * as Notifications from "expo-notifications";
import { Bell, X } from "phosphor-react-native";
import React, { useState, useEffect } from "react";
import {
  Switch,
  Linking,
  Alert,
  View,
  Text,
  Modal,
  TouchableOpacity,
} from "react-native";
import styled from "styled-components";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

const Overlay = styled(TouchableOpacity)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

const GradientContainer = styled(LinearGradient)`
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  width: 90%;
  max-width: 400px;
  max-height: 85%;
`;

const Container = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

const CloseButton = styled(TouchableOpacity)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

const Content = styled(View)`
  width: 100%;
`;

const IconContainer = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  align-items: center;
`;

const NotificationItem = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  border-bottom-width: 1px;
  border-bottom-color: #4a4742;
`;

const NotificationInfo = styled(View)`
  flex: 1;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

const NotificationTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: #faf7f3;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

const NotificationDescription = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #c8c5c0;
`;

const InfoContainer = styled(View)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: #2a2a2a;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
`;

const InfoText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #c8c5c0;
  line-height: 18px;
`;

interface INotificationModalProps {
  isVisible: boolean;
  onClose: () => void;
}

export const NotificationModal: React.FC<INotificationModalProps> = ({
  isVisible,
  onClose,
}) => {
  const { t } = useI18n();
  const theme = useTheme() as DesignSystemTokens;
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isVisible) {
      checkNotificationPermission();
    }
  }, [isVisible]);

  const checkNotificationPermission = async () => {
    const { status } = await Notifications.getPermissionsAsync();
    setIsEnabled(status === "granted");
  };

  const handleToggleSwitch = async () => {
    if (isLoading) return;

    setIsLoading(true);

    if (!isEnabled) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();

      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();

        if (status === "granted") {
          setIsEnabled(true);
          Notifications.setNotificationHandler({
            handleNotification: async () => ({
              shouldShowAlert: true,
              shouldPlaySound: true,
              shouldSetBadge: true,
              shouldShowBanner: true,
              shouldShowList: true,
            }),
          });
        } else {
          Alert.alert(
            "Permissão Necessária",
            "Para ativar as notificações, você precisa permitir nas configurações do seu dispositivo.",
            [
              { text: t("common.buttons.cancel"), style: "cancel" },
              {
                text: "Abrir Configurações",
                onPress: () => Linking.openSettings(),
              },
            ]
          );
        }
      } else {
        setIsEnabled(true);
      }
    } else {
      Alert.alert(
        "Desativar Notificações",
        "Para desativar as notificações, você precisa fazer isso nas configurações do seu dispositivo.",
        [
          { text: t("common.buttons.cancel"), style: "cancel" },
          {
            text: "Abrir Configurações",
            onPress: () => {
              Linking.openSettings();
              setIsEnabled(false);
            },
          },
        ]
      );
    }

    setIsLoading(false);
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <Overlay onPress={handleClose} activeOpacity={1}>
        <GradientContainer colors={["#0f0f0f", "#0f0f0f"]} locations={[0, 0.9]}>
          <Container>
            <Header>
              <CloseButton onPress={handleClose}>
                <X size={24} color="#faf7f3" />
              </CloseButton>
            </Header>

            <Content>
              <IconContainer>
                <Bell size={48} color="#faf7f3" weight="fill" />
              </IconContainer>

              <NotificationItem>
                <NotificationInfo>
                  <NotificationTitle>Notificações Push</NotificationTitle>
                  <NotificationDescription>
                    Receba notificações sobre suas conversas e atualizações
                    importantes
                  </NotificationDescription>
                </NotificationInfo>
                <Switch
                  value={isEnabled}
                  onValueChange={handleToggleSwitch}
                  trackColor={{ false: "#4a4742", true: "#4CAF50" }}
                  thumbColor={isEnabled ? "#FFFFFF" : "#F4F4F4"}
                  disabled={isLoading}
                />
              </NotificationItem>

              <InfoContainer>
                <InfoText>
                  {isEnabled
                    ? "As notificações estão ativadas. Você receberá alertas importantes."
                    : "As notificações estão desativadas. Você pode perder atualizações importantes."}
                </InfoText>
              </InfoContainer>
            </Content>
          </Container>
        </GradientContainer>
      </Overlay>
    </Modal>
  );
};
