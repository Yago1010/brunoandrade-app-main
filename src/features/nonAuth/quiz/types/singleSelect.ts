export const validateSingleSelect = (
  value: string | string[] | undefined
): boolean => {
  return Boolean(value && typeof value === "string" && value.trim().length > 0);
};
