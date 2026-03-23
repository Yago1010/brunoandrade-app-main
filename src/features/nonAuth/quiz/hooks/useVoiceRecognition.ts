import Voice from "@react-native-voice/voice";
import { useCallback, useEffect, useRef, useState } from "react";

import { useI18n } from "../../../../shared/i18n";
import { useQuizState } from "../store/quizState";
import type { IQuizData } from "../types/steps";
import {
  MAX_TRANSCRIPTION_CHARACTERS,
  VoiceRecordingState,
  VoiceInputMode,
} from "../types/voice";
import type { IVoiceState, IVoiceActions } from "../types/voice";

interface IUseVoiceRecognitionProps {
  handleDataUpdate: (value: string, dataKey: keyof IQuizData) => void;
  currentValue: string;
  dataKey: keyof IQuizData;
  stepId: string;
}

export const useVoiceRecognition = ({
  handleDataUpdate,
  currentValue,
  dataKey,
  stepId,
}: IUseVoiceRecognitionProps): IVoiceState & IVoiceActions => {
  const { currentLanguage } = useI18n();
  const { getAudioStepPreference, setAudioStepPreference } = useQuizState();

  const [state, setState] = useState<IVoiceState>(() => {
    const savedPreference = getAudioStepPreference(stepId);
    return {
      recordingState: VoiceRecordingState.IDLE,
      recordingTime: 0,
      transcribedText: "",
      isRecording: false,
      characterCount: currentValue.length,
      inputMode: savedPreference.inputMode,
    };
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const savedPreference = getAudioStepPreference(stepId);
    setState((prev) => ({
      ...prev,
      inputMode: savedPreference.inputMode,
      characterCount: currentValue.length,
    }));

    if (
      savedPreference.inputMode === VoiceInputMode.TEXT &&
      savedPreference.textContent &&
      !currentValue
    ) {
      handleDataUpdate(savedPreference.textContent, dataKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepId, currentValue, dataKey]);

  useEffect(() => {
    setState((prev) => ({
      ...prev,
      characterCount: currentValue.length,
    }));
  }, [currentValue]);

  const getRecognitionLocale = useCallback(() => {
    switch (currentLanguage) {
      case "pt":
        return "pt-BR";
      case "en":
        return "en-US";
      case "es":
        return "es-ES";
      default:
        return "en-US";
    }
  }, [currentLanguage]);

  const updateTimer = useCallback(() => {
    if (startTimeRef.current) {
      const elapsedTime = Date.now() - startTimeRef.current;
      setState((prev) => ({ ...prev, recordingTime: elapsedTime }));
    }
  }, []);

  const startTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    startTimeRef.current = null;

    startTimeRef.current = Date.now();
    timerRef.current = setInterval(updateTimer, 100);
  }, [updateTimer]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    startTimeRef.current = null;
  }, []);

  const initializeVoiceRecognition = useCallback(async () => {
    try {
      Voice.onSpeechStart = () => {};
      Voice.onSpeechEnd = () => {};
      Voice.onSpeechError = () => {};
      Voice.onSpeechResults = (event) => {
        if (event.value && event.value.length > 0) {
          const text = event.value[0];
          handleDataUpdate(text, dataKey);
          setState((prev) => ({
            ...prev,
            transcribedText: text,
          }));
        }
      };

      await Voice.destroy();
      await Voice.start(getRecognitionLocale());
      return true;
    } catch (error) {
      return false;
    }
  }, [getRecognitionLocale, handleDataUpdate, dataKey]);

  const startRecording = useCallback(async (): Promise<boolean> => {
    setState((prev) => ({
      ...prev,
      recordingState: VoiceRecordingState.RECORDING,
      isRecording: true,
    }));

    await initializeVoiceRecognition();
    startTimer();
    return true;
  }, [initializeVoiceRecognition, startTimer]);

  const stopRecording = useCallback(async (): Promise<{
    text: string;
    cancelled: boolean;
  }> => {
    stopTimer();

    if (state.recordingState !== VoiceRecordingState.RECORDING) {
      return { text: currentValue, cancelled: true };
    }

    await Voice.stop();
    await Voice.destroy();

    setState((prev) => ({
      ...prev,
      recordingState: VoiceRecordingState.IDLE,
      isRecording: false,
    }));

    return { text: currentValue, cancelled: false };
  }, [state.recordingState, currentValue, stopTimer]);

  const toggleInputMode = useCallback((): void => {
    if (state.isRecording) {
      stopRecording();
    }

    const newMode =
      state.inputMode === VoiceInputMode.AUDIO
        ? VoiceInputMode.TEXT
        : VoiceInputMode.AUDIO;

    if (state.inputMode === VoiceInputMode.TEXT) {
      setAudioStepPreference(stepId, VoiceInputMode.TEXT, currentValue);
    }

    const savedPreference = getAudioStepPreference(stepId);

    if (newMode === VoiceInputMode.TEXT && savedPreference.textContent) {
      handleDataUpdate(savedPreference.textContent, dataKey);
    } else if (newMode === VoiceInputMode.AUDIO) {
      handleDataUpdate("", dataKey);
    }

    setAudioStepPreference(stepId, newMode);

    setState((prev) => ({
      ...prev,
      inputMode: newMode,
      characterCount:
        newMode === VoiceInputMode.TEXT
          ? savedPreference.textContent.length
          : 0,
      transcribedText: "",
    }));
  }, [
    state.isRecording,
    state.inputMode,
    stopRecording,
    stepId,
    currentValue,
    setAudioStepPreference,
    getAudioStepPreference,
    handleDataUpdate,
    dataKey,
  ]);

  const resetState = useCallback((): void => {
    const savedPreference = getAudioStepPreference(stepId);
    setState({
      recordingState: VoiceRecordingState.IDLE,
      recordingTime: 0,
      transcribedText: "",
      isRecording: false,
      characterCount: 0,
      inputMode: savedPreference.inputMode,
    });
  }, [getAudioStepPreference, stepId]);

  const formatTime = useCallback((ms: number): string => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, []);

  useEffect(() => {
    if (
      currentValue.length >= MAX_TRANSCRIPTION_CHARACTERS &&
      state.isRecording
    ) {
      stopRecording();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentValue.length, state.isRecording]);

  useEffect(() => {
    if (state.inputMode === VoiceInputMode.TEXT && currentValue) {
      setAudioStepPreference(stepId, VoiceInputMode.TEXT, currentValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentValue, state.inputMode, stepId]);

  useEffect(() => {
    return () => {
      stopTimer();
      Voice.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    ...state,
    startRecording,
    stopRecording,
    resetState,
    formatTime,
    toggleInputMode,
  };
};
