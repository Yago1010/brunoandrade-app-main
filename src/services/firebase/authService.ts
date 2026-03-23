import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User,
  updateProfile,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../../app/config/firebase";

export const firebaseAuthService = {
  async signUp(
    email: string,
    password: string,
    displayName?: string
  ): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (displayName && userCredential.user) {
        await updateProfile(userCredential.user, { displayName });
      }

      return userCredential.user;
    } catch (error: any) {
      console.error("❌ [Firebase Auth] Sign up error:", error);
      throw error;
    }
  },

  async signIn(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      return userCredential.user;
    } catch (error: any) {
      console.error("❌ [Firebase Auth] Sign in error:", error);
      throw error;
    }
  },

  async signOut(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error: any) {
      console.error("❌ [Firebase Auth] Sign out error:", error);
      throw error;
    }
  },

  async resetPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error: any) {
      console.error("❌ [Firebase Auth] Reset password error:", error);
      throw error;
    }
  },

  getCurrentUser(): User | null {
    return auth.currentUser;
  },

  async updateUserProfile(updates: {
    displayName?: string;
    photoURL?: string;
  }): Promise<void> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("No user logged in");

      await updateProfile(user, updates);
    } catch (error: any) {
      console.error("❌ [Firebase Auth] Update profile error:", error);
      throw error;
    }
  },
};
