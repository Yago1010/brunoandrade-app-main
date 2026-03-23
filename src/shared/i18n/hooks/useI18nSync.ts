import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { useGlobalAppState } from "../../../stores/globalApp";

export const useI18nSync = () => {
  const { i18n } = useTranslation();
  const hasInitialized = useRef(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const syncLanguages = async () => {
      if (hasInitialized.current) return;

      const globalAppStore = useGlobalAppState.getState();
      const hasHydrated = useGlobalAppState.persist?.hasHydrated?.();
      const currentI18nLanguage = i18n.language;
      const storedLanguage = globalAppStore.language;

      if (
        hasHydrated &&
        storedLanguage &&
        storedLanguage !== currentI18nLanguage
      ) {
        await i18n.changeLanguage(storedLanguage);
        hasInitialized.current = true;
        setIsInitialized(true);
      } else if (!hasHydrated) {
        const unsubscribe = useGlobalAppState.persist?.onFinishHydration?.(
          () => {
            if (!hasInitialized.current) {
              syncLanguages();
            }
          }
        );
        return unsubscribe;
      } else {
        hasInitialized.current = true;
        setIsInitialized(true);
      }
    };

    syncLanguages();
  }, []);

  return {
    isInitialized,
  };
};
