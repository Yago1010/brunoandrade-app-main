export const validateDatePicker = (
  value: string | string[] | undefined
): boolean => {
  return Boolean(value && typeof value === "string" && value.trim().length > 0);
};
