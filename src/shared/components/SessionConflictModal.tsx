import React from "react";
import { Modal, TouchableWithoutFeedback } from "react-native";

import { useI18n } from "../i18n";

import * as S from "./SessionConflictModal.styles";

interface ISessionConflictModalProps {
  isVisible: boolean;
  onConfirm: () => void;
}

export const SessionConflictModal: React.FC<ISessionConflictModalProps> = ({
  isVisible,
  onConfirm,
}) => {
  const { t } = useI18n();

  if (!isVisible) return null;

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <TouchableWithoutFeedback onPress={() => {}}>
        <S.ModalBackdrop>
          <TouchableWithoutFeedback onPress={() => {}}>
            <S.ModalContainer>
              <S.ModalHeader>
                <S.ModalTitle>{t("auth.sessionConflict.title")}</S.ModalTitle>
              </S.ModalHeader>

              <S.ModalContent>
                <S.MessageText>
                  {t("auth.sessionConflict.message")}
                </S.MessageText>

                <S.SubMessageText>
                  {t("auth.sessionConflict.subMessage")}
                </S.SubMessageText>

                <S.ButtonContainer>
                  <S.ConfirmButton onPress={onConfirm}>
                    <S.ButtonText>
                      {t("auth.sessionConflict.confirmButton")}
                    </S.ButtonText>
                  </S.ConfirmButton>
                </S.ButtonContainer>
              </S.ModalContent>
            </S.ModalContainer>
          </TouchableWithoutFeedback>
        </S.ModalBackdrop>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
