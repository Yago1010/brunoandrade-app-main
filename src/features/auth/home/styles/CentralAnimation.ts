import { Dimensions } from "react-native";
import { TouchableOpacity, View } from "react-native";
import styled from "styled-components";

const { width, height } = Dimensions.get("window");

export const AnimationContainer = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const TouchableContainer = styled(TouchableOpacity)`
  align-items: center;
  justify-content: center;
`;

export const animationStyle = {
  width: width * 0.7,
  height: height * 0.4,
};
