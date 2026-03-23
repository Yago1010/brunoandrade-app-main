export const validateMultiSelect = (
  value: string | string[] | undefined
): boolean => {
  return Array.isArray(value) && value.length > 0;
};
