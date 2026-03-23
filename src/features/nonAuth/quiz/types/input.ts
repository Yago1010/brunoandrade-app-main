import { validateQuizInput } from "../../../../shared/utils/validators";

export const validateInput = (
  value: string | string[] | undefined
): boolean => {
  return validateQuizInput(value as string, "text");
};
