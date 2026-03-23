import { useEffect, useRef, useCallback } from "react";

interface IUseQuizTimer {
  getStepTime: () => number;
  getTotalTime: () => number;
  resetStepTimer: () => void;
}

export const useQuizTimer = (): IUseQuizTimer => {
  const stepStartTimeRef = useRef<number | null>(null);
  const totalStartTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!totalStartTimeRef.current) {
      totalStartTimeRef.current = Date.now();
    }
    if (!stepStartTimeRef.current) {
      stepStartTimeRef.current = Date.now();
    }
  }, []);

  const getStepTime = useCallback((): number => {
    if (!stepStartTimeRef.current) return 0;
    return Math.floor((Date.now() - stepStartTimeRef.current) / 1000);
  }, []);

  const getTotalTime = useCallback((): number => {
    if (!totalStartTimeRef.current) return 0;
    return Math.floor((Date.now() - totalStartTimeRef.current) / 1000);
  }, []);

  const resetStepTimer = useCallback(() => {
    stepStartTimeRef.current = Date.now();
  }, []);

  return {
    getStepTime,
    getTotalTime,
    resetStepTimer,
  };
};
