import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import { useGlobalAppState } from "../../../stores/globalApp";
import type { Language } from "../types/i18n";

export const useI18n = () => {
  const { t, i18n } = useTranslation();
  const { language, setLanguage } = useGlobalAppState();

  const changeLanguage = useCallback(
    async (newLanguage: Language) => {
      await i18n.changeLanguage(newLanguage);
      setLanguage(newLanguage);
    },
    [i18n, setLanguage]
  );

  return {
    t,
    changeLanguage,
    currentLanguage: i18n.language,
  };
};
