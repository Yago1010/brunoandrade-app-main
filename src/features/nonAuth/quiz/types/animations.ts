export type QuizAnimationDirection = "next" | "back";

export type QuizAnimationType = "slide" | "fade" | "scale" | "cascade";

export interface IQuizElementAnimation {
  type: QuizAnimationType;
  duration: number;
  delay: number;
  springConfig?: {
    damping: number;
    stiffness: number;
  };
}

export interface IQuizAnimationConfig {
  screenTransition: {
    duration: number;
    slideDistance: number;
    springConfig: {
      damping: number;
      stiffness: number;
    };
  };
  elementEntrance: {
    duration: number;
    cascadeDelay: number;
    scaleFrom: number;
    scaleTo: number;
    springConfig: {
      damping: number;
      stiffness: number;
    };
  };
  hapticFeedback: {
    stepAdvance: boolean;
    optionSelect: boolean;
    validation: boolean;
  };
}
