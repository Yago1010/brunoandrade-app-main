import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const currentEvaluationSteps: IQuizStep[] = [
  {
    id: "currentEvaluation",
    title: "quiz.steps.currentEvaluation.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
    buttonText: "quiz.steps.currentEvaluation.button",
  },
];
