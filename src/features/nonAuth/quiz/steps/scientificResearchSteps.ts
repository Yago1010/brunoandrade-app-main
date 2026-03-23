import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const scientificResearchSteps: IQuizStep[] = [
  {
    id: "scientificResearch",
    title: "quiz.steps.scientificResearch.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
  },
];

