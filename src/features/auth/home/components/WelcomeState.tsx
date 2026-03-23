import React from "react";
import { View } from "react-native";

import { useI18n } from "../../../../shared/i18n";
import * as S from "../styles/WelcomeState";
import type { IWelcomeStateProps } from "../types/chat";

import { MessageInput } from "./MessageInput";
import { SuggestionCard } from "./SuggestionCard";

export const WelcomeState: React.FC<IWelcomeStateProps> = ({
  suggestions,
  onSuggestionPress,
  onInputChange,
  onSend,
  onVoicePress,
  inputValue,
}) => {
  const { t } = useI18n();
  return (
    <S.WelcomeContainer>
      <S.WelcomeContent>
        <View>
          <S.WelcomeTitle>{t("home.welcome.title")}</S.WelcomeTitle>
          <S.WelcomeSubtitle>{t("home.welcome.subtitle")}</S.WelcomeSubtitle>
        </View>

        {suggestions.length > 0 && (
          <S.SuggestionsContainer>
            {suggestions.map((suggestion, index) => (
              <SuggestionCard
                key={suggestion.id}
                suggestion={suggestion}
                onPress={() => onSuggestionPress(suggestion)}
                index={index}
              />
            ))}
          </S.SuggestionsContainer>
        )}
      </S.WelcomeContent>

      <S.InputContainer>
        <MessageInput
          value={inputValue}
          onChangeText={onInputChange}
          onSend={onSend}
          onVoicePress={onVoicePress}
          placeholder={t("common.placeholders.sendMessageToFroide")}
        />
      </S.InputContainer>
    </S.WelcomeContainer>
  );
};
