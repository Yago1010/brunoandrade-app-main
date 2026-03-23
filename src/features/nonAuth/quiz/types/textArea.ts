import { validateQuizInput } from "../../../../shared/utils/validators";

export const validateTextArea = (
  value: string | string[] | undefined
): boolean => {
  return validateQuizInput(value as string, "text");
};
