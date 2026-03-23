import * as Haptics from "expo-haptics";
import React from "react";
import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

const SituationContainer = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: 24px;
  padding-bottom: 40px;
`;

const ContentContainer = styled(View)`
  align-items: center;
  gap: 16px;
  z-index: 10;
`;

const SituationTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 30px;
  font-weight: 600;
  line-height: 33px;
  letter-spacing: -0.6px;
  text-align: center;
  z-index: 10;
`;

const SituationSubtitle = styled(Text)`
  color: #868686;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  line-height: 18px;
  letter-spacing: -0.32px;
  text-align: center;
  opacity: 1;
  z-index: 10;
`;

const BottomContainer = styled(View)`
  align-items: center;
  gap: 32px;
  width: 100%;
  z-index: 10;
`;

const SituationFooter = styled(Text)`
  color: #868686;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.32px;
  text-align: center;
  opacity: 1;
  z-index: 10;
`;

const SituationButton = styled(Pressable)`
  background-color: #ffffff;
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
  z-index: 10;
`;

const SituationButtonText = styled(Text)`
  color: #000000;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  line-height: 19.2px;
  letter-spacing: 0px;
  text-align: center;
  z-index: 10;
`;

interface IQuizSituationProps {
  title: string;
  subtitle: string;
  footer: string;
  buttonText: string;
  onButtonPress: () => void;
}

export const QuizSituation: React.FC<IQuizSituationProps> = ({
  title,
  subtitle,
  footer,
  buttonText,
  onButtonPress,
}) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onButtonPress();
  };

  return (
    <SituationContainer>
      <ContentContainer>
        <SituationTitle>{title}</SituationTitle>
        <SituationSubtitle>{subtitle}</SituationSubtitle>
      </ContentContainer>

      <BottomContainer>
        <SituationFooter>{footer}</SituationFooter>
        <SituationButton
          onPress={handlePress}
          android_disableSound={true}
          delayLongPress={3000}
          unstable_pressDelay={0}
        >
          <SituationButtonText>{buttonText}</SituationButtonText>
        </SituationButton>
      </BottomContainer>
    </SituationContainer>
  );
};
