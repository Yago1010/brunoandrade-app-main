import { PaperPlaneRight } from "phosphor-react-native";
import React from "react";
import { useTheme } from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles/MessageInput";
import type { IMessageInputProps } from "../types/chat";

export const MessageInput: React.FC<IMessageInputProps> = ({
  value,
  onChangeText,
  onSend,
  isLoading = false,
  placeholder = "Envie uma mensagem...",
}) => {
  const theme = useTheme() as DesignSystemTokens;

  const hasText = value.trim().length > 0;

  return (
    <S.MessageInputContainer>
      <S.InputWrapper>
        <S.StyledTextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9E9E9E"
          multiline
          maxLength={500}
          editable={!isLoading}
          autoCapitalize="sentences"
          autoCorrect={true}
          blurOnSubmit={false}
          returnKeyType="send"
          onSubmitEditing={hasText ? onSend : undefined}
          enablesReturnKeyAutomatically={true}
        />
      </S.InputWrapper>

      <S.SendButton
        onPress={onSend}
        disabled={isLoading || !hasText}
        android_disableSound={true}
        delayLongPress={3000}
        unstable_pressDelay={0}
      >
        <PaperPlaneRight size={20} color="#0f0f0f" weight="regular" />
      </S.SendButton>
    </S.MessageInputContainer>
  );
};
