import { Check, X, WarningCircle } from "phosphor-react-native";
import React from "react";

import { colors } from "../../../../shared/ui/styles/designSystem";
import * as S from "../styles/FieldValidationIndicator";

interface IFieldValidationIndicatorProps {
  title?: string;
  validations: {
    label: string;
    met: boolean;
  }[];
  warning?: string;
  show: boolean;
}

export const FieldValidationIndicator: React.FC<
  IFieldValidationIndicatorProps
> = ({ title, validations, warning, show }) => {
  if (!show || validations.length === 0) return null;

  const hasError = validations.some((v) => !v.met);

  return (
    <S.Container hasError={hasError}>
      {title && <S.Title>{title}</S.Title>}
      {validations.map((validation, index) => (
        <S.RequirementRow key={index}>
          {validation.met ? (
            <Check size={16} color="#4CAF50" weight="bold" />
          ) : (
            <X size={16} color="#F44336" weight="bold" />
          )}
          <S.RequirementText met={validation.met}>
            {validation.label}
          </S.RequirementText>
        </S.RequirementRow>
      ))}
      {warning && (
        <S.WarningRow>
          <WarningCircle size={16} color="#FFFFFF" />
          <S.WarningText>{warning}</S.WarningText>
        </S.WarningRow>
      )}
    </S.Container>
  );
};
