import * as Haptics from "expo-haptics";
import React from "react";
import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

const ChallengeContainer = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: 24px;
  padding-bottom: 40px;
`;

const TopContentContainer = styled(View)`
  align-items: center;
  gap: 16px;
  z-index: 10;
  width: 100%;
`;

const ChallengeTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.6px;
  text-align: center;
  z-index: 10;
`;

const ChallengeSubtitle = styled(Text)`
  color: #868686;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.32px;
  text-align: center;
  opacity: 1;
  z-index: 10;
`;

const CardsContainer = styled(View)`
  width: 100%;
  gap: 16px;
  z-index: 10;
`;

const ChallengeCard = styled(Pressable)<{ isSelected: boolean }>`
  background-color: #000000;
  border-radius: 7px;
  padding: 20px;
  gap: 12px;
  z-index: 10;
`;

const CardHeaderRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

const CardLeftContent = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 12px;
`;

const CardTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.56px;
  opacity: 1;
  z-index: 10;
`;

const DifficultyBars = styled(View)`
  flex-direction: row;
  gap: 4px;
  align-items: flex-end;
`;

const DifficultyBar = styled(View)<{ filled: boolean; height: number }>`
  width: 8px;
  height: ${({ height }: { height: number }) => height}px;
  background-color: ${({ filled }: { filled: boolean }) =>
    filled ? "#4A9EFF" : "#FFFFFF"};
  border-radius: 2px;
`;

const CardDuration = styled(Text)`
  color: #808080;
  font-family: AvenirNext-Bold;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.48px;
  opacity: 1;
  z-index: 10;
`;

const CardDescription = styled(Text)`
  color: #808081;
  font-family: AvenirNext-DemiBold;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.28px;
  opacity: 1;
  z-index: 10;
`;

const BottomContainer = styled(View)`
  align-items: center;
  gap: 16px;
  width: 100%;
  z-index: 10;
`;

const InfoText = styled(Text)`
  color: #868686;
  font-family: AvenirNext-Regular;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  opacity: 1;
  z-index: 10;
  margin-top: -28px;
`;

interface IChallengeOption {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: number;
}

interface IQuizChallengeSelectProps {
  title: string;
  subtitle: string;
  infoText: string;
  buttonText: string;
  challenges: IChallengeOption[];
  selectedChallenge?: string;
  onChallengeSelect: (challengeId: string) => void;
  onButtonPress: () => void;
}

export const QuizChallengeSelect: React.FC<IQuizChallengeSelectProps> = ({
  title,
  subtitle,
  infoText,
  buttonText,
  challenges,
  selectedChallenge,
  onChallengeSelect,
  onButtonPress,
}) => {
  const handleChallengePress = (challengeId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onChallengeSelect(challengeId);
    setTimeout(() => {
      onButtonPress();
    }, 300);
  };

  const renderDifficultyBars = (difficulty: number) => {
    return (
      <DifficultyBars>
        <DifficultyBar filled={difficulty >= 1} height={12} />
        <DifficultyBar filled={difficulty >= 2} height={16} />
        <DifficultyBar filled={difficulty >= 3} height={20} />
      </DifficultyBars>
    );
  };

  return (
    <ChallengeContainer>
      <TopContentContainer>
        <ChallengeTitle>{title}</ChallengeTitle>
        <ChallengeSubtitle>{subtitle}</ChallengeSubtitle>
      </TopContentContainer>

      <CardsContainer>
        {challenges.map((challenge) => {
          const isSelected = selectedChallenge === challenge.id;
          return (
            <ChallengeCard
              key={challenge.id}
              isSelected={isSelected}
              onPress={() => handleChallengePress(challenge.id)}
              android_disableSound={true}
              delayLongPress={3000}
              unstable_pressDelay={0}
            >
              <CardHeaderRow>
                <CardLeftContent>
                  <CardTitle>{challenge.title}</CardTitle>
                  {renderDifficultyBars(challenge.difficulty)}
                </CardLeftContent>
                <CardDuration>{challenge.duration}</CardDuration>
              </CardHeaderRow>
              <CardDescription>{challenge.description}</CardDescription>
            </ChallengeCard>
          );
        })}
      </CardsContainer>

      <BottomContainer>
        <InfoText>{infoText}</InfoText>
      </BottomContainer>
    </ChallengeContainer>
  );
};
