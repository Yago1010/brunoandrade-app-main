import { Check, X } from "phosphor-react-native";
import React from "react";

import { useI18n } from "../../../../shared/i18n";
import { colors } from "../../../../shared/ui/styles/designSystem";
import * as S from "../styles/PasswordStrengthIndicator";

interface IPasswordStrengthIndicatorProps {
  password: string;
}

export const PasswordStrengthIndicator: React.FC<
  IPasswordStrengthIndicatorProps
> = ({ password }) => {
  const { t } = useI18n();
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  const requirements = [
    { label: t("auth.form.validation.password.minLength"), met: hasMinLength },
    {
      label: t("common.home.passwordStrength.upperLower"),
      met: hasUppercase && hasLowercase,
    },
    {
      label: t("auth.form.validation.password.special"),
      met: hasSpecialChar,
    },
    { label: t("common.home.passwordStrength.number"), met: hasNumber },
  ];

  if (!password) return null;

  return (
    <S.Container>
      <S.Title>{t("auth.form.validation.password.title")}</S.Title>
      {requirements.map((req, index) => (
        <S.RequirementRow key={index}>
          {req.met ? (
            <Check size={16} color={colors.success} weight="bold" />
          ) : (
            <X size={16} color="#F44336" weight="bold" />
          )}
          <S.RequirementText met={req.met}>{req.label}</S.RequirementText>
        </S.RequirementRow>
      ))}
      <S.WarningRow>
        <S.WarningIcon size={16} color="#FFFFFF" />
        <S.WarningText>
          {t("auth.form.validation.password.warning")}
        </S.WarningText>
      </S.WarningRow>
    </S.Container>
  );
};
