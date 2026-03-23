import { View, Text, Pressable, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components";

export const ScreenContainer = styled(SafeAreaView)`
  flex: 1;
  background-color: #000000;
`;

export const BackgroundContainer = styled(View)`
  flex: 1;
  position: relative;
`;

export const BackgroundImage = styled(ImageBackground)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  opacity: 0.7;
  z-index: 0;
`;

export const BackgroundOverlay = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #000000;
  z-index: 0;
`;

export const Container = styled(View)`
  flex: 1;
  position: relative;
  z-index: 1;
`;

export const TopText = styled(Text)`
  position: absolute;
  top: 4.5%;
  align-self: center;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.32px;
  color: #818182;
`;

export const CenterContent = styled(View)`
  position: absolute;
  top: 36%;
  left: 0;
  right: 0;
  align-items: center;
`;

export const WelcomeSubtitle = styled(Text)`
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.32px;
  color: #ffffff;
  margin-bottom: 4px;
`;

export const WelcomeTitle = styled(Text)`
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 28px;
  letter-spacing: -0.64px;
  color: #ffffff;
`;

export const ButtonsContainer = styled(View)`
  position: absolute;
  top: 56%;
  left: 3.25%;
  width: 93.5%;
  min-height: 59%;
  border-radius: 50px;
  border-width: 3px;
  border-color: #424242;
  align-items: center;
  padding-top: 5%;
  padding-bottom: 5%;
`;

export const SuitIconContainer = styled(View)`
  margin-bottom: 7%;
  align-items: center;
  justify-content: center;
`;

export const ChallengeText = styled(Text)`
  width: 100%;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.32px;
  color: #ffffff;
  text-align: center;
  margin-bottom: 7%;
`;

export const ButtonsWrapper = styled(View)`
  width: 87.5%;
  align-items: center;
  gap: 16px;
`;

export const AuthButton = styled(Pressable)<{
  disabled?: boolean;
}>`
  width: 100%;
  height: 60px;
  border-width: 2px;
  border-color: #424242;
  border-radius: 12px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-horizontal: 16px;
  background-color: #2f2f2f;
`;

export const ButtonIcon = styled(View)`
  margin-right: 16px;
  align-items: center;
  justify-content: center;
`;

export const ButtonText = styled(Text)`
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: 0px;
  color: #ffffff;
`;

export const UsersText = styled(Text)`
  margin-top: 24px;
  font-family: AvenirNext-Bold;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0px;
  color: #ffffff;
  text-align: center;
`;
