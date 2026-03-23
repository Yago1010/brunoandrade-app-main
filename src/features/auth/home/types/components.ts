import type LottieView from "lottie-react-native";
import type { SharedValue } from "react-native-reanimated";

export interface ICentralAnimationState {
  isAnimating: boolean;
  scale: SharedValue<number>;
}

export interface ICentralAnimationHookReturn {
  animationRef: React.RefObject<LottieView>;
  isAnimating: boolean;
  scale: SharedValue<number>;
  startPulseAnimation: () => void;
  stopPulseAnimation: () => void;
  animatedStyle: Record<string, unknown>;
}
