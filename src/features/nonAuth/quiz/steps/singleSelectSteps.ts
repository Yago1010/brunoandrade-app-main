import type { IQuizStep } from "../types/steps";

const isValidSingleSelection = (
  value: string | string[] | undefined
): boolean => {
  if (typeof value !== "string") return false;
  return value.trim().length > 0;
};

const isValidAge = (value: string | string[] | undefined): boolean => {
  if (typeof value !== "string") return false;
  const age = parseInt(value);
  return !isNaN(age) && age >= 13 && age <= 100;
};

export const singleSelectSteps: IQuizStep[] = [
  {
    id: "gender",
    title: "quiz.steps.gender.title",
    placeholder: "quiz.steps.gender.placeholder",
    dataKey: "gender",
    validation: isValidSingleSelection,
    type: "singleSelect",
    options: ["male", "female", "other"],
  },
  {
    id: "lifeDescription",
    title: "quiz.steps.lifeDescription.title",
    placeholder: "quiz.steps.lifeDescription.placeholder",
    dataKey: "lifeDescription",
    validation: isValidSingleSelection,
    type: "singleSelect",
    options: [
      "fullySatisfied",
      "goodAndImproving",
      "moreOrLess",
      "oftenSad",
      "needHelp",
    ],
  },
  {
    id: "mainReason",
    title: "quiz.steps.mainReason.title",
    placeholder: "quiz.steps.mainReason.placeholder",
    dataKey: "mainReason",
    validation: isValidSingleSelection,
    type: "singleSelect",
    options: [
      "lackMotivation",
      "improveCareer",
      "overcomePorn",
      "gainMuscle",
      "becomeImpressive",
    ],
  },
  {
    id: "age",
    title: "quiz.steps.age.title",
    placeholder: "quiz.steps.age.placeholder",
    dataKey: "age",
    validation: isValidAge,
    type: "agePicker",
  },
  {
    id: "occupation",
    title: "quiz.steps.occupation.title",
    placeholder: "quiz.steps.occupation.placeholder",
    dataKey: "occupation",
    validation: isValidSingleSelection,
    type: "singleSelect",
    options: [
      "highSchool",
      "college",
      "postGrad",
      "softwareDev",
      "ceoFounder",
      "remoteWorker",
      "financeOps",
      "artContent",
      "other",
    ],
  },
  {
    id: "lastTimeProtagonist",
    title: "quiz.steps.lastTimeProtagonist.title",
    placeholder: "quiz.steps.lastTimeProtagonist.placeholder",
    dataKey: "lastTimeProtagonist",
    validation: isValidSingleSelection,
    type: "singleSelect",
    options: ["onlyToday", "fewWeeksAgo", "fewMonthsAgo", "soLongDontRemember"],
  },
  {
    id: "dailyMotivation",
    title: "quiz.steps.dailyMotivation.title",
    placeholder: "quiz.steps.dailyMotivation.placeholder",
    dataKey: "dailyMotivation",
    validation: isValidSingleSelection,
    type: "singleSelect",
    options: [
      "earnMoney",
      "avoidBeingFired",
      "supportFamily",
      "achieveGoals",
      "noneOfTheAbove",
    ],
  },
  {
    id: "harmfulHabits",
    title: "quiz.steps.harmfulHabits.title",
    placeholder: "quiz.steps.harmfulHabits.placeholder",
    dataKey: "harmfulHabits",
    validation: isValidSingleSelection,
    type: "singleSelect",
    options: ["smoking", "masturbation", "alcohol", "drugs", "noneOfTheAbove"],
  },
];
