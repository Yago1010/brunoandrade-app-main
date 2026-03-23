export const APP_CONFIG = {
  NAME: "Froide",
  VERSION: "0.1.0",
  DESCRIPTION: "App de Questionário Psicológico",
} as const;

export const FORM_CONFIG = {
  MAX_BIO_LENGTH: 500,
  MIN_NAME_LENGTH: 2,
  PHONE_LENGTH: 11,
} as const;

export const STORAGE_CONFIG = {
  ENCRYPTION_KEY: "froide-app-encryption-key",
  STORAGE_ID: "froide-app-storage",
} as const;

export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
  },
  EASING: {
    EASE_IN: "easeIn",
    EASE_OUT: "easeOut",
    EASE_IN_OUT: "easeInOut",
  },
} as const;
