import { useCallback } from "react";
import { Linking } from "react-native";

export const useTerms = () => {
  const handleOpenTermsOfService = useCallback(() => {
    Linking.openURL("https://fitcalai.app/termos");
  }, []);

  const handleOpenPrivacyPolicy = useCallback(() => {
    Linking.openURL("https://fitcalai.app/privacidade");
  }, []);

  return {
    handleOpenTermsOfService,
    handleOpenPrivacyPolicy,
  };
};
