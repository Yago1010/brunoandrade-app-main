import { LinearGradient } from "expo-linear-gradient";
import { Warning } from "phosphor-react-native";
import React from "react";
import { View, Text, Modal, TouchableOpacity, Pressable } from "react-native";
import styled from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import type { IConfirmModalProps } from "../types";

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
  max-width: 380px;
  max-height: 85%;
  background-color: #000000;
  border: 1px solid #FFFFFF;
`;

const Container = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;


const Content = styled(View)`
  width: 100%;
`;

const IconContainer = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  align-items: center;
`;

const Title = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #FFFFFF;
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

const Description = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: #c8c5c0;
  text-align: center;
  line-height: 22px;
`;

const Footer = styled(View)`
  width: 100%;
  flex-direction: row;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

const Button = styled(Pressable)<{ variant?: "primary" | "secondary" }>`
  flex: 1;
  background-color: ${({ variant }: { variant?: string }) =>
    variant === "primary" ? "#E53430" : "#FFFFFF"};
  border-width: 2px;
  border-color: ${({ variant }: { variant?: string }) =>
    variant === "primary" ? "#E53430" : "#FFFFFF"};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding-vertical: 18px;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  align-items: center;
  justify-content: center;
  min-height: 56px;
`;

const ButtonText = styled(Text)<{ variant?: "primary" | "secondary" }>`
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({ variant }) => (variant === "primary" ? "#FFFFFF" : "#000000")};
  text-align: center;
`;

export const ConfirmModal: React.FC<IConfirmModalProps> = ({
  isVisible,
  actionType,
  onConfirm,
  onCancel,
}) => {
  const { t } = useI18n();

  const getModalContent = () => {
    if (actionType === "logout") {
      return {
        title: t("profile.modals.logoutTitle"),
        description: t("profile.modals.logoutDescription"),
        confirmText: t("profile.modals.logoutConfirm"),
      };
    }

    return {
      title: t("profile.modals.deleteTitle"),
      description: t("profile.modals.deleteDescription"),
      confirmText: t("profile.modals.deleteConfirm"),
    };
  };

  const modalContent = getModalContent();

  const handleClose = () => {
    onCancel();
  };

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <Overlay onPress={handleClose} activeOpacity={1}>
        <GradientContainer colors={["#0f0f0f", "#0f0f0f"]} locations={[0, 0.9]}>
          <Container>
            <Content>
              <IconContainer>
                <Warning size={64} color="#E53430" weight="fill" />
              </IconContainer>

              <Title>{modalContent.title}</Title>

              <Description>{modalContent.description}</Description>

              <Footer>
                <Button onPress={onCancel} variant="secondary">
                  <ButtonText variant="secondary">
                    {t("profile.modals.cancel")}
                  </ButtonText>
                </Button>
                <Button onPress={onConfirm} variant="primary">
                  <ButtonText variant="primary">
                    {modalContent.confirmText}
                  </ButtonText>
                </Button>
              </Footer>
            </Content>
          </Container>
        </GradientContainer>
      </Overlay>
    </Modal>
  );
};
