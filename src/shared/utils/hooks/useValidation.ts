import type { IValidationRules, IValidationResult } from "../types/validation";
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateName,
  validatePhone,
  validateBio,
  isAuthorizedEmail,
} from "../validators";

interface IUseValidationProps<T> {
  data: T;
  rules: IValidationRules<T>;
}

export const useValidation = <T extends Record<string, unknown>>({
  data,
  rules,
}: IUseValidationProps<T>): IValidationResult<T> => {
  const validationResults: Record<string, boolean> = (() => {
    const results: Record<string, boolean> = {};

    Object.keys(rules).forEach((key) => {
      const rule = rules[key];
      const value = data[key];

      if (!rule) {
        results[key] = true;
        return;
      }

      if (
        rule.required &&
        (!value || (typeof value === "string" && !value.trim()))
      ) {
        results[key] = false;
        return;
      }

      if (
        !rule.required &&
        (!value || (typeof value === "string" && !value.trim()))
      ) {
        results[key] = true;
        return;
      }

      switch (rule.type) {
        case "email":
          results[key] = validateEmail(value as string);
          break;
        case "password":
          results[key] = validatePassword(value as string);
          break;
        case "confirmPassword":
          if (rule.matchField) {
            results[key] = validateConfirmPassword(
              data[rule.matchField] as string,
              value as string
            );
          } else {
            results[key] = true;
          }
          break;
        case "name":
          results[key] = validateName(value as string);
          break;
        case "phone":
          results[key] = validatePhone(value as string);
          break;
        case "bio":
          results[key] = validateBio(value as string);
          break;
        case "authorizedEmail":
          results[key] = isAuthorizedEmail(value as string);
          break;
        case "custom":
          if (rule.validator) {
            results[key] = rule.validator(value, data);
          } else {
            results[key] = true;
          }
          break;
        default:
          results[key] = true;
      }
    });

    return results;
  })();

  const isValid = Object.values(validationResults).every(Boolean);

  const getFieldError = (field: keyof T): boolean => {
    return validationResults[field as string] !== false;
  };

  return {
    isValid,
    results: validationResults as Record<keyof T, boolean>,
    getFieldError,
  };
};
