import type { IQuizStep } from "../types/steps";

const isValidSelection = (value: string | string[] | undefined): boolean => {
  if (!Array.isArray(value)) return false;
  return value.length > 0;
};

export const multiSelectSteps: IQuizStep[] = [
  {
    id: "goals",
    title: "quiz.steps.goals.title",
    placeholder: "quiz.steps.goals.placeholder",
    subtitle: "quiz.steps.goals.subtitle",
    dataKey: "goals",
    validation: isValidSelection,
    type: "multiSelect",
    options: [
      "buyCar",
      "getInShape",
      "buildCareer",
      "findLove",
      "buyHouse",
      "makeFamilyProud",
    ],
  },
];
