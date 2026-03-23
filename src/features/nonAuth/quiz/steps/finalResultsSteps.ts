import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const finalResultsSteps: IQuizStep[] = [
  {
    id: "finalResults",
    title: "quiz.steps.finalResults.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
  },
];

