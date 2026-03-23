import * as Haptics from "expo-haptics";
import { useCallback, useRef, useState } from "react";
import { Animated } from "react-native";

export const useQuizAnimations = () => {
  const screenFadeAnim = useRef(new Animated.Value(1)).current;
  const screenSlideAnim = useRef(new Animated.Value(0)).current;
  const contentFadeAnim = useRef(new Animated.Value(1)).current;
  const [animationPhase, setAnimationPhase] = useState<
    "idle" | "transitioning" | "ready"
  >("idle");

  const triggerHaptic = useCallback(
    async (
      type:
        | "light"
        | "medium"
        | "heavy"
        | "selection"
        | "success"
        | "warning"
        | "error"
    ) => {
      try {
        switch (type) {
          case "light":
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            break;
          case "medium":
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            break;
          case "heavy":
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            break;
          case "selection":
            await Haptics.selectionAsync();
            break;
          case "success":
            await Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Success
            );
            break;
          case "warning":
            await Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Warning
            );
            break;
          case "error":
            await Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Error
            );
            break;
        }
      } catch (error) {
        //Silently fail
      }
    },
    []
  );

  const animateScreenTransition = useCallback(
    (direction: "next" | "back", onComplete?: () => void) => {
      setAnimationPhase("transitioning");

      Animated.sequence([
        Animated.parallel([
          Animated.timing(screenFadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(screenSlideAnim, {
            toValue: direction === "next" ? -100 : 100,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(100),
        Animated.parallel([
          Animated.timing(screenFadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.spring(screenSlideAnim, {
            toValue: 0,
            friction: 8,
            tension: 20,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => {
        setAnimationPhase("ready");
        if (onComplete) onComplete();
      });
    },
    [screenFadeAnim, screenSlideAnim]
  );

  const animateIn = useCallback(() => {
    setAnimationPhase("transitioning");
    screenFadeAnim.setValue(0);
    screenSlideAnim.setValue(50);

    Animated.parallel([
      Animated.timing(screenFadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(screenSlideAnim, {
        toValue: 0,
        friction: 8,
        tension: 20,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setAnimationPhase("ready");
    });
  }, [screenFadeAnim, screenSlideAnim]);

  const createElementAnimation = useCallback((index: number = 0) => {
    const elementFadeAnim = new Animated.Value(0);
    const elementScaleAnim = new Animated.Value(0.95);

    return {
      fadeAnim: elementFadeAnim,
      scaleAnim: elementScaleAnim,
      startAnimation: () => {
        Animated.parallel([
          Animated.timing(elementFadeAnim, {
            toValue: 1,
            duration: 600,
            delay: index * 120,
            useNativeDriver: true,
          }),
          Animated.spring(elementScaleAnim, {
            toValue: 1,
            friction: 8,
            tension: 20,
            delay: index * 120,
            useNativeDriver: true,
          }),
        ]).start();
      },
    };
  }, []);

  const getElementAnimationStyle = (
    scaleAnim: Animated.Value,
    opacityAnim: Animated.Value
  ) => ({
    transform: [{ scale: scaleAnim }],
    opacity: opacityAnim,
  });

  const screenTransitionStyle = {
    opacity: screenFadeAnim,
    transform: [{ translateX: screenSlideAnim }],
  };

  const contentAnimationStyle = {
    opacity: contentFadeAnim,
  };

  return {
    triggerHaptic,
    createElementAnimation,
    getElementAnimationStyle,
    screenTransitionStyle,
    contentAnimationStyle,
    animateIn,
    animateScreenTransition,
    animationPhase,
    screenFadeAnim,
    screenSlideAnim,
  };
};
