import { useCallback } from "react";
import { InteractionManager } from "react-native";

interface INavigationPerformance {
  runAfterInteractions: (callback: () => void) => void;
}

export const useNavigationPerformance = (): INavigationPerformance => {
  const runAfterInteractions = useCallback((callback: () => void) => {
    InteractionManager.runAfterInteractions(() => {
      callback();
    });
  }, []);

  return {
    runAfterInteractions,
  };
};
