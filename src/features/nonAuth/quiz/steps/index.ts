import { analysisSteps } from "./analysisSteps";
import { challengeAcceptanceSteps } from "./challengeAcceptanceSteps";
import { currentEvaluationSteps } from "./currentEvaluationSteps";
import { hoursPickerSteps } from "./hoursPickerSteps";
import { inputSteps } from "./inputSteps";
import { multiSelectSteps } from "./multiSelectSteps";
import { notificationPermissionSteps } from "./notificationPermissionSteps";
import { potentialResultsSteps } from "./potentialResultsSteps";
import { prePaywallSteps } from "./prePaywallSteps";
import { scientificResearchSteps } from "./scientificResearchSteps";
import { screenPermissionSteps } from "./screenPermissionSteps";
import { singleSelectSteps } from "./singleSelectSteps";
import { transitionSteps } from "./transitionSteps";

const getStepById = (id: string) => {
  const allSteps = [
    ...inputSteps,
    ...singleSelectSteps,
    ...multiSelectSteps,
    ...transitionSteps,
    ...hoursPickerSteps,
    ...screenPermissionSteps,
    ...scientificResearchSteps,
    ...notificationPermissionSteps,
    ...analysisSteps,
    ...challengeAcceptanceSteps,
    ...currentEvaluationSteps,
    ...prePaywallSteps,
    ...potentialResultsSteps,
  ];
  return allSteps.find((step) => step.id === id)!;
};

export const QUIZ_STEPS = [
  getStepById("name"),
  getStepById("situation"),
  getStepById("gender"),
  getStepById("lifeDescription"),
  getStepById("mainReason"),
  getStepById("challengeSelect"),
  getStepById("challengeCommitment"),
  getStepById("age"),
  getStepById("notification"),
  getStepById("transformation"),
  getStepById("wallpaperSelect"),
  getStepById("lastTimeProtagonist"),
  getStepById("dailyMotivation"),
  getStepById("harmfulHabits"),
  getStepById("testimonial"),
  getStepById("goals"),
  getStepById("weeklyDistractionHours"),
  getStepById("screenTimePermissionImage"),
  getStepById("scientificResearch"),
  getStepById("notificationPermission"),
  getStepById("analysis"),
  getStepById("currentEvaluation"),
  getStepById("potentialResults"),
  getStepById("challengeAcceptance"),
  getStepById("prePaywall"),
];

export const TOTAL_STEPS = QUIZ_STEPS.length;
