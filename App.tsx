import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import "./src/app/config/i18n";
import { RootNavigator as AppRootNavigator } from "./src/app/navigation/rootNavigator";
import { GlobalModals } from "./src/shared/components/GlobalModals";
import { useI18nSync } from "./src/shared/i18n";

const BootstrapGate: React.FC = () => {
  const { isInitialized } = useI18nSync();

  if (!isInitialized) {
    return <View style={styles.loadingScreen} />;
  }

  return (
    <NavigationContainer>
      <AppRootNavigator />
      <GlobalModals />
    </NavigationContainer>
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
