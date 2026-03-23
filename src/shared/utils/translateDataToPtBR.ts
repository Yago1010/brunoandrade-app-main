import i18n from "i18next";

const isI18nKey = (value: string): boolean => {
  return /^[a-zA-Z]+(\.[a-zA-Z]+)+$/.test(value);
};

export const translateDataToPtBR = (
  data: Record<string, string | boolean | number | string[]>
): Record<string, string | boolean | number | string[]> => {
  const translatedData: Record<string, string | boolean | number | string[]> =
    {};

  Object.entries(data).forEach(([key, value]) => {
    if (typeof value === "string" && isI18nKey(value)) {
      translatedData[key] = i18n.t(value, { lng: "pt" });
    } else if (Array.isArray(value)) {
      translatedData[key] = value.map((item) => {
        if (typeof item === "string" && isI18nKey(item)) {
          return i18n.t(item, { lng: "pt" });
        }
        return item;
      });
    } else {
      translatedData[key] = value;
    }
  });

  return translatedData;
};
