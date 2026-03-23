export type ColorTokens = {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  primarySoft: string;
  primaryHover: string;
  primaryPressed: string;
  primaryDisabled: string;
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;
  tertiary: string;
  success: string;
  error: string;
  warning: string;
  white: string;
  black: string;
  textPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
  palette?: {
    primary?: Record<string, string>;
    secondary?: Record<string, string>;
    neutral?: {
      white?: string;
      black?: string;
      gray?: Record<string, string>;
    };
  };
  semantic?: {
    success?: {
      light?: string;
      main?: string;
      dark?: string;
    };
    error?: {
      light?: string;
      main?: string;
      dark?: string;
    };
    warning?: {
      light?: string;
      main?: string;
      dark?: string;
    };
    info?: {
      light?: string;
      main?: string;
      dark?: string;
    };
  };
  background?: {
    primary?: string;
    secondary?: string;
    tertiary?: string;
  };
  text?: {
    primary?: string;
    secondary?: string;
    tertiary?: string;
    inverse?: string;
    disabled?: string;
  };
  input?: {
    background?: string;
    border?: string;
    selected?: string;
    unselected?: string;
    alternativeBg?: string;
    nextButton?: string;
  };
  accent?: string;
};

export type TypographyTokens = {
  fontFamily: {
    primary: string;
    fallback: string;
    primaryLight?: string;
    primaryRegular?: string;
    primaryMedium?: string;
    primarySemiBold?: string;
    primaryBold?: string;
    primaryExtraBold?: string;
    rubikRegular?: string;
    gebukRegular?: string;
  };
  weights: {
    thin: string;
    extraLight: string;
    light: string;
    regular: string;
    medium: string;
    semiBold: string;
    bold: string;
    extraBold: string;
    black: string;
  };
  sizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    "2xl": string;
    "3xl": string;
  };
};

export type SpacingTokens = {
  xs: string;
  sm: string;
  base: string;
  md: string;
  lg: string;
  xl: string;
  "2xl": string;
  "3xl": string;
};

export type BorderRadiusTokens = {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  full: string;
};

export type DesignSystemTokens = {
  colors: ColorTokens;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  borderRadius: BorderRadiusTokens;
};

export type ButtonVariant = "primary" | "secondary";

export type ButtonState = "default" | "pressed";

export type TextVariant = "primary" | "secondary" | "dark";

export type BackgroundVariant = "main" | "surface" | "highlight";

export type SpacingValue = keyof SpacingTokens;

export type FontWeight = keyof TypographyTokens["weights"];

export type FontSize = keyof TypographyTokens["sizes"];

export type BorderRadiusValue = keyof BorderRadiusTokens;
