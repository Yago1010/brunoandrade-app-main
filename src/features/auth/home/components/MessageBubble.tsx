import { Microphone } from "phosphor-react-native";
import React, { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";
import { useTheme } from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles/MessageBubble";
import { MessageType } from "../types/chat";
import type { IMessageBubbleProps } from "../types/chat";

export const MessageBubble: React.FC<IMessageBubbleProps> = ({
  message,
  isUser,
  index = 0,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
      }}
    >
      <S.MessageBubbleContainer $isUser={isUser}>
        <S.BubbleContent $isUser={isUser}>
          <S.MessageText>{message.content || "..."}</S.MessageText>
        </S.BubbleContent>
        <S.MessageTime $isUser={isUser}>
          {message.sourceModality === "audio" && (
            <Microphone
              size={12}
              color={theme.colors.textSecondary}
              style={{ marginRight: 4 }}
            />
          )}
          {formatTime(message.timestamp)}
        </S.MessageTime>
      </S.MessageBubbleContainer>
    </Animated.View>
  );
};

export const TypingIndicator: React.FC = () => {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateDot = (dot: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, {
            toValue: -5,
            duration: 300,
            easing: Easing.ease,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 300,
            easing: Easing.ease,
            useNativeDriver: true,
          }),
        ])
      );
    };

    Animated.parallel([
      animateDot(dot1, 0),
      animateDot(dot2, 150),
      animateDot(dot3, 300),
    ]).start();
  }, [dot1, dot2, dot3]);

  return (
    <S.TypingIndicator>
      <Animated.View style={{ transform: [{ translateY: dot1 }] }}>
        <S.TypingDot />
      </Animated.View>
      <Animated.View style={{ transform: [{ translateY: dot2 }] }}>
        <S.TypingDot />
      </Animated.View>
      <Animated.View style={{ transform: [{ translateY: dot3 }] }}>
        <S.TypingDot />
      </Animated.View>
    </S.TypingIndicator>
  );
};
