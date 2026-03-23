import { useEffect, useRef } from "react";

import { appIdService } from "../../../../services/appIdService";
import { leadService } from "../../../../services/firebase";
import { QUIZ_STEPS } from "../steps";
import { useQuizState } from "../store/quizState";

export const useQuizFirebaseSync = () => {
  const { data, currentStep } = useQuizState();
  const lastSyncedStepRef = useRef<number>(currentStep);

  useEffect(() => {
    initializeLead();
  }, []);

  useEffect(() => {
    if (currentStep !== lastSyncedStepRef.current) {
      lastSyncedStepRef.current = currentStep;
      syncResponses();
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  const initializeLead = async () => {
    try {
      const appId = await appIdService.getOrCreateAppId();
      const email =
        data.email && typeof data.email === "string" && data.email.trim() !== ""
          ? data.email
          : undefined;
      const name =
        data.name && typeof data.name === "string" && data.name.trim() !== ""
          ? data.name
          : undefined;
      await leadService.createLead(appId, email, name);
    } catch {
      //Silently fail
    }
  };

  const syncResponses = async () => {
    try {
      const appId = await appIdService.getOrCreateAppId();

      const dataKeyToStepId = new Map<string, string>();
      QUIZ_STEPS.forEach((step) => {
        if (
          step.dataKey &&
          data[step.dataKey] !== undefined &&
          data[step.dataKey] !== "" &&
          (Array.isArray(data[step.dataKey])
            ? (data[step.dataKey] as string[]).length > 0
            : true)
        ) {
          dataKeyToStepId.set(step.dataKey as string, step.id);
        }
      });

      const email =
        data.email && typeof data.email === "string" && data.email.trim() !== ""
          ? data.email
          : undefined;

      for (const [dataKey, stepId] of dataKeyToStepId.entries()) {
        const response = data[dataKey];
        await leadService.updateQuizResponse(appId, stepId, response, email);
      }

      const leadInfo: { name?: string; email?: string; age?: number } = {};

      if (
        data.name &&
        typeof data.name === "string" &&
        data.name.trim() !== ""
      ) {
        leadInfo.name = data.name;
      }

      if (
        data.email &&
        typeof data.email === "string" &&
        data.email.trim() !== ""
      ) {
        leadInfo.email = data.email;
      }

      if (data.age) {
        const ageValue =
          typeof data.age === "string" ? parseInt(data.age) : data.age;
        if (!isNaN(ageValue) && ageValue > 0) {
          leadInfo.age = ageValue;
        }
      }

      if (Object.keys(leadInfo).length > 0) {
        await leadService.updateLeadInfo(appId, leadInfo);
      }
    } catch {
      //Silently fail
    }
  };

  const completeQuiz = async () => {
    try {
      const appId = await appIdService.getOrCreateAppId();
      const email =
        data.email && typeof data.email === "string" && data.email.trim() !== ""
          ? data.email
          : undefined;
      await leadService.completeQuiz(appId, email);
    } catch {
      //Silently fail
    }
  };

  return {
    completeQuiz,
  };
};
