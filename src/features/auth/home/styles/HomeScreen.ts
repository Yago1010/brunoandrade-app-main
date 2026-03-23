import { LinearGradient } from "expo-linear-gradient";
import { View, Text, Pressable, Image } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const GradientContainer = styled(LinearGradient)`
  flex: 1;
`;

export const Container = styled(View)`
  flex: 1;
  background-color: transparent;
`;

export const InputContainer = styled(View)`
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
  background-color: transparent;
`;

export const CheckInContainer = styled(View)`
  align-items: center;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
`;

export const TopImageContainer = styled(View)`
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.sm};
`;

export const TopImage = styled(Image)`
  width: 200px;
  height: 200px;
`;

export const GreetingText = styled(Text)`
  font-family: "Gebuk-Regular";
  font-size: 28px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.medium};
  color: #FFFFFF;
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xl};
`;

export const LottieContainer = styled(View)`
  position: relative;
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
`;

export const CheckInButton = styled(Pressable)`
  position: absolute;
  align-items: center;
  justify-content: center;
  background-color: #FFFFFF;
  border-radius: 27.5px;
  width: 55px;
  height: 55px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 4px;
  elevation: 5;
`;

export const CheckInButtonIcon = styled(Text)`
  font-size: 24px;
  color: #000000;
  font-weight: bold;
`;

export const CheckInButtonText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.sm};
  color: #FFFFFF;
  text-align: center;
  margin-top: -16px;
`;
