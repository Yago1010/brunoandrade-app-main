import i18n from "i18next";

const FRONTEND_TO_BACKEND_MAP: Record<string, string> = {
  name: "name",
  email: "email",

  currentChallenge: "current_challenge",
  currentGoal: "current_goal",

  negativeMarks: "negative_marks",
  positiveMarks: "positive_marks",

  dailySensations: "daily_sensations",
  basicNeeds: "basic_needs",
  basicNeedsReason: "basic_needs_reason",
  expression: "expression",
  expressionActivity: "expression_activity",

  relationshipPattern: "relationship_pattern",
  significantRelationships: "significant_relationships",
  conflictResponse: "conflict_response",
  rejectionResponse: "rejection_response",

  financialNature: "financial_nature",
  lifeHistoryFeeling: "life_history_feeling",
  personalGuilt: "personal_guilt",

  pastResolved: "past_resolved",
  presentBlocked: "present_blocked",
  futureWorry: "future_worry",
};

const isI18nKey = (value: string): boolean => {
  return /^[a-zA-Z]+(\.[a-zA-Z]+)+$/.test(value);
};

const translateValue = (value: unknown): unknown => {
  if (typeof value === "string" && isI18nKey(value)) {
    return i18n.t(value);
  }

  if (Array.isArray(value)) {
    return value.map((item) => translateValue(item));
  }

  if (value && typeof value === "object" && value.constructor === Object) {
    const translated: Record<string, unknown> = {};
    Object.entries(value).forEach(([key, val]) => {
      translated[key] = translateValue(val);
    });
    return translated;
  }

  return value;
};

const formatComplexField = (fieldName: string, value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map((v) =>
      typeof v === "string" && isI18nKey(v) ? i18n.t(v) : v
    );
  }

  return translateValue(value);
};

export const mapQuizDataToBackend = (
  frontendData: Record<string, unknown>
): Record<string, unknown> => {
  const mappedData: Record<string, unknown> = {};

  Object.entries(frontendData).forEach(([frontendKey, value]) => {
    const backendKey = FRONTEND_TO_BACKEND_MAP[frontendKey];

    if (backendKey) {
      if (value === undefined || value === null || value === "") {
        return;
      }

      if (Array.isArray(value)) {
        mappedData[backendKey] = formatComplexField(backendKey, value);
      } else if (typeof value === "string") {
        mappedData[backendKey] = translateValue(value);
      } else {
        mappedData[backendKey] = value;
      }
    }
  });

  return mappedData;
};

export const addControlFields = (
  data: Record<string, unknown>,
  currentStep: string,
  timeResponded?: number,
  quizFinished?: boolean
): Record<string, unknown> => {
  return {
    ...data,
    current_step: currentStep,
    ...(timeResponded !== undefined && { time_responded: timeResponded }),
    ...(quizFinished !== undefined && { quiz_finished: quizFinished }),
  };
};
