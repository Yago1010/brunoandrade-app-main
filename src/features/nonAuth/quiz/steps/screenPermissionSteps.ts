import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const screenPermissionSteps: IQuizStep[] = [
  {
    id: "screenTimePermissionImage",
    title: "quiz.steps.screenTimePermissionImage.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
  },
];

