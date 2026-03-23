import * as Haptics from "expo-haptics";
import React from "react";
import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

const NotificationContainer = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-horizontal: 24px;
  z-index: 10;
`;

const NotificationCard = styled(View)`
  background-color: #000000;
  border-radius: 12px;
  padding: 24px;
  width: 100%;
  align-items: center;
  gap: 16px;
  shadow-color: #0084ff;
  shadow-offset: 0px 0px;
  shadow-opacity: 0.149;
  shadow-radius: 50px;
  elevation: 15;
  z-index: 10;
`;

const CardTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.6px;
  text-align: center;
  z-index: 10;
`;

const DividerLine = styled(View)`
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.44);
  z-index: 10;
`;

const CardText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-Medium;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.32px;
  text-align: center;
  z-index: 10;
`;

const HighlightName = styled(Text)`
  color: #0084ff;
  font-family: AvenirNext-Medium;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.32px;
`;

const AcceptButton = styled(Pressable)`
  background-color: #ffffff;
  border-radius: 7px;
  border: 2px solid #424242;
  padding-vertical: 12px;
  padding-horizontal: 24px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 45px;
  margin-top: 8px;
  z-index: 10;
`;

const AcceptButtonText = styled(Text)`
  color: #000000;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0px;
  text-align: center;
  z-index: 10;
`;

interface IQuizNotificationCardProps {
  title: string;
  line1: string;
  line2: string;
  userName: string;
  buttonText: string;
  onButtonPress: () => void;
}

const renderTextWithName = (text: string, userName: string) => {
  const parts: (string | JSX.Element)[] = [];
  const namePlaceholder = "{{name}}";
  const index = text.indexOf(namePlaceholder);

  if (index === -1) {
    return <CardText>{text}</CardText>;
  }

  if (index > 0) {
    parts.push(text.substring(0, index));
  }

  parts.push(<HighlightName key="name">{userName}</HighlightName>);

  if (index + namePlaceholder.length < text.length) {
    parts.push(text.substring(index + namePlaceholder.length));
  }

  return <CardText>{parts}</CardText>;
};

export const QuizNotificationCard: React.FC<IQuizNotificationCardProps> = ({
  title,
  line1,
  line2,
  userName,
  buttonText,
  onButtonPress,
}) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onButtonPress();
  };

  return (
    <NotificationContainer>
      <NotificationCard>
        <CardTitle>{title}</CardTitle>
        <DividerLine />
        <CardText>{line1}</CardText>
        {renderTextWithName(line2, userName)}
        <AcceptButton
          onPress={handlePress}
          android_disableSound={true}
          delayLongPress={3000}
          unstable_pressDelay={0}
        >
          <AcceptButtonText>{buttonText}</AcceptButtonText>
        </AcceptButton>
      </NotificationCard>
    </NotificationContainer>
  );
};
