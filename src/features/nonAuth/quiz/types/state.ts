import type { IQuizData } from "./steps";
import type { VoiceInputMode } from "./voice";

export interface IQuizState {
  currentStep: number;
  totalSteps: number;
  isLoading: boolean;
  data: IQuizData;
  audioStepPreferences: Record<string, IAudioStepPreference>;
  quizStartTime: number | null;
  resetQuiz: () => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  setCurrentStep: (step: number) => void;
  setData: (key: keyof IQuizData, value: string | string[]) => void;
  setAudioStepPreference: (
    stepId: string,
    mode: VoiceInputMode,
    textContent?: string
  ) => void;
  getAudioStepPreference: (stepId: string) => IAudioStepPreference;
  syncTotalSteps: () => void;
  setQuizStartTime: (time: number) => void;
  getQuizTotalTimeInSeconds: () => number;
}

export interface IAudioStepPreference {
  inputMode: VoiceInputMode;
  textContent: string;
}
