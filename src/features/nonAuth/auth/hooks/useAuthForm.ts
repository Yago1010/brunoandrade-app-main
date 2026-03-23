import { useState, useCallback } from "react";

import { useI18n } from "../../../../shared/i18n";
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateName,
} from "../../../../shared/utils/validators";
import { useQuizState } from "../../quiz/store/quizState";
import type { IAuthFormData, IAuthMode } from "../types";

export const useAuthForm = () => {
  const { t } = useI18n();
  const { data: quizData } = useQuizState.getState();
  const [formData, setFormData] = useState<IAuthFormData>({
    name: "",
    email: quizData.email || "",
    password: "",
    confirmPassword: "",
  });

  const updateField = useCallback(
    (field: keyof IAuthFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const resetForm = useCallback(() => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  }, []);

  const validateForm = useCallback(
    (mode: IAuthMode, isSocialAuth: boolean = false): string | null => {
      const { data: quizData } = useQuizState.getState();

      if (!isSocialAuth) {
        if (!formData.email || !validateEmail(formData.email)) {
          return t("auth.validation.emailRequired");
        }

        if (!formData.password) {
          return t("auth.validation.passwordRequired");
        }
      }

      if (mode === "register") {
        if (!formData.name || formData.name.trim().length < 2) {
          return t("auth.validation.nameRequired");
        }

        if (!isSocialAuth && !validatePassword(formData.password)) {
          return t("auth.validation.passwordStrength");
        }

        if (
          !isSocialAuth &&
          !validateConfirmPassword(
            formData.password,
            formData.confirmPassword || ""
          )
        ) {
          return t("auth.validation.confirmPasswordRequired");
        }
      }

      return null;
    },
    [
      formData.email,
      formData.password,
      formData.confirmPassword,
      formData.name,
      t,
    ]
  );

  const getAllValidationErrors = useCallback(
    (mode: IAuthMode) => {
      const errors: Record<string, string[]> = {};

      if (mode === "register") {
        if (formData.name) {
          const nameErrors = [];
          if (formData.name.trim().length < 2) {
            nameErrors.push("Pelo menos 2 caracteres");
          }
          if (nameErrors.length > 0) {
            errors.name = nameErrors;
          }
        }
      }

      if (formData.email) {
        const emailErrors = [];
        if (!validateEmail(formData.email)) {
          emailErrors.push("Formato de email inválido");
        }
        if (emailErrors.length > 0) {
          errors.email = emailErrors;
        }
      }

      if (formData.password && mode === "register") {
        const passwordErrors = [];
        if (formData.password.length < 8) {
          passwordErrors.push("Pelo menos 8 caracteres");
        }
        if (
          !/[A-Z]/.test(formData.password) ||
          !/[a-z]/.test(formData.password)
        ) {
          passwordErrors.push("Letras maiúsculas e minúsculas");
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
          passwordErrors.push("Um caractere especial");
        }
        if (!/[0-9]/.test(formData.password)) {
          passwordErrors.push("Um número");
        }
        if (passwordErrors.length > 0) {
          errors.password = passwordErrors;
        }
      }

      if (formData.confirmPassword && mode === "register") {
        const confirmErrors = [];
        if (formData.confirmPassword !== formData.password) {
          confirmErrors.push("As senhas não coincidem");
        }
        if (confirmErrors.length > 0) {
          errors.confirmPassword = confirmErrors;
        }
      }

      return errors;
    },
    [formData, t]
  );

  const isEmailValid = formData.email ? validateEmail(formData.email) : true;
  const isPasswordValid = formData.password
    ? validatePassword(formData.password)
    : true;
  const isConfirmPasswordValid = formData.confirmPassword
    ? validateConfirmPassword(formData.password, formData.confirmPassword)
    : true;
  const isNameValid = formData.name ? validateName(formData.name) : true;

  return {
    formData,
    updateField,
    resetForm,
    validateForm,
    getAllValidationErrors,
    isEmailValid,
    isPasswordValid,
    isConfirmPasswordValid,
    isNameValid,
  };
};
