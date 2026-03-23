import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const challengeAcceptanceSteps: IQuizStep[] = [
  {
    id: "challengeAcceptance",
    title: "quiz.steps.challengeAcceptance.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "textHighlight",
    buttonText: "quiz.steps.challengeAcceptance.button",
  },
];

