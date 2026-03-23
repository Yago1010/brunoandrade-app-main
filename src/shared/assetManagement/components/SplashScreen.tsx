import LottieView from "lottie-react-native";
import React from "react";
import { View, StyleSheet } from "react-native";

import { ASSETS } from "../../../app/constants/assets";
import { protocolPreloadService } from "../../../services/preload/protocolPreloadService";
import { useFirebaseAuthStore } from "../../../stores/useFirebaseAuthState";
import { useAssetPreload } from "../hooks/useAssetPreload";
import type { ISplashScreenProps } from "../types";

export const SplashScreen: React.FC<ISplashScreenProps> = ({ onReady }) => {
  const { isLoading, isPreloaded } = useAssetPreload();
  const { isAuthenticated, user } = useFirebaseAuthStore();
  const animationRef = React.useRef<LottieView>(null);
  const preloadStartedRef = React.useRef(false);

  React.useEffect(() => {
    if (isPreloaded && !isLoading) {
      animationRef.current?.play();

      if (isAuthenticated && user?.id && !preloadStartedRef.current) {
        preloadStartedRef.current = true;
        
        const startTime = Date.now();
        const MIN_ANIMATION_TIME = 1500;

        const preloadPromise = protocolPreloadService
          .preloadProtocolsAndImages()
          .then((success) => {
            if (success) {
            } else {
              //eslint-disable-next-line no-console
              console.warn(
                "⚠️ [SplashScreen] Pré-carregamento concluído com erros"
              );
            }
          })
          .catch((error) => {
            //eslint-disable-next-line no-console
              console.error("❌ [SplashScreen] Erro no pré-carregamento:", error);
          });

        Promise.race([
          preloadPromise,
          new Promise((resolve) => setTimeout(resolve, 3000)),
        ]).then(() => {
          const elapsed = Date.now() - startTime;
          const remaining = Math.max(0, MIN_ANIMATION_TIME - elapsed);
          if (remaining > 0) {
            setTimeout(onReady, remaining);
          } else {
            onReady();
          }
        });
      } else {
        const timer = setTimeout(onReady, 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [isPreloaded, isLoading, onReady, isAuthenticated, user?.id]);

  return (
    <View style={styles.container}>
      <LottieView
        ref={animationRef}
        source={ASSETS.animation.bat}
        autoPlay
        loop={false}
        style={styles.animation}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
  },
  animation: {
    width: 300,
    height: 300,
  },
});
