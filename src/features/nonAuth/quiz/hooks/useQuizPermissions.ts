import Voice from "@react-native-voice/voice";
import { useCallback, useEffect, useState } from "react";

import { storage } from "../../../../app/config/mmkv";
import { useAudioPermissions } from "../../../../shared/device";
import type {
  IQuizPermissionState,
  IQuizPermissionActions,
  QuizPermissionStatus,
} from "../types/permissions";

const QUIZ_AUDIO_PERMISSIONS_KEY = "quiz-audio-permissions-requested";
const QUIZ_SPEECH_PERMISSIONS_KEY = "quiz-speech-permissions-requested";

export const useQuizPermissions = (
  currentStep: number = 0
): IQuizPermissionState &
  IQuizPermissionActions & {
    permissionStatus: QuizPermissionStatus;
  } => {
  const audioPermissions = useAudioPermissions();

  const [state, setState] = useState<IQuizPermissionState>({
    isFirstTimeRequest: true,
    shouldShowPermissionModal: false,
    hasRequestedInSession: false,
  });

  const checkIfFirstTimeRequest = useCallback((): boolean => {
    const hasRequested = storage.getBoolean(QUIZ_AUDIO_PERMISSIONS_KEY);
    return !hasRequested;
  }, []);

  const requestSpeechRecognitionPermission =
    useCallback(async (): Promise<boolean> => {
      try {
        await Voice.destroy();
        const isAvailable = await Voice.isAvailable();

        if (isAvailable) {
          return true;
        }

        return false;
      } catch (error) {
        return false;
      }
    }, []);

  const handlePermissionResult = useCallback((granted: boolean): void => {
    if (granted) {
      storage.set(QUIZ_AUDIO_PERMISSIONS_KEY, true);
      setState((prev) => ({
        ...prev,
        isFirstTimeRequest: false,
        shouldShowPermissionModal: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        shouldShowPermissionModal: false,
      }));
    }
  }, []);

  const requestPermissions = useCallback(async (): Promise<void> => {
    if (state.hasRequestedInSession) {
      return;
    }

    setState((prev) => ({ ...prev, hasRequestedInSession: true }));

    const audioGranted = await audioPermissions.requestPermission();

    if (audioGranted) {
      const speechGranted = await requestSpeechRecognitionPermission();
      storage.set(QUIZ_SPEECH_PERMISSIONS_KEY, speechGranted);
    }

    handlePermissionResult(audioGranted);
  }, [
    state.hasRequestedInSession,
    audioPermissions,
    requestSpeechRecognitionPermission,
    handlePermissionResult,
  ]);

  const dismissPermissionModal = useCallback((): void => {
    setState((prev) => ({ ...prev, shouldShowPermissionModal: false }));
  }, []);

  const getPermissionStatus = useCallback((): QuizPermissionStatus => {
    if (audioPermissions.isLoading) {
      return "requesting";
    }

    if (audioPermissions.hasPermission) {
      return "granted";
    }

    if (audioPermissions.isBlocked) {
      return "blocked";
    }

    if (audioPermissions.isDenied) {
      return "denied";
    }

    return "not-requested";
  }, [audioPermissions]);

  useEffect(() => {
    const isFirstTime = checkIfFirstTimeRequest();
    setState((prev) => ({
      ...prev,
      isFirstTimeRequest: isFirstTime,
      shouldShowPermissionModal: isFirstTime,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state.isFirstTimeRequest && currentStep === 0) {
      requestPermissions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.isFirstTimeRequest, currentStep]);

  return {
    ...state,
    permissionStatus: getPermissionStatus(),
    requestPermissions,
    handlePermissionResult,
    dismissPermissionModal,
  };
};
