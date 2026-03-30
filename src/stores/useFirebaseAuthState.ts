import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { useEffect, useState } from "react";
import { create } from "zustand";

import { auth } from "../app/config/firebase";
import { firebaseAuthService } from "../services/firebase/authService";
import { firestoreService } from "../services/firebase/firestoreService";

import type { IAuthUser } from "./types/auth";

interface IFirebaseAuthState {
  isAuthenticated: boolean;
  user: IAuthUser | null;
  isLoading: boolean;
  logout: () => Promise<void>;
  setUser: (user: IAuthUser) => void;
  refreshUser: () => Promise<void>;
}

export const useFirebaseAuthStore = create<IFirebaseAuthState>((set, get) => ({
  isAuthenticated: false,
  user: null,
  isLoading: true,
  logout: async () => {
    try {
      await firebaseAuthService.signOut();
      set({ isAuthenticated: false, user: null });
    } catch (error) {
      console.error("[FirebaseAuth] Logout error:", error);
      set({ isAuthenticated: false, user: null });
    }
  },
  setUser: (user: IAuthUser) => {
    set({ user, isAuthenticated: !!user });
  },
  refreshUser: async () => {
    const firebaseUser = auth.currentUser;

    if (!firebaseUser) {
      const currentState = get();
      if (currentState.isAuthenticated || currentState.user) {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
      return;
    }

    try {
      const userProfile = await firestoreService.getUserProfile(
        firebaseUser.uid
      );

      const currentState = get();
      let newUserData: IAuthUser;

      if (userProfile) {
        newUserData = {
          id: firebaseUser.uid,
          email: firebaseUser.email || userProfile.email || "",
          name: userProfile.displayName || firebaseUser.displayName || "User",
          avatar: userProfile.photoURL || firebaseUser.photoURL || undefined,
          app_id: userProfile.appId || firebaseUser.uid,
          subscription_active: userProfile.isPremium || false,
          subscription_trial: false,
          subscription_expires_at: "",
          quizCompleted: userProfile.quizCompleted || false,
          isPremium: userProfile.isPremium || false,
        };
      } else {
        newUserData = {
          id: firebaseUser.uid,
          email: firebaseUser.email || "",
          name: firebaseUser.displayName || "User",
          avatar: firebaseUser.photoURL || undefined,
          app_id: firebaseUser.uid,
          subscription_active: false,
          subscription_trial: false,
          subscription_expires_at: "",
          quizCompleted: false,
          isPremium: false,
        };
      }

      const hasChanged =
        !currentState.user ||
        currentState.user.id !== newUserData.id ||
        currentState.user.quizCompleted !== newUserData.quizCompleted ||
        currentState.user.isPremium !== newUserData.isPremium ||
        currentState.user.email !== newUserData.email ||
        currentState.isLoading !== false;

      if (hasChanged) {
        set({ user: newUserData, isAuthenticated: true, isLoading: false });
      }
    } catch (error) {
      console.error("[FirebaseAuth] Error refreshing user:", error);
      const currentState = get();
      if (currentState.isAuthenticated || currentState.user) {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    }
  },
}));

export const useAuthState = () => {
  const store = useFirebaseAuthStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser: FirebaseUser | null) => {
        if (firebaseUser) {
          await useFirebaseAuthStore.getState().refreshUser();
        } else {
          const current = useFirebaseAuthStore.getState();
          if (current.user?.id === "dev-user") {
            if (!isInitialized) {
              setIsInitialized(true);
            }
            return;
          }
          useFirebaseAuthStore.setState({
            isAuthenticated: false,
            user: null,
            isLoading: false,
          });
        }

        if (!isInitialized) {
          setIsInitialized(true);
        }
      }
    );

    return () => unsubscribe();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isAuthenticated: store.isAuthenticated,
    user: store.user,
    isLoading: store.isLoading || !isInitialized,
    logout: store.logout,
    setUser: store.setUser,
    refreshUser: store.refreshUser,
    login: async (uid: string, userData?: IAuthUser) => {
      if (userData) {
        store.setUser(userData);
      } else {
        await store.refreshUser();
      }
    },
    clearAuth: () => {
      useFirebaseAuthStore.setState({
        isAuthenticated: false,
        user: null,
      });
    },
    token: null,
    getUserFromToken: () => store.user,
  };
};

export const getAuthState = () => useFirebaseAuthStore.getState();
