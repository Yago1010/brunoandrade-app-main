import { create } from "zustand";
import { persist } from "zustand/middleware";

import { zustandMMKVAdapter } from "../app/config/mmkv";

import type { IGlobalAppState } from "./types/app";

export const useGlobalAppState = create<IGlobalAppState>()(
  persist(
    (set, get) => ({
      isLoading: false,
      language: "pt",
      theme: "light",
      isFirstTime: true,
      setLoading: (loading) => set({ isLoading: loading }),
      setLanguage: (language) => {
        const currentLanguage = get().language;
        if (currentLanguage !== language) {
          set({ language });
        }
      },
      setTheme: (theme) => set({ theme }),
      setFirstTime: (firstTime) => {
        set({ isFirstTime: firstTime });
      },
      updateLastAccess: () => {},
    }),
    {
      name: "global-app-state",
      storage: zustandMMKVAdapter,
    }
  )
);

export const useLanguageSelector = () =>
  useGlobalAppState((state) => state.language);
export const useSetLanguage = () =>
  useGlobalAppState((state) => state.setLanguage);

export type { IGlobalAppState };
