import { X, Microphone, Pause, Play } from "phosphor-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  Animated,
  Easing,
  View,
  Text,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles/VoiceInterface";
import { ConversationState } from "../types/conversation";

interface IVoiceInterfaceProps {
  visible: boolean;
  state: ConversationState;
  onClose: () => void;
  onStop: () => void;
  onPause: () => void;
  isListening: boolean;
  isSpeaking: boolean;
}

export const VoiceInterface: React.FC<IVoiceInterfaceProps> = ({
  visible,
  state,
  onClose,
  onStop,
  onPause,
  isListening,
  isSpeaking,
}) => {
  const theme = useTheme() as DesignSystemTokens;
  const { t } = useI18n();
  const [isPaused, setIsPaused] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const dotAnim1 = useRef(new Animated.Value(0)).current;
  const dotAnim2 = useRef(new Animated.Value(0)).current;
  const dotAnim3 = useRef(new Animated.Value(0)).current;
  const dotAnim4 = useRef(new Animated.Value(0)).current;
  const dotAnim5 = useRef(new Animated.Value(0)).current;
  const ringAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (visible && isListening) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();

      const animateDots = () => {
        const createDotAnimation = (anim: Animated.Value, delay: number) => {
          return Animated.loop(
            Animated.sequence([
              Animated.delay(delay),
              Animated.timing(anim, {
                toValue: 1,
                duration: 300,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
              Animated.timing(anim, {
                toValue: 0,
                duration: 300,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
            ])
          );
        };

        Animated.parallel([
          createDotAnimation(dotAnim1, 0),
          createDotAnimation(dotAnim2, 100),
          createDotAnimation(dotAnim3, 200),
          createDotAnimation(dotAnim4, 300),
          createDotAnimation(dotAnim5, 400),
        ]).start();
      };

      animateDots();
    } else {
      pulseAnim.stopAnimation();
      dotAnim1.setValue(0);
      dotAnim2.setValue(0);
      dotAnim3.setValue(0);
      dotAnim4.setValue(0);
      dotAnim5.setValue(0);
    }
  }, [visible, isListening]);

  useEffect(() => {
    if (visible && isSpeaking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.05,
            duration: 500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 0.95,
            duration: 500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      scaleAnim.setValue(1);
    }
  }, [visible, isSpeaking]);

  const getStatusText = () => {
    if (isPaused) return t("home.voice.paused");
    if (state === ConversationState.CONNECTING)
      return t("home.voice.connecting");
    if (isListening) return t("home.voice.listening");
    if (isSpeaking) return t("home.voice.speaking");
    return t("home.voice.ready");
  };

  const renderCircleContent = () => {
    if (isListening) {
      return (
        <S.CircleCenter>
          <Microphone size={60} color={theme.colors.error} weight="fill" />
        </S.CircleCenter>
      );
    }

    if (isSpeaking) {
      return (
        <S.CircleCenter>
          <S.SpeakingWave />
          <S.SpeakingWaveSmall />
        </S.CircleCenter>
      );
    }

    return (
      <S.CircleCenter>
        <Microphone size={60} color={theme.colors.tertiary} weight="fill" />
      </S.CircleCenter>
    );
  };

  const renderListeningDots = () => {
    if (!isListening) return null;

    return (
      <S.DotsContainer>
        <Animated.View style={{ opacity: dotAnim1 }}>
          <S.Dot />
        </Animated.View>
        <Animated.View style={{ opacity: dotAnim2 }}>
          <S.Dot />
        </Animated.View>
        <Animated.View style={{ opacity: dotAnim3 }}>
          <S.Dot />
        </Animated.View>
        <Animated.View style={{ opacity: dotAnim4 }}>
          <S.Dot />
        </Animated.View>
        <Animated.View style={{ opacity: dotAnim5 }}>
          <S.Dot />
        </Animated.View>
      </S.DotsContainer>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <S.ModalContainer>
        <S.ModalContent>
          <S.ContentContainer>
            <Animated.View
              style={{
                transform: [{ scale: isListening ? pulseAnim : scaleAnim }],
              }}
            >
              <S.MainCircle isListening={isListening} isSpeaking={isSpeaking}>
                {renderCircleContent()}
              </S.MainCircle>
            </Animated.View>

            {renderListeningDots()}

            {state === ConversationState.CONNECTING ? (
              <S.ConfiguringContainer>
                <ActivityIndicator size={48} color={theme.colors.primary} />
                <S.ConfiguringText>{getStatusText()}</S.ConfiguringText>
              </S.ConfiguringContainer>
            ) : (
              <S.StatusText isListening={isListening}>
                {getStatusText()}
              </S.StatusText>
            )}

            <S.ControlsContainer>
              <S.PauseButton
                onPress={() => {
                  setIsPaused(!isPaused);
                  if (!isPaused) {
                    onPause();
                  }
                }}
              >
                {isPaused ? (
                  <Play size={32} color={theme.colors.white} weight="fill" />
                ) : (
                  <Pause size={32} color={theme.colors.white} weight="fill" />
                )}
              </S.PauseButton>
              <S.StopButton onPress={onStop}>
                <X size={32} color={theme.colors.white} weight="bold" />
              </S.StopButton>
            </S.ControlsContainer>
          </S.ContentContainer>
        </S.ModalContent>
      </S.ModalContainer>
    </Modal>
  );
};
