import { X } from "phosphor-react-native";
import React from "react";
import { Modal } from "react-native";
import { useTheme } from "styled-components";

import type { DesignSystemTokens } from "../../ui/types/designTokens";

import * as S from "./styles";
import type {
  IBaseModalProps,
  IModalHeaderProps,
  IModalFooterProps,
  IModalButtonProps,
} from "./types";

export const BaseModal: React.FC<IBaseModalProps> = ({
  isVisible,
  onClose,
  children,
  showGradient = true,
  maxWidth = 340,
  padding = "lg",
  closeOnOverlay = true,
}) => {
  const handleOverlayPress = () => {
    if (closeOnOverlay && onClose) {
      onClose();
    }
  };

  const renderContent = () => {
    if (showGradient) {
      return (
        <S.ContainerWrapper maxWidth={maxWidth}>
          <S.GradientContainer
            colors={["#d2e5fc", "#eef2f7"]}
            locations={[0, 0.9]}
          >
            <S.Container
              activeOpacity={1}
              onPress={(e) => e.stopPropagation()}
              padding={padding}
            >
              {children}
            </S.Container>
          </S.GradientContainer>
        </S.ContainerWrapper>
      );
    }

    return (
      <S.ContainerWrapper maxWidth={maxWidth}>
        <S.Container
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
          padding={padding}
        >
          {children}
        </S.Container>
      </S.ContainerWrapper>
    );
  };

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <S.Overlay onPress={handleOverlayPress} activeOpacity={1}>
        {renderContent()}
      </S.Overlay>
    </Modal>
  );
};

export const ModalHeader: React.FC<IModalHeaderProps> = ({
  title,
  onClose,
  showCloseButton = true,
}) => {
  const theme = useTheme() as DesignSystemTokens;

  return (
    <S.Header>
      <S.HeaderTitle>{title}</S.HeaderTitle>
      {showCloseButton && onClose && (
        <S.CloseButton onPress={onClose}>
          <X size={24} color={theme.colors.black} />
        </S.CloseButton>
      )}
    </S.Header>
  );
};

export const ModalContent: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <S.Content>{children}</S.Content>;
};

export const ModalFooter: React.FC<IModalFooterProps> = ({
  children,
  alignment = "center",
}) => {
  return <S.Footer alignment={alignment}>{children}</S.Footer>;
};

export const ModalButton: React.FC<IModalButtonProps> = ({
  onPress,
  variant = "primary",
  children,
  fullWidth = true,
  disabled = false,
}) => {
  return (
    <S.ModalButton
      onPress={onPress}
      variant={variant}
      fullWidth={fullWidth}
      disabled={disabled}
    >
      <S.ModalButtonText variant={variant}>{children}</S.ModalButtonText>
    </S.ModalButton>
  );
};

export * from "./types";
