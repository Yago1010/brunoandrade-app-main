import { useQuizState } from "../../quiz/store/quizState";
import type { IUseAuthNavigation } from "../types";

export const useAuthNavigation = (
  onNavigateToWelcome: () => void
): IUseAuthNavigation => {
  const { resetQuiz } = useQuizState();

  const handleNavigateBack = () => {
    resetQuiz();
    onNavigateToWelcome();
  };

  return {
    handleNavigateBack,
  };
};
