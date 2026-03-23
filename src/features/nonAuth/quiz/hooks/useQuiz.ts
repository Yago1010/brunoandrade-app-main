import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import * as Notifications from "expo-notifications";
import { useState, useEffect } from "react";

import type { NonAuthStackParamList } from "../../../../app/navigation/navigationTypes";
import { useNotifications } from "../../../../shared/hooks/useNotifications";
import { useScreenTimePermissions } from "../../../../shared/hooks/useScreenTimePermissions";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { QUIZ_STEPS } from "../steps";
import { useQuizState } from "../store/quizState";
import { MAX_TRANSCRIPTION_CHARACTERS } from "../types/voice";

import { generateYearsArray } from "./useQuizDatePicker";
import { useQuizStep } from "./useQuizStep";
import { useVoiceRecognition } from "./useVoiceRecognition";

type QuizNavigationProp = StackNavigationProp<NonAuthStackParamList>;

export const useQuiz = () => {
  const { t } = useI18n();
  const navigation = useNavigation<QuizNavigationProp>();
  const { isAuthenticated } = useAuthState();
  const { data, resetQuiz, syncTotalSteps } = useQuizState();
  const step = useQuizStep();
  const { requestPermission: requestScreenTimePermission } =
    useScreenTimePermissions();
  const { requestPermissions: requestNotificationPermission } =
    useNotifications();
  const voice = useVoiceRecognition({
    handleDataUpdate: step.handleDataUpdate,
    currentValue: step.currentValue as string,
    dataKey: step.currentStepData.dataKey,
    stepId: step.currentStepData.id,
  });
  const [isLoading] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const yearsArray = generateYearsArray(1930, 2015);

  useEffect(() => {
    syncTotalSteps();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const characterCount = (step.currentValue as string).length;

  const handleInputChange = (text: string) => {
    step.updateInputValue(text);
    step.handleDataUpdate(text, step.currentStepData.dataKey);
  };

  const handleNext = async (
    onNavigateToAuth: () => void,
    providedValue?: string
  ) => {
    if (isNavigating) {
      return;
    }

    setIsNavigating(true);

    try {
      if (step.currentStepData.id === "notificationPermission") {
        try {
          if (requestNotificationPermission) {
            await requestNotificationPermission();
          } else {
            const { status } = await Notifications.getPermissionsAsync();
            if (status !== "granted") {
              await Notifications.requestPermissionsAsync();
            }
          }
        } catch {
          //Silently fail
        }
        if (step.currentStep === step.totalSteps - 1) {
          await step.syncStepExit();
          onNavigateToAuth();
        } else {
          step.syncStepExit();
          step.goToNextStep();
        }
        setIsNavigating(false);
        return;
      }

      if (step.currentStepData.id === "screenTimePermissionImage") {
        try {
          await requestScreenTimePermission();
        } catch {
          //Silently fail
        }
        if (step.currentStep === step.totalSteps - 1) {
          await step.syncStepExit();
          onNavigateToAuth();
        } else {
          step.syncStepExit();
          step.goToNextStep();
        }
        setIsNavigating(false);
        return;
      }

      if (step.currentStepData.id === "email") {
        if (!step.inputValue || step.inputValue.trim() === "") {
          setIsNavigating(false);
          return;
        }

        if (step.currentStep === step.totalSteps - 1) {
          await step.syncStepExit();
          if (isAuthenticated) {
            onNavigateToAuth();
          } else {
            step.goToPreviousStep();
          }
        } else {
          step.syncStepExit();
          step.goToNextStep();
        }
        setIsNavigating(false);
        return;
      }

      if (step.currentStepData.type === "singleSelect" && providedValue) {
        const isValid = step.currentStepData.validation(providedValue);
        if (!isValid) {
          setIsNavigating(false);
          return;
        }
      } else if (!step.isValidInput) {
        setIsNavigating(false);
        return;
      }

      if (voice.isRecording) {
        await voice.stopRecording();
      }

      if (step.currentStep === step.totalSteps - 1) {
        await step.syncStepExit();
        if (isAuthenticated) {
          onNavigateToAuth();
        } else {
          step.goToPreviousStep();
        }
      } else {
        step.syncStepExit();
        step.goToNextStep();
      }
    } finally {
      setIsNavigating(false);
    }
  };

  const handleBack = () => {
    if (step.currentStep === 0) {
      resetQuiz();
      navigation.replace("Welcome");
    } else if (
      step.currentStep === 1 &&
      data.name &&
      typeof data.name === "string" &&
      data.name.trim().length >= 2
    ) {
      resetQuiz();
      navigation.replace("Welcome");
    } else {
      step.goToPreviousStep();
    }
  };

  const handleGoToPrePaywall2 = () => {
    const prePaywallIndex = QUIZ_STEPS.findIndex((s) => s.id === "prePaywall");

    if (prePaywallIndex >= 0) {
      const { setCurrentStep } = useQuizState.getState();
      setCurrentStep(prePaywallIndex);
    } else {
      step.goToPreviousStep();
    }
  };

  const handleSingleSelect = (value: string) => {
    step.handleDataUpdate(value, step.currentStepData.dataKey);
  };

  const handleMultiSelect = (values: string[]) => {
    step.handleDataUpdate(values, step.currentStepData.dataKey);
  };

  const handleAudioToggle = async () => {
    if (voice.isRecording) {
      await voice.stopRecording();
    } else {
      await voice.startRecording();
    }
  };

  const handleTextChange = (text: string) => {
    const limitedText =
      text.length > MAX_TRANSCRIPTION_CHARACTERS
        ? text.substring(0, MAX_TRANSCRIPTION_CHARACTERS)
        : text;

    step.handleDataUpdate(limitedText, step.currentStepData.dataKey);
  };

  const handleToggleMode = () => {
    voice.toggleInputMode();
  };

  const getTransitionContent = () => {
    const stepData = step.currentStepData;
    const userName = t("quiz.defaultYou");

    if (stepData.prefix && stepData.suffix) {
      return t(stepData.prefix) + userName + t(stepData.suffix);
    }

    return t(stepData.title);
  };

  const getNameForTransition = () => {
    const name = data.name;
    return name && name.trim() !== "" ? name : t("quiz.defaultYou");
  };

  const handleEmailSkip = async (onNavigateToAuth: () => void) => {
    step.handleDataUpdate("", "email");

    if (step.currentStep === step.totalSteps - 1) {
      await step.syncStepExit();
      onNavigateToAuth();
    } else {
      step.syncStepExit();
      step.goToNextStep();
    }
  };

  return {
    t,
    isLoading,
    isNavigating,
    currentStep: step.currentStep,
    totalSteps: step.totalSteps,
    inputValue: step.inputValue,
    currentStepData: step.currentStepData,
    currentValue: step.currentValue,
    isValidInput: step.isValidInput,
    quizData: data,
    yearsArray,
    characterCount,
    inputMode: voice.inputMode,
    isRecording: voice.isRecording,
    recordingTime: voice.recordingTime,
    formatTime: voice.formatTime,
    getTransitionContent,
    getNameForTransition,
    handleBack,
    handleNext,
    handleInputChange,
    handleSingleSelect,
    handleMultiSelect,
    handleAudioToggle,
    handleTextChange,
    handleToggleMode,
    handleEmailSkip,
    handleDataUpdate: step.handleDataUpdate,
    handleGoToPrePaywall2,
  };
};
