import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const analysisSteps: IQuizStep[] = [
  {
    id: "analysis",
    title: "quiz.steps.analysis.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
  },
];
