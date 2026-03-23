import type { IQuizStep } from "../types/steps";

const isValidName = (value: string | string[] | undefined): boolean => {
  if (typeof value !== "string") return false;
  return value.trim().length >= 2;
};

export const inputSteps: IQuizStep[] = [
  {
    id: "name",
    title: "quiz.steps.name.title",
    placeholder: "quiz.steps.name.placeholder",
    dataKey: "name",
    validation: isValidName,
    type: "textInput",
    buttonText: "quiz.steps.name.button",
  },
];
