const colors = {
  primary: "#faf7f3",
  primaryLight: "#ffffff",
  primaryDark: "#e6e3de",
  primarySoft: "#c8c5c0",
  primaryHover: "#f0ede8",
  primaryPressed: "#dcd9d4",
  primaryDisabled: "rgba(250, 247, 243, 0.5)",
  secondary: "#74716c",
  secondaryLight: "#9e9b96",
  accent: "#9e9b96",
  secondaryDark: "#74716c",
  tertiary: "#9E9E9E",
  success: "#4CAF50",
  error: "#F44336",
  warning: "#FF9800",
  white: "#faf7f3",
  black: "#0f0f0f",
  textPrimary: "#faf7f3",
  textSecondary: "#c8c5c0",
  textOnPrimary: "#0f0f0f",

  backgroundTertiary: "#0f0f0f",
  border: "#4a4742",

  palette: {
    primary: {
      100: "#e6e3de",
      200: "#dcd9d4",
      300: "#d2cfca",
      400: "#c8c5c0",
      500: "#0f0f0f",
      600: "#0f0f0f",
      700: "#0f0f0f",
      800: "#0f0f0f",
    },
    secondary: {
      100: "#faf7f3",
      200: "#f0ede8",
      300: "#e6e3de",
      400: "#dcd9d4",
      500: "#c8c5c0",
      600: "#9e9b96",
      700: "#74716c",
      800: "#4a4742",
    },
    neutral: {
      white: "#faf7f3",
      black: "#0f0f0f",
      gray: {
        50: "#faf7f3",
        100: "#f0ede8",
        200: "#e6e3de",
        300: "#dcd9d4",
        400: "#d2cfca",
        500: "#c8c5c0",
        600: "#9e9b96",
        700: "#74716c",
        800: "#4a4742",
        900: "#0f0f0f",
      },
    },
  },

  semantic: {
    success: {
      light: "#E8F5E9",
      main: "#4CAF50",
      dark: "#2E7D32",
    },
    error: {
      light: "#FFEBEE",
      main: "#F44336",
      dark: "#C62828",
    },
    warning: {
      light: "#FFF8E1",
      main: "#FF9800",
      dark: "#E65100",
    },
    info: {
      light: "#E3F2FD",
      main: "#2196F3",
      dark: "#1565C0",
    },
  },

  background: {
    primary: "#0f0f0f",
    secondary: "#0f0f0f",
    tertiary: "#0f0f0f",
  },

  text: {
    primary: "#faf7f3",
    secondary: "#faf7f3",
    tertiary: "#c8c5c0",
    inverse: "#0f0f0f",
    disabled: "#74716c",
  },

  input: {
    background: "#faf7f3",
    border: "#4a4742",
    selected: "#faf7f3",
    unselected: "#0f0f0f",
    alternativeBg: "#f0ede8",
    nextButton: "#faf7f3",
  },
} as const;

const typography = {
  fontFamily: {
    primary: "AvenirNext-Regular",
    fallback: "AvenirNext-Regular",
    primaryLight: "AvenirNext-Light",
    primaryRegular: "AvenirNext-Regular",
    primaryMedium: "AvenirNext-Medium",
    primarySemiBold: "AvenirNext-DemiBold",
    primaryBold: "AvenirNext-Bold",
    primaryExtraBold: "AvenirNext-Heavy",
    rubikRegular: "AvenirNext-Regular",
    gebukRegular: "Gebuk-Regular",
  },
  weights: {
    thin: "100",
    extraLight: "200",
    light: "300",
    regular: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
    extraBold: "800",
    black: "900",
  },
  sizes: {
    xs: "12px",
    sm: "14px",
    base: "16px",
    lg: "18px",
    xl: "20px",
    "2xl": "24px",
    "3xl": "32px",
    "4xl": "32px",
    "5xl": "40px",
    "6xl": "48px",
  },
  caption: {
    fontSize: "14px",
    fontWeight: "400",
    lineHeight: 1.5,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
  textStyles: {
    heading1: {
      fontSize: 32,
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: -0.5,
      fontFamily: "AvenirNext-Bold",
    },
    heading2: {
      fontSize: 28,
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: -0.5,
      fontFamily: "AvenirNext-DemiBold",
    },
    heading3: {
      fontSize: 24,
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: 0,
      fontFamily: "AvenirNext-DemiBold",
    },
    heading4: {
      fontSize: 20,
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: 0,
      fontFamily: "AvenirNext-Medium",
    },
    heading5: {
      fontSize: 18,
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: 0,
      fontFamily: "AvenirNext-Medium",
    },
    body: {
      fontSize: 14,
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: 0,
      fontFamily: "AvenirNext-Regular",
    },
    bodyLarge: {
      fontSize: 16,
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: 0,
      fontFamily: "AvenirNext-Regular",
    },
    bodySmall: {
      fontSize: 12,
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: 0,
      fontFamily: "AvenirNext-Regular",
    },
    caption: {
      fontSize: 12,
      fontWeight: 400,
      lineHeight: 1.4,
      letterSpacing: 0.5,
      fontFamily: "AvenirNext-Regular",
    },
    overline: {
      fontSize: 10,
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: 1,
      textTransform: "uppercase" as const,
      fontFamily: "AvenirNext-DemiBold",
    },
    button: {
      fontSize: 14,
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: 0.5,
      textTransform: "uppercase" as const,
      fontFamily: "AvenirNext-DemiBold",
    },
    link: {
      fontSize: 14,
      fontWeight: 500,
      lineHeight: 1.5,
      letterSpacing: 0,
      textDecorationLine: "underline" as const,
      fontFamily: "AvenirNext-Medium",
    },
  },
} as const;

const spacing = {
  xs: "4px",
  sm: "8px",
  base: "12px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "48px",
  "3xl": "64px",

  scale: {
    0: 0,
    1: 8,
    2: 16,
    3: 24,
    4: 32,
    5: 40,
    6: 48,
    7: 56,
    8: 64,
    9: 72,
    10: 80,
    12: 96,
    16: 128,
    20: 160,
    24: 192,
    32: 256,
  },

  inset: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
} as const;

const borderRadius = {
  none: "0px",
  xs: "4px",
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "24px",
  "3xl": "32px",
  full: "9999px",
} as const;

const fonts = {
  regular: "AvenirNext-Regular",
  medium: "AvenirNext-Medium",
  bold: "AvenirNext-Bold",
};

const borders = {
  width: {
    none: 0,
    thin: 1,
    medium: 2,
    thick: 3,
  },
  style: {
    solid: "solid" as const,
    dashed: "dashed" as const,
    dotted: "dotted" as const,
  },
} as const;

const shadows = {
  sm: {
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

const animations = {
  duration: {
    instant: 0,
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    easeIn: "ease-in" as const,
    easeOut: "ease-out" as const,
    easeInOut: "ease-in-out" as const,
    linear: "linear" as const,
  },
} as const;

const designSystem = {
  colors,
  typography,
  spacing,
  borderRadius,
  borders,
  shadows,
  animations,
} as const;

export {
  colors,
  typography,
  spacing,
  borderRadius,
  borders,
  shadows,
  animations,
  fonts,
};
export default designSystem;
