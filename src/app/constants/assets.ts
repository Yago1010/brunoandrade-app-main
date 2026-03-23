export const ASSETS = {
  animation: {
    welcome: require("../../../assets/animation/welcomeAnimation.json"),
    main: require("../../../assets/animation/mainFroide.json"),
    bat: require("../../../assets/animation/bat.json"),
  },
  images: {
    favicon: require("../../../assets/icone.png"),
    splash: require("../../../assets/splash.png"),
    logo: require("../../../assets/icone.png"),
  },
  tabIcons: {
    home: require("../../../assets/bottomNavigation/new-home.svg"),
    rewards: require("../../../assets/bottomNavigation/rewards.svg"),
    user: require("../../../assets/bottomNavigation/user.svg"),
  },
  home: {
    background: require("../../../assets/home/background.png"),
  },
  welcome: {
    background: require("../../../assets/welcome/background.png"),
    suit: require("../../../assets/welcome/new-suit.svg"),
    apple: require("../../../assets/welcome/apple.svg"),
    google: require("../../../assets/welcome/google.svg"),
  },
  fonts: {
    gebukRegular: require("../../../assets/fonts/Gebuk-Regular.ttf"),
  },
  wallpapers: {
    one: require("../../../assets/wallpapers/one.png"),
    two: require("../../../assets/wallpapers/two.png"),
    three: require("../../../assets/wallpapers/three.png"),
    four: require("../../../assets/wallpapers/four.png"),
    five: require("../../../assets/wallpapers/five.png"),
    six: require("../../../assets/wallpapers/six.png"),
    seven: require("../../../assets/wallpapers/seven.png"),
    eight: require("../../../assets/wallpapers/eight.png"),
    nine: require("../../../assets/wallpapers/nine.png"),
  },
  beforeAfter: {
    protocol: require("../../../assets/before-after/before-after-protocol.png"),
    stars: require("../../../assets/before-after/stars.png"),
  },
  prePaywall: {
    background: require("../../../assets/pre-paywall/background.png"),
  },
} as const;
