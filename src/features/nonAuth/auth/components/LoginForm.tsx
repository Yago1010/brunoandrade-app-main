import { Play, Eye, EyeSlash } from "phosphor-react-native";
import React, { useState } from "react";
import {
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Keyboard,
  ScrollView,
  Image,
  ActivityIndicator,
} from "react-native";

import { ASSETS } from "../../../../app/constants/assets";
import { useI18n } from "../../../../shared/i18n";
import { colors } from "../../../../shared/ui/styles/designSystem";
import { useAuthForm, usePasswordVisibility } from "../hooks";
import * as S from "../styles/LoginForm";
import type { ILoginFormProps } from "../types";

import { FieldValidationIndicator } from "./FieldValidationIndicator";

export const LoginForm: React.FC<ILoginFormProps> = ({
  onSubmit,
  onAppleSignIn,
  onBack,
  onNavigateToQuiz,
  isLoading,
  error,
}) => {
  const { t } = useI18n();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showValidations, setShowValidations] = useState(false);
  const {
    formData,
    updateField,
    validateForm,
    getAllValidationErrors,
    isEmailValid,
    isPasswordValid,
    isNameValid,
    isConfirmPasswordValid,
  } = useAuthForm();
  const {
    isPasswordVisible,
    isConfirmPasswordVisible,
    togglePasswordVisibility,
    toggleConfirmPasswordVisibility,
  } = usePasswordVisibility();

  const handleSubmit = () => {
    setShowValidations(true);
    const error = validateForm(mode);
    if (error) {
      setValidationError(error);
    } else {
      setValidationError(null);
      onSubmit(formData, false, mode);
    }
  };

  const toggleMode = () => {
    if (mode === "login" && onNavigateToQuiz) {
      onNavigateToQuiz();
    } else {
      setMode(mode === "login" ? "register" : "login");
      setValidationError(null);
      setShowValidations(false);
    }
  };

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    updateField(field, value);
    if (validationError) {
      setValidationError(null);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <S.FormWrapper>
          {onBack && (
            <S.BackButton onPress={onBack}>
              <Play
                size={14}
                color={colors.black}
                weight="fill"
                style={{ transform: [{ rotate: "180deg" }] }}
              />
            </S.BackButton>
          )}

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <S.FormContainer>
              <S.TitleContainer>
                <S.LogoContainer>
                  <Image
                    source={ASSETS.images.logo}
                    style={{ width: 100, height: 35 }}
                    resizeMode="contain"
                  />
                </S.LogoContainer>
                <S.Title>{t(`auth.form.title.${mode}`)}</S.Title>
                <S.Subtitle>{t(`auth.form.subtitle.${mode}`)}</S.Subtitle>
              </S.TitleContainer>

              <S.InputsContainer>
                {mode === "register" && (
                  <>
                    <S.InputLabel>{t("auth.form.labels.name")}</S.InputLabel>
                    <S.StyledInput
                      value={formData.name}
                      placeholder={t("auth.form.labels.name")}
                      onChangeText={(value) => handleFieldChange("name", value)}
                      isValid={!showValidations || isNameValid}
                      autoCorrect={false}
                      autoCapitalize="words"
                      placeholderTextColor="#c8c5c0"
                    />
                    <FieldValidationIndicator
                      validations={[
                        {
                          label: t("auth.form.validation.name.minLength"),
                          met: formData.name
                            ? formData.name.trim().length >= 2
                            : false,
                        },
                      ]}
                      show={showValidations && !!formData.name && !isNameValid}
                    />
                  </>
                )}

                <S.InputLabel>{t("auth.form.labels.email")}</S.InputLabel>
                <S.StyledInput
                  value={formData.email}
                  placeholder="E-mail"
                  onChangeText={(value) => handleFieldChange("email", value)}
                  isValid={!showValidations || isEmailValid}
                  keyboardType="email-address"
                  autoCorrect={false}
                  autoCapitalize="none"
                  placeholderTextColor="#c8c5c0"
                />
                <FieldValidationIndicator
                  validations={[
                    {
                      label: t("auth.form.validation.email.format"),
                      met: isEmailValid,
                    },
                  ]}
                  show={showValidations && !!formData.email && !isEmailValid}
                />

                <S.InputLabel>{t("auth.form.labels.password")}</S.InputLabel>
                <S.PasswordInputContainer>
                  <S.PasswordStyledInput
                    value={formData.password}
                    placeholder={t("auth.form.labels.password")}
                    onChangeText={(value) =>
                      handleFieldChange("password", value)
                    }
                    isValid={
                      !showValidations ||
                      (mode === "login" ? !!formData.password : isPasswordValid)
                    }
                    secureTextEntry={!isPasswordVisible}
                    placeholderTextColor="#c8c5c0"
                  />
                  <S.PasswordToggleButton onPress={togglePasswordVisibility}>
                    {isPasswordVisible ? (
                      <EyeSlash size={20} color="#c8c5c0" />
                    ) : (
                      <Eye size={20} color="#c8c5c0" />
                    )}
                  </S.PasswordToggleButton>
                </S.PasswordInputContainer>

                {mode === "register" && (
                  <>
                    <S.InputLabel>
                      {t("auth.form.labels.confirmPassword")}
                    </S.InputLabel>
                    <S.PasswordInputContainer>
                      <S.PasswordStyledInput
                        value={formData.confirmPassword}
                        placeholder={t("auth.form.labels.confirmPassword")}
                        onChangeText={(value) =>
                          handleFieldChange("confirmPassword", value)
                        }
                        isValid={!showValidations || isConfirmPasswordValid}
                        secureTextEntry={!isConfirmPasswordVisible}
                        placeholderTextColor="#c8c5c0"
                      />
                      <S.PasswordToggleButton
                        onPress={toggleConfirmPasswordVisibility}
                      >
                        {isConfirmPasswordVisible ? (
                          <EyeSlash size={20} color="#c8c5c0" />
                        ) : (
                          <Eye size={20} color="#c8c5c0" />
                        )}
                      </S.PasswordToggleButton>
                    </S.PasswordInputContainer>
                    <FieldValidationIndicator
                      validations={[
                        {
                          label: t("auth.form.validation.password.match"),
                          met: isConfirmPasswordValid,
                        },
                      ]}
                      show={
                        showValidations &&
                        !!formData.confirmPassword &&
                        !isConfirmPasswordValid
                      }
                    />
                    <FieldValidationIndicator
                      title={t("auth.form.validation.password.title")}
                      validations={[
                        {
                          label: t("auth.form.validation.password.minLength"),
                          met: formData.password
                            ? formData.password.length >= 8
                            : false,
                        },
                        {
                          label: t("auth.form.validation.password.upperLower"),
                          met: formData.password
                            ? /[A-Z]/.test(formData.password) &&
                              /[a-z]/.test(formData.password)
                            : false,
                        },
                        {
                          label: t("auth.form.validation.password.special"),
                          met: formData.password
                            ? /[!@#$%^&*(),.?":{}|<>]/.test(formData.password)
                            : false,
                        },
                        {
                          label: t("auth.form.validation.password.number"),
                          met: formData.password
                            ? /[0-9]/.test(formData.password)
                            : false,
                        },
                      ]}
                      warning={t("auth.form.validation.password.warning")}
                      show={showValidations || !!formData.password}
                    />
                  </>
                )}

                {error && <S.ErrorText>{error}</S.ErrorText>}
              </S.InputsContainer>

              <S.ButtonsContainer>
                {mode === "register" && (
                  <S.TermsText>{t("auth.form.terms")}</S.TermsText>
                )}

                <S.SubmitButton onPress={handleSubmit} disabled={isLoading}>
                  {isLoading ? (
                    <S.SubmitButtonContent>
                      <ActivityIndicator size="small" color="#000000" />
                      <S.SubmitButtonText>
                        {mode === "login" ? "Entrando..." : "Criando conta..."}
                      </S.SubmitButtonText>
                    </S.SubmitButtonContent>
                  ) : (
                    <S.SubmitButtonText>
                      {t(`auth.form.submit.${mode}`)}
                    </S.SubmitButtonText>
                  )}
                </S.SubmitButton>

                <TouchableOpacity onPress={toggleMode}>
                  <S.FooterText>
                    {t(
                      `auth.form.footer.${mode === "login" ? "noAccount" : "hasAccount"}`
                    )}
                    <S.FooterLink>
                      {t(
                        `auth.form.footer.${mode === "login" ? "createAccount" : "login"}`
                      )}
                    </S.FooterLink>
                  </S.FooterText>
                </TouchableOpacity>
              </S.ButtonsContainer>
            </S.FormContainer>
          </ScrollView>
        </S.FormWrapper>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
