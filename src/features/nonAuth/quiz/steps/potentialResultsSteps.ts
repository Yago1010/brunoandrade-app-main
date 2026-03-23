import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const potentialResultsSteps: IQuizStep[] = [
  {
    id: "potentialResults",
    title: "quiz.steps.potentialResults.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
    buttonText: "quiz.steps.potentialResults.button",
  },
];

