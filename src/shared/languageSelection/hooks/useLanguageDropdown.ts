import { useState, useCallback, useMemo } from "react";

import { LANGUAGES } from "../../../app/constants/languages";
import { useI18n } from "../../i18n/hooks/useI18n";
import type { Language } from "../../i18n/types/i18n";
import type { ILanguageDropdownState } from "../types/state";

export const useLanguageDropdown = () => {
  const { t, currentLanguage, changeLanguage } = useI18n();
  const [state, setState] = useState<ILanguageDropdownState>({
    selectedLanguage: currentLanguage as Language,
    isOpen: false,
  });
  const [isFocus, setIsFocus] = useState(false);

  const selectedLanguageData = useMemo(
    () => LANGUAGES.find((lang) => lang.code === currentLanguage),
    [currentLanguage]
  );

  const dropdownData = useMemo(
    () =>
      LANGUAGES.map((lang) => ({
        ...lang,
        displayCode: lang.code.toUpperCase(),
      })),
    []
  );

  const closeDropdown = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
    setIsFocus(false);
  }, []);

  const handleLanguageSelect = useCallback(
    (item: { code: string }) => {
      changeLanguage(item.code as Language);
      closeDropdown();
    },
    [changeLanguage, closeDropdown]
  );

  const onFocus = useCallback(() => {
    setIsFocus(true);
    setState((prev) => ({ ...prev, isOpen: true }));
  }, []);

  const onBlur = useCallback(() => {
    setIsFocus(false);
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return {
    t,
    currentLanguage,
    selectedLanguageData,
    dropdownData,
    isOpen: state.isOpen,
    isFocus,
    handleLanguageSelect,
    onFocus,
    onBlur,
  };
};
