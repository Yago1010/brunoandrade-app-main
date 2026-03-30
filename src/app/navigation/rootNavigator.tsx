import React, { useEffect, useMemo } from "react";
import { enableScreens } from "react-native-screens";

import {
  useAuthState,
  useFirebaseAuthStore,
} from "../../stores/useFirebaseAuthState";
import { daySyncService } from "../../services/timer/daySyncService";

import { AuthNavigator } from "./authNavigator";
import { NonAuthNavigator } from "./nonAuthNavigator";

enableScreens();

const DEV_SKIP_TO_MAIN =
  __DEV__ && process.env.EXPO_PUBLIC_DEV_MAIN_SCREEN === "true";

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, logout, user, isLoading } = useAuthState();

  useEffect(() => {
    if (DEV_SKIP_TO_MAIN && !useFirebaseAuthStore.getState().user) {
      useFirebaseAuthStore.setState({
        isAuthenticated: true,
        isLoading: false,
        user: {
          id: "dev-user",
          email: "dev@test.com",
          name: "Dev User",
          app_id: "dev-app-id",
          subscription_active: true,
          subscription_trial: false,
          subscription_expires_at: "",
          quizCompleted: true,
          isPremium: true,
        },
      });
    }
  }, []);

  const needsQuizOrPremium = useMemo(() => {
    if (!isAuthenticated || !user || isLoading) {
      return false;
    }
    return !user.quizCompleted || !user.isPremium;
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, user?.quizCompleted, user?.isPremium, isLoading]);

  useEffect(() => {
    if (
      isAuthenticated &&
      user?.id &&
      user.id !== "dev-user" &&
      user?.quizCompleted &&
      user?.isPremium
    ) {
      daySyncService.start(user.id);
    } else {
      daySyncService.stop();
    }

    return () => {
      daySyncService.stop();
    };
  }, [isAuthenticated, user?.id, user?.quizCompleted, user?.isPremium]);

  if (isLoading) {
    return null;
  }

  if (DEV_SKIP_TO_MAIN && isAuthenticated && user) {
    return <AuthNavigator onLogout={logout} />;
  }

  if (isAuthenticated && needsQuizOrPremium) {
    return <NonAuthNavigator onAuthRequired={() => {}} />;
  }

  if (isAuthenticated && user?.quizCompleted && user?.isPremium) {
    return <AuthNavigator onLogout={logout} />;
  }

  return <NonAuthNavigator onAuthRequired={() => {}} />;
};
