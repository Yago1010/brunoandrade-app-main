import type { Language } from "../../shared/i18n/types/i18n";

export interface IGlobalAppState {
  isLoading: boolean;
  language: Language;
  theme: "light" | "dark";
  isFirstTime: boolean;
  setLoading: (loading: boolean) => void;
  setLanguage: (language: Language) => void;
  setTheme: (theme: "light" | "dark") => void;
  setFirstTime: (firstTime: boolean) => void;
  updateLastAccess: () => void;
}
