import { create } from "zustand";
import { persist } from "zustand/middleware";

import { zustandMMKVAdapter } from "../app/config/mmkv";
import type { IUserData } from "../services/firebase/firestoreService";
import type { ILeadData } from "../services/firebase/leadService";

export type UserType = "lead" | "user" | null;

export interface ILeadState {
  appId: string | null;
  userType: UserType;
  leadData: ILeadData | null;
  userData: IUserData | null;
  quizData: Record<string, string | boolean | number | string[]>;

  setAppId: (appId: string) => void;
  setUserType: (type: UserType) => void;
  setLeadData: (data: ILeadData | null) => void;
  setUserData: (data: IUserData | null) => void;
  updateQuizData: (
    data: Record<string, string | boolean | number | string[]>
  ) => void;
  clearQuizData: () => void;
  reset: () => void;
}

export const useLeadState = create<ILeadState>()(
  persist(
    (set, get) => ({
      appId: null,
      userType: null,
      leadData: null,
      userData: null,
      quizData: {},

      setAppId: (appId: string) => {
        set({ appId });
      },

      setUserType: (type) => {
        set({ userType: type });
      },

      setLeadData: (data) => {
        set({ leadData: data });
      },

      setUserData: (data) => {
        set({ userData: data });
      },

      updateQuizData: (data) => {
        const currentQuizData = get().quizData;
        set({
          quizData: {
            ...currentQuizData,
            ...data,
          },
        });
      },

      clearQuizData: () => {
        set({ quizData: {} });
      },

      reset: () => {
        set({
          appId: null,
          userType: null,
          leadData: null,
          userData: null,
          quizData: {},
        });
      },
    }),
    {
      name: "lead-state",
      storage: zustandMMKVAdapter,
    }
  )
);
