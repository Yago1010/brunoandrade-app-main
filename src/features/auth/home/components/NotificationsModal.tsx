import { BellSlash, X } from "phosphor-react-native";
import React from "react";
import { Modal } from "react-native";

import * as S from "../styles/NotificationsModal";

interface INotificationsModalProps {
  visible: boolean;
  onClose: () => void;
}

export const NotificationsModal: React.FC<INotificationsModalProps> = ({
  visible,
  onClose,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <S.ModalOverlay onPress={onClose}>
        <S.ModalContainer>
          <S.ModalHeader>
            <S.ModalTitle>Notificações</S.ModalTitle>
            <S.CloseButton onPress={onClose}>
              <X size={24} color="#000000" weight="regular" />
            </S.CloseButton>
          </S.ModalHeader>

          <S.EmptyContainer>
            <S.EmptyIconContainer>
              <BellSlash size={48} color="#999999" weight="regular" />
            </S.EmptyIconContainer>
            <S.EmptyTitle>Sem notificações</S.EmptyTitle>
            <S.EmptyDescription>
              Você não tem notificações no momento
            </S.EmptyDescription>
          </S.EmptyContainer>
        </S.ModalContainer>
      </S.ModalOverlay>
    </Modal>
  );
};
