import React from "react";

import { useI18n } from "../../../../shared/i18n";
import { LoginForm } from "../components/LoginForm";
import {
  useFirebaseAuth,
  useAuthPermissions,
  useAuthNavigation,
} from "../hooks";
import * as S from "../styles";
import type { IAuthScreenProps, IAuthFormData } from "../types";

export const AuthScreen: React.FC<IAuthScreenProps> = ({
  onNavigateToAuth,
  onNavigateToWelcome,
  onNavigateToQuiz,
}) => {
  const { t } = useI18n();
  const { isLoading, error, authenticateUser, setError } = useFirebaseAuth();
  useAuthPermissions();
  const { handleNavigateBack } = useAuthNavigation(onNavigateToWelcome);

  const handleLoginSubmit = async (
    formData: IAuthFormData,
    rememberMe: boolean,
    mode: "login" | "register"
  ) => {
    try {
      await authenticateUser(formData, mode, handleAuthSuccess);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("common.errors.authError")
      );
    }
  };

  const handleAuthSuccess = () => {
    //Silently fail
  };

  return (
    <S.GradientContainer
      colors={["#0f0f0f", "#0f0f0f"]}
      locations={[0, 0.9]}
      style={{ flex: 1 }}
    >
      <S.StyledSafeAreaView edges={["top", "left", "right"]}>
        <LoginForm
          onSubmit={handleLoginSubmit}
          onAppleSignIn={() => {}}
          onBack={handleNavigateBack}
          onNavigateToQuiz={onNavigateToQuiz}
          isLoading={isLoading}
          error={error}
        />
      </S.StyledSafeAreaView>
    </S.GradientContainer>
  );
};
