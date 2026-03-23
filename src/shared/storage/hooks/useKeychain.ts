import { useCallback, useState } from "react";
import * as Keychain from "react-native-keychain";

export const useKeychain = () => {
  const [isLoading, setIsLoading] = useState(false);

  const setCredentials = useCallback(
    async (username: string, password: string): Promise<boolean> => {
      setIsLoading(true);
      try {
        const result = await Keychain.setGenericPassword(username, password);
        return result !== false;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const getCredentials = useCallback(async (): Promise<{
    username: string;
    password: string;
  } | null> => {
    setIsLoading(true);
    try {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        return {
          username: credentials.username,
          password: credentials.password,
        };
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetCredentials = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    try {
      const result = await Keychain.resetGenericPassword();
      return result;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    setCredentials,
    getCredentials,
    resetCredentials,
  };
};
