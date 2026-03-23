import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const prePaywallSteps: IQuizStep[] = [
  {
    id: "prePaywall",
    title: "quiz.steps.prePaywall1.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
    buttonText: "quiz.steps.prePaywall1.button",
  },
];
