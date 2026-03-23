import type {
  StackNavigationOptions,
  StackCardInterpolationProps,
} from "@react-navigation/stack";

export const directionalCardStyleInterpolator = ({
  current,
  layouts,
}: StackCardInterpolationProps) => {
  return {
    cardStyle: {
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.width, 0],
          }),
        },
      ],
    },
  };
};

export const rewardsCardStyleInterpolator = ({
  current,
  layouts,
}: StackCardInterpolationProps) => {
  return {
    cardStyle: {
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [-layouts.screen.width, 0],
          }),
        },
      ],
    },
  };
};

export const cardStyleInterpolator = ({
  current,
  layouts,
}: StackCardInterpolationProps) => ({
  cardStyle: {
    transform: [
      {
        translateX: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [layouts.screen.width, 0],
        }),
      },
    ],
  },
});

export const fadeStyleInterpolator = ({
  current,
}: StackCardInterpolationProps) => ({
  cardStyle: {
    opacity: current.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    }),
  },
});

export const commonScreenOptions: StackNavigationOptions = {
  headerShown: false,
  cardStyle: { backgroundColor: "#F5FAFD" },
  gestureEnabled: true,
  gestureDirection: "horizontal",
  cardStyleInterpolator: fadeStyleInterpolator,
};

export const authScreenOptions: StackNavigationOptions = {
  headerShown: false,
  cardStyle: { backgroundColor: "#F5FAFD" },
  gestureEnabled: true,
  gestureDirection: "horizontal",
  cardStyleInterpolator: fadeStyleInterpolator,
  transitionSpec: {
    open: {
      animation: "timing",
      config: {
        duration: 150,
      },
    },
    close: {
      animation: "timing",
      config: {
        duration: 150,
      },
    },
  },
};
