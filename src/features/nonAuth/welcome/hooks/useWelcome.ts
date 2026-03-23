import { useCallback, useState, useEffect } from "react";
import Purchases from "react-native-purchases";

import { CONFIG } from "../../../../app/constants/config";
import { appIdService } from "../../../../services/appIdService";
import { leadService, type ILeadData } from "../../../../services/firebase/leadService";
import { firestoreService, type IUserData } from "../../../../services/firebase/firestoreService";
import { purchaseController } from "../../../../services/purchase";
import { useSuperwallSetup } from "../../../../shared/hooks/useSuperwallSetup";
import { useI18n } from "../../../../shared/i18n/hooks/useI18n";
import { useLeadState } from "../../../../stores/leadState";
import { usePurchaseStore } from "../../../../stores/purchaseStore";
import { useQuizState } from "../../quiz/store/quizState";
import type { IWelcomeState } from "../types";

export const useWelcome = () => {
  const { t } = useI18n();
  const { setAppId, setUserType, setLeadData, setUserData } = useLeadState();
  const { identifyUser } = useSuperwallSetup();
  const { resetQuiz } = useQuizState();
  const [state, setState] = useState<IWelcomeState>({
    isLoading: false,
    hasSeenWelcome: false,
  });
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    resetQuiz();

    const initializeUser = async () => {
      try {
        const appId = await appIdService.getOrCreateAppId();
        setAppId(appId);

        await identifyUser(appId);
        await Purchases.logIn(appId);

        const existingLead = await leadService.getLeadByAppId(appId);

        if (!existingLead) {
          await leadService.createLead(appId);
          setUserType("lead");
        } else {
          setUserType("lead");
          setLeadData(existingLead);
        }
      } catch (error) {
        //eslint-disable-next-line no-console
        console.error("❌ [useWelcome] Error initializing user:", error);
      }
    };

    initializeUser();
  }, [
    setAppId,
    setUserType,
    setLeadData,
    setUserData,
    identifyUser,
    resetQuiz,
  ]);

  const handleNavigateToOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, hasSeenWelcome: true }));
  }, []);

  const handleResetAppId = useCallback(async () => {
    setIsResetting(true);
    try {
      await purchaseController.resetIdentity();

      const resetPurchaseState = usePurchaseStore.getState().resetState;
      resetPurchaseState();

      const { reset: resetLeadState } = useLeadState.getState();
      resetLeadState();

      resetQuiz();

      const newAppId = await appIdService.resetAppId();
      setAppId(newAppId);

      await identifyUser(newAppId);
      await Purchases.logIn(newAppId);

      await leadService.createLead(newAppId);
      setUserType("lead");
      setLeadData(null);
      setUserData(null);
    } catch (error) {
      console.error("💥 [Get Out] Erro durante o reset:", error);
    } finally {
      setTimeout(() => {
        setIsResetting(false);
      }, 100);
    }
  }, [
    setAppId,
    identifyUser,
    setUserType,
    setLeadData,
    setUserData,
    resetQuiz,
  ]);

  const shouldShowDevButton = useCallback((): boolean => {
    return CONFIG.ENVIRONMENT !== "production";
  }, []);

  return {
    isLoading: state.isLoading || isResetting,
    hasSeenWelcome: state.hasSeenWelcome,
    handleNavigateToOnboarding,
    handleResetAppId,
    shouldShowDevButton,
    t,
  };
};
