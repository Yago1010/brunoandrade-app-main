import { useCallback, useState, useEffect, useMemo, useRef } from "react";

import { QUIZ_STEPS } from "../steps";
import { useQuizState } from "../store/quizState";
import type { IQuizData } from "../types/steps";

import { useQuizTimer } from "./useQuizTimer";

const STEP_ID_TO_NAME: Record<string, string> = {
  gender: "gender",
  habitsToChange: "habitsToChange",
  age: "age",
  occupation: "occupation",
};

export const useQuizStep = () => {
  const {
    currentStep,
    totalSteps,
    data,
    setData,
    goToNextStep,
    goToPreviousStep,
  } = useQuizState();
  const [inputValue, setInputValue] = useState("");
  const { getTotalTime, resetStepTimer } = useQuizTimer();

  const currentStepData = QUIZ_STEPS[currentStep];

  const dataValue = data[currentStepData.dataKey];
  const currentValue = useMemo(() => {
    const rawValue = dataValue;
    if (currentStepData.type === "multiSelect") {
      return Array.isArray(rawValue) ? rawValue : [];
    }
    return rawValue || "";
  }, [dataValue, currentStepData.type]);

  const prevValueRef = useRef<string | string[]>(currentValue);
  const prevStepRef = useRef<number>(currentStep);

  const syncStepExit = useCallback(async () => {
    //Silently fail
  }, []);

  const manualSync = useCallback(
    async (
      _data: Record<string, string | boolean | number | string[]>,
      _isFinished = false,
      _totalTime?: number
    ) => {
      //Silently fail
    },
    []
  );

  const syncQuizCompletion = useCallback(
    async (
      _finalData: Record<string, string | boolean | number | string[]>
    ) => {
      //Silently fail
    },
    []
  );

  const isValidInput = currentStepData.validation(
    currentStepData.type === "singleSelect" ||
      currentStepData.type === "multiSelect" ||
      currentStepData.type === "audio" ||
      currentStepData.type === "agePicker" ||
      currentStepData.type === "hoursPicker" ||
      currentStepData.type === "info" ||
      currentStepData.type === "results"
      ? currentValue
      : inputValue
  );

  useEffect(() => {
    const stepChanged = currentStep !== prevStepRef.current;

    if (stepChanged) {
      setInputValue(typeof currentValue === "string" ? currentValue : "");
      resetStepTimer();
      prevStepRef.current = currentStep;
      prevValueRef.current = currentValue;
      return;
    }

    const valueChanged =
      typeof currentValue === "string"
        ? currentValue !== prevValueRef.current
        : JSON.stringify(currentValue) !==
          JSON.stringify(prevValueRef.current);

    if (valueChanged) {
      setInputValue(typeof currentValue === "string" ? currentValue : "");
      prevValueRef.current = currentValue;
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  const updateInputValue = useCallback((value: string) => {
    setInputValue(value);
  }, []);

  const handleDataUpdate = useCallback(
    (value: string | string[], dataKey: keyof IQuizData) => {
      setData(dataKey, value);
    },
    [setData]
  );

  return {
    currentStep,
    totalSteps,
    currentStepData,
    inputValue,
    currentValue,
    isValidInput,
    updateInputValue,
    handleDataUpdate,
    goToNextStep,
    goToPreviousStep,
    syncStepExit,
    manualSync,
    syncQuizCompletion,
    getTotalTime,
  };
};
