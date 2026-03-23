import React, { useRef, useEffect } from "react";
import { ScrollView, Keyboard, Platform } from "react-native";

import * as S from "../styles/MessageList";
import { MessageRole } from "../types/chat";
import type { IMessageListProps } from "../types/chat";

import { MessageBubble, TypingIndicator } from "./MessageBubble";

export const MessageList: React.FC<IMessageListProps> = ({
  messages,
  isTyping = false,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages, isTyping]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      () => {
        setTimeout(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    );

    return () => {
      showSubscription.remove();
    };
  }, []);

  return (
    <S.MessageListContainer>
      <S.MessageScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
      >
        <S.MessageListContent>
          {messages.length === 0 && !isTyping ? (
            <S.EmptyStateContainer>
              <S.EmptyStateText>
                Inicie uma conversa enviando uma mensagem
              </S.EmptyStateText>
            </S.EmptyStateContainer>
          ) : (
            <>
              {messages.map((message, index) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  isUser={message.role === MessageRole.USER}
                  index={index}
                />
              ))}
              {isTyping && <TypingIndicator />}
            </>
          )}
        </S.MessageListContent>
      </S.MessageScrollView>
    </S.MessageListContainer>
  );
};
