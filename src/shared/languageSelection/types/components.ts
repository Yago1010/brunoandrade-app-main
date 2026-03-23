import type { Language } from "../../i18n/types/i18n";

export interface ILanguageDropdownProps {
  selectedLanguage?: Language;
  onLanguageChange?: (language: Language) => void;
}

export interface ILanguageItemRenderProps {
  code: string;
  flag: string;
  displayCode: string;
}
