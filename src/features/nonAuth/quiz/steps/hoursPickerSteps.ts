import type { IQuizStep } from "../types/steps";

const isValidHours = (value: string | string[] | undefined): boolean => {
  if (typeof value !== "string") return false;
  const hours = parseInt(value);
  return !isNaN(hours) && hours >= 0 && hours <= 168;
};

export const hoursPickerSteps: IQuizStep[] = [
  {
    id: "weeklyDistractionHours",
    title: "quiz.steps.weeklyDistractionHours.title",
    placeholder: "quiz.steps.weeklyDistractionHours.placeholder",
    subtitle: "quiz.steps.weeklyDistractionHours.subtitle",
    dataKey: "weeklyDistractionHours",
    validation: isValidHours,
    type: "hoursPicker",
  },
];
