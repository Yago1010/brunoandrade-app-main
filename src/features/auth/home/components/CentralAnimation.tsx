import LottieView from "lottie-react-native";
import React from "react";
import Animated from "react-native-reanimated";

import { useCentralAnimation } from "../hooks";
import * as S from "../styles";
import { ConversationState } from "../types/conversation";

const animationSource = require("../../../../../assets/animation/mainFroide.json");

export const CentralAnimation: React.FC = () => {
  const { animationRef, animatedStyle } = useCentralAnimation(
    ConversationState.READY,
    false
  );

  return (
    <S.AnimationContainer>
      <Animated.View style={animatedStyle}>
        <LottieView
          ref={animationRef}
          source={animationSource}
          autoPlay
          loop
          style={S.animationStyle}
        />
      </Animated.View>
    </S.AnimationContainer>
  );
};
