import React from "react";
import { Text, View } from "react-native";
import styled from "styled-components";

interface ITransitionIconProps {
  transitionId?: string;
}

const IconContainer = styled(View)`
  align-items: center;
  justify-content: center;
`;

const EmojiIcon = styled(Text)`
  font-size: 72px;
`;

export const TransitionIcon: React.FC<ITransitionIconProps> = ({
  transitionId,
}) => {
  const getIcon = () => {
    if (transitionId === "transition2") {
      return "😮‍💨";
    }
    if (transitionId === "transition3") {
      return "🥰";
    }
    if (transitionId === "transition4") {
      return "💰";
    }
    if (transitionId === "transition5") {
      return "😰";
    }
    if (transitionId === "transition6") {
      return "☁️";
    }
    return "🎯";
  };

  return (
    <IconContainer>
      <EmojiIcon>{getIcon()}</EmojiIcon>
    </IconContainer>
  );
};
