import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../locales/en";
import es from "../locales/es";
import pt from "../locales/pt";

const normalizeLanguage = (locale: string): string => {
  const supportedLanguages = ["pt", "en", "es"];
  const baseLanguage = locale.toLowerCase().split("-")[0];

  const languageMap: Record<string, string> = {
    "pt-br": "pt",
    "pt-pt": "pt",
    "en-us": "en",
    "en-gb": "en",
    "es-es": "es",
    "es-mx": "es",
  };

  const normalizedLocale = languageMap[locale.toLowerCase()];
  if (normalizedLocale && supportedLanguages.includes(normalizedLocale)) {
    return normalizedLocale;
  }

  if (baseLanguage && supportedLanguages.includes(baseLanguage)) {
    return baseLanguage;
  }

  return "pt";
};

const deviceLanguage = normalizeLanguage(Localization.locale);

const resources = {
  pt: { translation: pt },
  en: { translation: en },
  es: { translation: es },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: "v3",
  resources,
  lng: deviceLanguage,
  fallbackLng: ["en", "pt"],
  defaultNS: "translation",
  ns: ["translation"],
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;
