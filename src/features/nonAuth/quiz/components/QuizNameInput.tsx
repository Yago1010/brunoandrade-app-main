import * as Haptics from "expo-haptics";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  View,
  Text,
  TextInput,
  Pressable,
} from "react-native";
import styled from "styled-components";

import type { IQuizInputProps } from "../types";

const NameContainer = styled(View)`
  width: 100%;
  align-items: center;
  gap: 25px;
`;

const NameTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  line-height: 19.2px;
  letter-spacing: 0px;
  text-align: center;
`;

const NameInputField = styled(Animated.View)`
  width: 100%;
  max-width: 300px;
  align-self: center;
`;

const StyledNameInput = styled(TextInput)<{ isValid: boolean }>`
  width: 100%;
  min-height: 45px;
  background-color: #2f2f2f;
  border: 2px solid #424242;
  border-radius: 7px;
  color: #ffffff;
  font-family: AvenirNext-Medium;
  font-weight: 500;
  font-size: 16px;
  padding-horizontal: 16px;
  padding-vertical: 12px;
  text-align: center;
`;

const NameButton = styled(Pressable)<{ disabled?: boolean }>`
  background-color: #ffffff;
  opacity: ${({ disabled }: { disabled?: boolean }) => (disabled ? 0.5 : 1)};
  border-radius: 7px;
  border: 2px solid #424242;
  padding-vertical: 12px;
  padding-horizontal: 24px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 300px;
  min-height: 45px;
  align-self: center;
`;

const NameButtonText = styled(Text)<{ disabled?: boolean }>`
  color: #000000;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  line-height: 19.2px;
  letter-spacing: 0px;
  text-align: center;
`;

interface IQuizNameInputPropsExtended extends IQuizInputProps {
  title: string;
  buttonText: string;
  onButtonPress: () => void;
  disabled?: boolean;
}

export const QuizNameInput: React.FC<IQuizNameInputPropsExtended> = ({
  value,
  placeholder,
  onChangeText,
  isValid,
  title,
  buttonText,
  onButtonPress,
  disabled = false,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateYAnim]);

  const handlePress = () => {
    if (!disabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onButtonPress();
    }
  };

  return (
    <NameContainer>
      <NameTitle>{title}</NameTitle>
      <NameInputField
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: translateYAnim }],
        }}
      >
        <StyledNameInput
          value={value}
          placeholder={placeholder}
          onChangeText={onChangeText}
          isValid={isValid}
          autoCorrect={false}
          autoCapitalize="words"
          placeholderTextColor="#8A8A8A"
        />
      </NameInputField>
      <NameButton
        disabled={disabled}
        onPress={handlePress}
        android_disableSound={true}
        delayLongPress={3000}
        unstable_pressDelay={0}
      >
        <NameButtonText disabled={disabled}>{buttonText}</NameButtonText>
      </NameButton>
    </NameContainer>
  );
};
