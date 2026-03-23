import { useCallback, useState } from "react";
import Purchases from "react-native-purchases";

import {
  firebaseAuthService,
  firestoreService,
} from "../../../../services/firebase";
import { purchaseController } from "../../../../services/purchase/purchaseController";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import type { IAuthState, IAuthMode, IAuthFormData } from "../types";

export const useFirebaseAuth = () => {
  const { t } = useI18n();
  const { login, clearAuth } = useAuthState();

  const [state, setState] = useState<IAuthState>({
    isLoading: false,
    isModalVisible: false,
    mode: "login",
    error: null,
  });

  const [passwordVisibility, setPasswordVisibility] = useState({
    password: false,
    confirmPassword: false,
  });

  const setError = useCallback((error: string | null) => {
    setState((prev) => ({ ...prev, error }));
  }, []);

  const togglePasswordVisibility = useCallback(
    (field: "password" | "confirmPassword") => {
      setPasswordVisibility((prev) => ({
        ...prev,
        [field]: !prev[field],
      }));
    },
    []
  );

  const authenticateUser = useCallback(
    async (formData: IAuthFormData, mode: IAuthMode, onSuccess: () => void) => {
      setState((prev) => ({ ...prev, isLoading: true }));

      try {
        clearAuth();

        if (mode === "register") {
          const user = await firebaseAuthService.signUp(
            formData.email,
            formData.password,
            formData.name
          );

          await firestoreService.createUserProfileFromLead(
            user.uid,
            formData.email,
            formData.name
          );

          const userData = {
            id: user.uid,
            email: user.email || formData.email,
            name: formData.name || user.displayName || "User",
            avatar: undefined,
            app_id: user.uid,
            subscription_active: false,
            subscription_trial: false,
            subscription_expires_at: "",
          };
          login(user.uid, userData);
        } else {
          const user = await firebaseAuthService.signIn(
            formData.email,
            formData.password
          );

          const userProfile = await firestoreService.getUserProfile(user.uid);

          const userData = {
            id: user.uid,
            email: user.email || formData.email,
            name: userProfile?.displayName || user.displayName || "User",
            avatar: userProfile?.photoURL || user.photoURL || undefined,
            app_id: userProfile?.appId || user.uid,
            subscription_active: userProfile?.isPremium || false,
            subscription_trial: false,
            subscription_expires_at: "",
          };
          login(user.uid, userData);

          try {
            await Purchases.logIn(user.uid);
          } catch {
            //Silently fail
          }

          purchaseController.syncSubscriptionStatus(user.uid).catch(() => {
            //Silently fail
          });
        }

        setState((prev) => ({ ...prev, isLoading: false }));
        onSuccess();
      } catch (error: any) {
        setState((prev) => ({ ...prev, isLoading: false }));

        let errorMessage = t("auth.validation.authError");

        if (error.code) {
          switch (error.code) {
            case "auth/email-already-in-use":
              errorMessage =
                t("auth.validation.emailAlreadyInUse") ||
                "Email already in use";
              break;
            case "auth/invalid-email":
              errorMessage =
                t("auth.validation.invalidEmail") || "Invalid email";
              break;
            case "auth/user-not-found":
            case "auth/wrong-password":
              errorMessage =
                t("auth.validation.invalidCredentials") ||
                "Invalid credentials";
              break;
            case "auth/weak-password":
              errorMessage =
                t("auth.validation.weakPassword") || "Password is too weak";
              break;
            case "auth/too-many-requests":
              errorMessage =
                t("auth.validation.tooManyRequests") ||
                "Too many attempts. Try again later";
              break;
            default:
              errorMessage = error.message || t("auth.validation.authError");
          }
        }

        throw new Error(errorMessage);
      }
    },
    [login, clearAuth, t]
  );

  return {
    ...state,
    passwordVisibility,
    setError,
    togglePasswordVisibility,
    authenticateUser,
  };
};
