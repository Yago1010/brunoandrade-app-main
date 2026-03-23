import type { NavigationState } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";

import { storage, storageKeys } from "../../../app/config/mmkv";

interface INavigationPersistenceState {
  isLoading: boolean;
  initialState: NavigationState | null;
  isReady: boolean;
}

interface IUseNavigationPersistenceReturn extends INavigationPersistenceState {
  onStateChange: (state: NavigationState | undefined) => void;
  clearPersistedState: () => void;
  enablePersistence: () => void;
  disablePersistence: () => void;
  isPersistenceEnabled: boolean;
}

export const useNavigationPersistence = (): IUseNavigationPersistenceReturn => {
  const [state, setState] = useState<INavigationPersistenceState>({
    isLoading: true,
    initialState: null,
    isReady: false,
  });

  const [isPersistenceEnabled, setIsPersistenceEnabled] = useState(true);

  const isValidNavigationState = useCallback(
    (state: unknown): state is NavigationState => {
      if (!state || typeof state !== "object") {
        return false;
      }

      const navigationState = state as Record<string, unknown>;

      return (
        typeof navigationState.key === "string" &&
        typeof navigationState.index === "number" &&
        Array.isArray(navigationState.routes) &&
        navigationState.routes.length > 0
      );
    },
    []
  );

  const saveNavigationState = useCallback(
    (navigationState: NavigationState) => {
      if (!isPersistenceEnabled) {
        return;
      }

      try {
        const stateString = JSON.stringify(navigationState);

        if (isValidNavigationState(navigationState)) {
          storage.set(storageKeys.NAVIGATION_STATE, stateString);
        }
      } catch {}
    },
    [isPersistenceEnabled, isValidNavigationState]
  );

  const loadNavigationState =
    useCallback(async (): Promise<NavigationState | null> => {
      if (!isPersistenceEnabled) {
        return null;
      }

      try {
        const stateString = storage.getString(storageKeys.NAVIGATION_STATE);

        if (!stateString) {
          return null;
        }

        const state = JSON.parse(stateString) as NavigationState;

        if (isValidNavigationState(state)) {
          const currentRoute = state.routes[state.index];
          if (currentRoute?.name === "Conversation") {
            const homeRouteIndex = state.routes.findIndex(
              (r) => r.name === "Home"
            );
            if (homeRouteIndex !== -1) {
              return {
                ...state,
                index: homeRouteIndex,
              };
            }
          }
          return state;
        }

        storage.delete(storageKeys.NAVIGATION_STATE);
        return null;
      } catch {
        storage.delete(storageKeys.NAVIGATION_STATE);
        return null;
      }
    }, [isPersistenceEnabled, isValidNavigationState]);

  const loadInitialState = useCallback(async () => {
    if (!isPersistenceEnabled) {
      setState({
        isLoading: false,
        initialState: null,
        isReady: true,
      });
      return;
    }

    try {
      const initialState = await loadNavigationState();

      setState({
        isLoading: false,
        initialState,
        isReady: true,
      });
    } catch {
      setState({
        isLoading: false,
        initialState: null,
        isReady: true,
      });
    }
  }, [isPersistenceEnabled, loadNavigationState]);

  const onStateChange = useCallback(
    (navigationState: NavigationState | undefined) => {
      if (navigationState && isPersistenceEnabled) {
        saveNavigationState(navigationState);
      }
    },
    [isPersistenceEnabled, saveNavigationState]
  );

  const clearPersistedState = useCallback(() => {
    try {
      storage.delete(storageKeys.NAVIGATION_STATE);
      setState((prev) => ({
        ...prev,
        initialState: null,
      }));
    } catch {}
  }, []);

  const enablePersistence = useCallback(() => {
    setIsPersistenceEnabled(true);
    storage.set(storageKeys.NAVIGATION_PERSISTENCE, "true");
  }, []);

  const disablePersistence = useCallback(() => {
    setIsPersistenceEnabled(false);
    clearPersistedState();
    storage.set(storageKeys.NAVIGATION_PERSISTENCE, "false");
  }, [clearPersistedState]);

  useEffect(() => {
    loadInitialState();
  }, [loadInitialState]);

  return {
    ...state,
    onStateChange,
    clearPersistedState,
    enablePersistence,
    disablePersistence,
    isPersistenceEnabled,
  };
};
