import type { Language } from "../../i18n/types/i18n";

export interface ILanguageItem {
  code: Language;
  label: string;
  flag: string;
  country: string;
}

export type IDropdownData = ILanguageItem;
export type ILanguageOption = ILanguageItem;
