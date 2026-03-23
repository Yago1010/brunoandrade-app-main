import { create } from "zustand";
import { persist } from "zustand/middleware";

import { zustandMMKVAdapter } from "../../../../app/config/mmkv";
import { TOTAL_STEPS, QUIZ_STEPS } from "../steps";
import type { IQuizState, IQuizData } from "../types";
import { VoiceInputMode } from "../types/voice";

const shouldShowStep = (
  _stepId: string,
  _quizData: IQuizData,
  _t: (key: string) => string
): boolean => {
  return true;
};

const getNextValidStep = (
  currentStep: number,
  quizData: IQuizData,
  t: (key: string) => string
): number => {
  for (let i = currentStep + 1; i < QUIZ_STEPS.length; i++) {
    const nextStep = QUIZ_STEPS[i];
    if (shouldShowStep(nextStep.id, quizData, t)) {
      return i;
    }
  }
  return currentStep;
};

const getPreviousValidStep = (
  currentStep: number,
  quizData: IQuizData,
  t: (key: string) => string
): number => {
  for (let i = currentStep - 1; i >= 0; i--) {
    const previousStep = QUIZ_STEPS[i];
    if (shouldShowStep(previousStep.id, quizData, t)) {
      return i;
    }
  }
  return currentStep;
};

export const useQuizState = create<IQuizState>()(
  persist(
    (set, get) => ({
      currentStep: 0,
      totalSteps: TOTAL_STEPS,
      isLoading: false,
      audioStepPreferences: {},
      quizStartTime: null,
      data: {
        name: "",
        gender: "",
        lifeDescription: "",
        mainReason: "",
        challengeLevel: "",
        challengeDuration: "",
        wallpaper: "",
        lastTimeProtagonist: "",
        dailyMotivation: "",
        harmfulHabits: "",
        goals: [],
        weeklyDistractionHours: "",
        age: "",
        occupation: "",
      },
      resetQuiz: () => {
        set({
          currentStep: 0,
          totalSteps: TOTAL_STEPS,
          isLoading: false,
          audioStepPreferences: {},
          quizStartTime: Date.now(),
          data: {
            name: "",
            gender: "",
            lifeDescription: "",
            mainReason: "",
            challengeLevel: "",
            challengeDuration: "",
            wallpaper: "",
            lastTimeProtagonist: "",
            dailyMotivation: "",
            harmfulHabits: "",
            goals: [],
            weeklyDistractionHours: "",
            age: "",
            occupation: "",
          },
        });
      },
      goToNextStep: () => {
        const state = get();
        const nextStep = getNextValidStep(
          state.currentStep,
          state.data,
          (key: string) => key
        );
        set({ currentStep: nextStep });
      },
      goToPreviousStep: () => {
        const state = get();
        const previousStep = getPreviousValidStep(
          state.currentStep,
          state.data,
          (key: string) => key
        );
        set({ currentStep: previousStep });
      },
      setCurrentStep: (step: number) => {
        set({ currentStep: step });
      },
      setData: (key: keyof IQuizData, value: string | string[]) => {
        const state = get();
        set({
          data: {
            ...state.data,
            [key]: value,
          },
        });
      },
      setAudioStepPreference: (
        stepId: string,
        mode: VoiceInputMode,
        textContent?: string
      ) => {
        const state = get();
        set({
          audioStepPreferences: {
            ...state.audioStepPreferences,
            [stepId]: {
              inputMode: mode,
              textContent: textContent || "",
            },
          },
        });
      },
      getAudioStepPreference: (stepId: string) => {
        const state = get();
        return (
          state.audioStepPreferences[stepId] || {
            inputMode: VoiceInputMode.AUDIO,
            textContent: "",
          }
        );
      },
      syncTotalSteps: () => {
        set({ totalSteps: TOTAL_STEPS });
      },
      setQuizStartTime: (time: number) => {
        set({ quizStartTime: time });
      },
      getQuizTotalTimeInSeconds: () => {
        const { quizStartTime } = get();
        if (!quizStartTime) return 0;
        return Math.floor((Date.now() - quizStartTime) / 1000);
      },
    }),
    {
      name: "quiz-state",
      storage: zustandMMKVAdapter,
    }
  )
);
