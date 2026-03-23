import type { Language } from "../../i18n/types/i18n";

export interface ILanguageDropdownState {
  selectedLanguage: Language;
  isOpen: boolean;
}

export interface ILanguageDropdownHookState {
  isFocus: boolean;
  currentLanguage: Language;
  selectedLanguageData: ILanguageItem | undefined;
  dropdownData: ILanguageItem[];
  isOpen: boolean;
}

export interface ILanguageItem {
  code: Language;
  label: string;
  flag: string;
  country: string;
}
