import { Microphone } from "phosphor-react-native";
import React from "react";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import { ConversationState } from "../types";

import * as S from "./ConversationButton.styles";

export const ConversationButton: React.FC = () => {
  const theme = useTheme() as DesignSystemTokens;
  const { t } = useI18n();
  const state = ConversationState.READY;
  const error = null;

  const handlePress = async () => {};

  const getButtonIcon = () => {
    return <Microphone size={32} color={theme.colors.white} />;
  };

  const getButtonText = () => {
    return t("common.home.actions.startConversation");
  };

  return (
    <S.ConversationContainer>
      <S.ConversationButton
        onPress={handlePress}
        backgroundColor={theme.colors.primary}
        disabled={false}
      >
        {getButtonIcon()}
      </S.ConversationButton>

      <S.ConversationButtonText>{getButtonText()}</S.ConversationButtonText>

      {error && (
        <S.ConversationErrorContainer>
          <S.ConversationErrorTitle>
            ❌ Erro de Conversação
          </S.ConversationErrorTitle>
          <S.ConversationErrorText>{error}</S.ConversationErrorText>
          <S.ConversationErrorHelp>
            Verifique sua conexão e tente novamente
          </S.ConversationErrorHelp>
        </S.ConversationErrorContainer>
      )}
    </S.ConversationContainer>
  );
};
