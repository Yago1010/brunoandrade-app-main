import type { Language } from "../../shared/i18n/types/i18n";

export const LANGUAGES = [
  {
    code: "pt" as Language,
    flag: "🇧🇷",
  },
  {
    code: "en" as Language,
    flag: "🇺🇸",
  },
  {
    code: "es" as Language,
    flag: "🇪🇸",
  },
] as const;
