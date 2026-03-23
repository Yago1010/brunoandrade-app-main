import LottieView from "lottie-react-native";
import { useRef, useEffect, useCallback } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  Easing,
  cancelAnimation,
  useDerivedValue,
  runOnUI,
  EasingFunctionFactory,
} from "react-native-reanimated";

import type { ICentralAnimationHookReturn } from "../types";
import { ConversationState } from "../types/conversation";

type PulsePattern = "conversacao" | "pensamento" | "reflexao" | "empolgacao";

interface PulseStep {
  scale: number;
  duration: number;
  easing: EasingFunctionFactory;
}

interface PatternConfig {
  scaleRange: [number, number];
  easing: EasingFunctionFactory;
  timingPattern: string;
  pauseStyle: string;
  overshootChance: number;
  overshootScale: number;
}

const randomBetween = (min: number, max: number): number => {
  "worklet";
  return Math.random() * (max - min) + min;
};

const generateRandomPulsePattern = (): PulseStep[] => {
  "worklet";
  const TARGET_DURATION = 5000;
  const BUFFER_TIME = 100;
  const AVAILABLE_TIME = TARGET_DURATION - BUFFER_TIME;

  const patterns: PulsePattern[] = [
    "conversacao",
    "pensamento",
    "reflexao",
    "empolgacao",
  ];
  const selectedPattern = patterns[Math.floor(Math.random() * patterns.length)];

  const getPatternConfig = (pattern: PulsePattern): PatternConfig => {
    "worklet";
    switch (pattern) {
      case "conversacao":
        return {
          scaleRange: [1.08, 1.15],
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          timingPattern: "regular",
          pauseStyle: "consistent",
          overshootChance: 0.1,
          overshootScale: 1.17,
        };
      case "pensamento":
        return {
          scaleRange: [1.12, 1.18],
          easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          timingPattern: "burst-pause",
          pauseStyle: "irregular",
          overshootChance: 0.15,
          overshootScale: 1.2,
        };
      case "reflexao":
        return {
          scaleRange: [1.08, 1.2],
          easing: Easing.bezier(0.6, 0, 0.4, 1),
          timingPattern: "crescendo",
          pauseStyle: "progressive",
          overshootChance: 0.2,
          overshootScale: 1.22,
        };
      case "empolgacao":
        return {
          scaleRange: [1.15, 1.2],
          easing: Easing.bezier(0.2, 0, 0.1, 1),
          timingPattern: "burst-heavy",
          pauseStyle: "minimal",
          overshootChance: 0.25,
          overshootScale: 1.22,
        };
    }
  };

  const applyProgressiveScale = (
    baseScale: number,
    progressRatio: number,
    config: PatternConfig
  ): number => {
    "worklet";
    const [, maxScale] = config.scaleRange;

    if (progressRatio < 0.3) {
      return baseScale * 0.9;
    } else if (progressRatio < 0.7) {
      const intensityBoost = 1 + (progressRatio - 0.3) * 0.5;
      return Math.min(baseScale * intensityBoost, maxScale);
    } else {
      return baseScale * 0.95;
    }
  };

  const shouldApplyOvershoot = (config: PatternConfig): boolean => {
    "worklet";
    return Math.random() < config.overshootChance;
  };

  const generateConversacaoPattern = (
    config: PatternConfig,
    numPulses: number
  ): PulseStep[] => {
    "worklet";
    const steps: PulseStep[] = [];
    const [minScale, maxScale] = config.scaleRange;

    for (let i = 0; i < numPulses; i++) {
      const progressRatio = i / (numPulses - 1);
      let scale = randomBetween(minScale, maxScale);

      scale = applyProgressiveScale(scale, progressRatio, config);

      if (shouldApplyOvershoot(config)) {
        scale = config.overshootScale;
      }

      const duration = randomBetween(120, 160);

      steps.push({ scale, duration, easing: config.easing });

      if (i < numPulses - 1) {
        const pauseDuration = randomBetween(80, 120);
        steps.push({
          scale: 1.0,
          duration: pauseDuration,
          easing: config.easing,
        });
      }
    }

    return steps;
  };

  const generatePensamentoPattern = (
    config: PatternConfig,
    numPulses: number
  ): PulseStep[] => {
    "worklet";
    const steps: PulseStep[] = [];
    const [minScale, maxScale] = config.scaleRange;

    for (let i = 0; i < numPulses; i++) {
      const progressRatio = i / (numPulses - 1);
      const isInBurst =
        i < numPulses * 0.4 || (i > numPulses * 0.6 && i < numPulses * 0.8);

      let scale = randomBetween(minScale, maxScale);

      if (isInBurst) {
        scale = scale * 1.1;
      }

      scale = applyProgressiveScale(scale, progressRatio, config);

      if (shouldApplyOvershoot(config)) {
        scale = config.overshootScale;
      }

      const duration = isInBurst
        ? randomBetween(80, 120)
        : randomBetween(140, 180);

      steps.push({ scale, duration, easing: config.easing });

      if (i < numPulses - 1) {
        const pauseDuration = isInBurst
          ? randomBetween(40, 70)
          : randomBetween(150, 250);
        steps.push({
          scale: 1.0,
          duration: pauseDuration,
          easing: config.easing,
        });
      }
    }

    return steps;
  };

  const generateReflexaoPattern = (
    config: PatternConfig,
    numPulses: number
  ): PulseStep[] => {
    "worklet";
    const steps: PulseStep[] = [];
    const [minScale, maxScale] = config.scaleRange;

    for (let i = 0; i < numPulses; i++) {
      const progressRatio = i / (numPulses - 1);
      let scale: number;
      let duration: number;

      if (progressRatio < 0.3) {
        scale = randomBetween(minScale, minScale + 0.02);
        duration = randomBetween(150, 200);
      } else if (progressRatio < 0.7) {
        scale = randomBetween(minScale + 0.02, maxScale);
        duration = randomBetween(100, 140);
      } else {
        scale = randomBetween(minScale, minScale + 0.03);
        duration = randomBetween(130, 170);
      }

      scale = applyProgressiveScale(scale, progressRatio, config);

      if (shouldApplyOvershoot(config)) {
        scale = config.overshootScale;
      }

      steps.push({ scale, duration, easing: config.easing });

      if (i < numPulses - 1) {
        const pauseDuration =
          progressRatio < 0.3
            ? randomBetween(100, 150)
            : progressRatio < 0.7
              ? randomBetween(60, 100)
              : randomBetween(80, 120);
        steps.push({
          scale: 1.0,
          duration: pauseDuration,
          easing: config.easing,
        });
      }
    }

    return steps;
  };

  const generateEmpolgacaoPattern = (
    config: PatternConfig,
    numPulses: number
  ): PulseStep[] => {
    "worklet";
    const steps: PulseStep[] = [];
    const [minScale, maxScale] = config.scaleRange;

    for (let i = 0; i < numPulses; i++) {
      const progressRatio = i / (numPulses - 1);
      let scale = randomBetween(minScale, maxScale);

      scale = applyProgressiveScale(scale, progressRatio, config);

      if (shouldApplyOvershoot(config)) {
        scale = config.overshootScale;
      }

      const duration = randomBetween(80, 120);

      steps.push({ scale, duration, easing: config.easing });

      if (i < numPulses - 1) {
        const pauseDuration = randomBetween(30, 60);
        steps.push({
          scale: 1.0,
          duration: pauseDuration,
          easing: config.easing,
        });
      }
    }

    return steps;
  };

  const config = getPatternConfig(selectedPattern);
  const numPulses = Math.floor(randomBetween(15, 20));

  let patternSteps: PulseStep[] = [];

  switch (selectedPattern) {
    case "conversacao":
      patternSteps = generateConversacaoPattern(config, numPulses);
      break;
    case "pensamento":
      patternSteps = generatePensamentoPattern(config, numPulses);
      break;
    case "reflexao":
      patternSteps = generateReflexaoPattern(config, numPulses);
      break;
    case "empolgacao":
      patternSteps = generateEmpolgacaoPattern(config, numPulses);
      break;
  }

  const totalTime = patternSteps.reduce((sum, step) => sum + step.duration, 0);
  const remainingTime = AVAILABLE_TIME - totalTime;

  if (remainingTime > 0) {
    const timePerStep = remainingTime / patternSteps.length;
    patternSteps.forEach((step) => {
      step.duration += timePerStep;
    });
  } else if (remainingTime < 0) {
    const timeToReduce = Math.abs(remainingTime);
    const reductionPerStep = timeToReduce / patternSteps.length;
    patternSteps.forEach((step) => {
      step.duration = Math.max(50, step.duration - reductionPerStep);
    });
  }

  patternSteps.push({
    scale: 1.0,
    duration: BUFFER_TIME,
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  return patternSteps;
};

export const useCentralAnimation = (
  conversationState?: ConversationState,
  isAISpeaking?: boolean
): ICentralAnimationHookReturn => {
  const animationRef = useRef<LottieView>(null);
  const scale = useSharedValue(1);
  const isAnimating = useSharedValue(false);
  const lastClickTime = useSharedValue(0);

  const DEBOUNCE_TIME = 200;

  const isAnimatingDerived = useDerivedValue(() => {
    return isAnimating.value;
  });

  const performPulseAnimation = () => {
    "worklet";
    const currentTime = Date.now();

    if (currentTime - lastClickTime.value < DEBOUNCE_TIME) {
      return;
    }

    lastClickTime.value = currentTime;

    if (isAnimating.value) {
      cancelAnimation(scale);
      scale.value = 1;
    }

    isAnimating.value = true;

    const pattern = generateRandomPulsePattern();
    const animationSteps = pattern.map((step, index) => {
      if (index === pattern.length - 1) {
        return withTiming(
          step.scale,
          {
            duration: step.duration,
            easing: step.easing,
          },
          () => {
            isAnimating.value = false;
          }
        );
      }
      return withTiming(step.scale, {
        duration: step.duration,
        easing: step.easing,
      });
    });

    scale.value = withSequence(...animationSteps);
  };

  const startPulseAnimation = () => {
    runOnUI(performPulseAnimation)();
  };

  const stopPulseAnimation = useCallback(() => {
    "worklet";
    cancelAnimation(scale);
    scale.value = 1;
    isAnimating.value = false;
  }, [scale, isAnimating]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  }, []);

  const startAnimation = useCallback(() => {
    runOnUI(performPulseAnimation)();
  }, []);

  useEffect(() => {
    return () => {
      runOnUI(stopPulseAnimation)();
    };
  }, [stopPulseAnimation]);

  useEffect(() => {
    if (isAISpeaking) {
      startAnimation();
    } else {
      runOnUI(stopPulseAnimation)();
    }
  }, [isAISpeaking, startAnimation, stopPulseAnimation]);

  return {
    animationRef,
    isAnimating: isAnimatingDerived.value,
    scale,
    startPulseAnimation,
    stopPulseAnimation,
    animatedStyle,
  };
};
