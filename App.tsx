import "react-native-gesture-handler";
import { useFonts } from "expo-font";
import React, { useMemo } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider } from "styled-components/native";

import "./src/app/config/i18n";
import { getAppFontMap } from "./src/app/config/loadAppFonts";
import { RootNavigator as AppRootNavigator } from "./src/app/navigation/rootNavigator";
import { GlobalModals } from "./src/shared/components/GlobalModals";
import { useI18nSync } from "./src/shared/i18n";
import designSystem from "./src/shared/ui/styles/designSystem";

const BootstrapGate: React.FC = () => {
  const fontMap = useMemo(() => getAppFontMap(), []);
  const [fontsLoaded] = useFonts(fontMap);
  const { isInitialized } = useI18nSync();

  if (!fontsLoaded || !isInitialized) {
    return <View style={styles.loadingScreen} />;
  }

  return (
    <ThemeProvider theme={designSystem}>
      <NavigationContainer>
        <AppRootNavigator />
        <GlobalModals />
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor="#000000" />
        <BootstrapGate />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: "#000000",
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: "#000000",
  },
});
