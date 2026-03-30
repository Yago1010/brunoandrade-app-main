import { appleAuth } from "@invertase/react-native-apple-authentication";
import Constants from "expo-constants";
import { Platform } from "react-native";
import {
  signInWithCredential,
  OAuthProvider,
  GoogleAuthProvider,
} from "firebase/auth";

import { auth } from "../../app/config/firebase";

export interface IOAuthResult {
  uid: string;
  email?: string;
  name?: string;
  isNewUser: boolean;
}

let googleSignInConfigured = false;

function resolveGoogleWebClientId(): string {
  return (
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
    (Constants.expoConfig?.extra as { googleWebClientId?: string } | undefined)
      ?.googleWebClientId ||
    "708709298557-1dugbg0pef9fkp8slmd4m47ss79p8udg.apps.googleusercontent.com"
  );
}

function resolveGoogleIosClientId(): string {
  return (
    process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ||
    (Constants.expoConfig?.extra as { googleIosClientId?: string } | undefined)
      ?.googleIosClientId ||
    "708709298557-o63uue8knet0taebs2poqlh0fnkirvbb.apps.googleusercontent.com"
  );
}

const configureGoogleSignIn = async () => {
  if (googleSignInConfigured) return;

  const { GoogleSignin } =
    await import("@react-native-google-signin/google-signin");

  try {
    GoogleSignin.configure({
      webClientId: resolveGoogleWebClientId(),
      iosClientId: resolveGoogleIosClientId(),
    });
    googleSignInConfigured = true;
  } catch (e) {
    console.warn("[OAuth] GoogleSignin.configure falhou:", e);
    throw e;
  }
};

export const oauthService = {
  async signInWithApple(): Promise<IOAuthResult> {
    try {
      if (!appleAuth.isSupported) {
        throw new Error("Apple Sign-In não está disponível neste dispositivo");
      }

      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      if (!appleAuthRequestResponse.identityToken) {
        throw new Error("Apple Sign-In foi cancelado");
      }

      const { identityToken, nonce } = appleAuthRequestResponse;
      const appleCredential = new OAuthProvider("apple.com").credential({
        idToken: identityToken,
        rawNonce: nonce,
      });

      const userCredential = await signInWithCredential(auth, appleCredential);
      const user = userCredential.user;
      const isNewUser =
        (userCredential as any).additionalUserInfo?.isNewUser || false;

      let name: string | undefined;
      if (appleAuthRequestResponse.fullName) {
        const { givenName, familyName } = appleAuthRequestResponse.fullName;
        const fullNameString = `${givenName || ""} ${familyName || ""}`.trim();
        name = fullNameString || undefined;
      }

      if (!name && user.providerData) {
        const appleProvider = user.providerData.find(
          (provider) => provider.providerId === "apple.com"
        );
        if (appleProvider?.displayName) {
          name = appleProvider.displayName;
        }
      }

      const finalName =
        name ||
        user.displayName ||
        user.providerData?.find((p) => p.displayName)?.displayName ||
        undefined;

      return {
        uid: user.uid,
        email: user.email || appleAuthRequestResponse.email || undefined,
        name: finalName,
        isNewUser,
      };
    } catch (error: any) {
      console.error("❌ [OAuth] Apple Sign-In error:", error);

      if (error.code === appleAuth.Error.CANCELED) {
        throw new Error("Apple Sign-In foi cancelado");
      }

      throw error;
    }
  },

  async signInWithGoogle(): Promise<IOAuthResult> {
    try {
      await configureGoogleSignIn();

      const { GoogleSignin } =
        await import("@react-native-google-signin/google-signin");

      if (Platform.OS === "android") {
        await GoogleSignin.hasPlayServices({
          showPlayServicesUpdateDialog: true,
        });
      }

      const signInResult = await GoogleSignin.signIn();

      if (signInResult.type !== "success") {
        throw new Error("Google Sign-In foi cancelado");
      }

      let idToken = signInResult.data.idToken;
      if (!idToken) {
        const tokens = await GoogleSignin.getTokens();
        idToken = tokens.idToken;
      }

      if (!idToken) {
        throw new Error(
          "Falha ao obter token do Google. No Android: confira no Firebase Console se o SHA-1 de debug/release do app está cadastrado e se o Web Client ID está correto (EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID)."
        );
      }

      const googleCredential = GoogleAuthProvider.credential(idToken);

      const userCredential = await signInWithCredential(auth, googleCredential);
      const user = userCredential.user;
      const isNewUser =
        (userCredential as any).additionalUserInfo?.isNewUser || false;

      return {
        uid: user.uid,
        email: user.email || undefined,
        name: user.displayName || undefined,
        isNewUser,
      };
    } catch (error: any) {
      console.error("❌ [OAuth] Google Sign-In error:", error);

      if (error.code === "SIGN_IN_CANCELLED") {
        throw new Error("Google Sign-In foi cancelado");
      }

      const msg = String(error?.message ?? error ?? "");
      const isDeveloperError =
        msg.includes("DEVELOPER_ERROR") ||
        error?.code === "10" ||
        error?.code === 10;

      if (Platform.OS === "android" && isDeveloperError) {
        throw new Error(
          "Google Sign-In (Android): configuração incompleta. No Firebase Console, abra o app Android com package com.weesoft.protocolobrucewayne e adicione a impressão SHA-1 (e SHA-256) do keystore de debug. No terminal: npm run android:sha. Depois baixe o google-services.json para android/app/ (opcional mas recomendado). Guia: docs/GOOGLE_SIGNIN_ANDROID.md"
        );
      }

      throw error;
    }
  },
};
