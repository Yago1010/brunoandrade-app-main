export const camelToSnakeCase = (str: string): string => {
  return str.replace(/([A-Z])/g, (match, letter, offset) => {
    return offset > 0 ? `_${letter.toLowerCase()}` : letter.toLowerCase();
  });
};

export const convertObjectKeysToSnakeCase = (
  obj: Record<string, unknown>
): Record<string, unknown> => {
  const converted: Record<string, unknown> = {};

  Object.entries(obj).forEach(([key, value]) => {
    const snakeKey = camelToSnakeCase(key);
    converted[snakeKey] = value;
  });

  return converted;
};
