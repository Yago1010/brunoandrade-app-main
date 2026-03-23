import type { IQuizStep } from "../types/steps";

const alwaysValid = (): boolean => true;

export const notificationPermissionSteps: IQuizStep[] = [
  {
    id: "notificationPermission",
    title: "quiz.steps.notificationPermission.title",
    placeholder: "",
    dataKey: "name",
    validation: alwaysValid,
    type: "info",
  },
];

