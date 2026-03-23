import { appleAuth } from "@invertase/react-native-apple-authentication";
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

const configureGoogleSignIn = async () => {
  if (googleSignInConfigured) return;

  try {
    const { GoogleSignin } =
      await import("@react-native-google-signin/google-signin");
    GoogleSignin.configure({
      webClientId:
        "708709298557-1dugbg0pef9fkp8slmd4m47ss79p8udg.apps.googleusercontent.com",
      iosClientId:
        "708709298557-o63uue8knet0taebs2poqlh0fnkirvbb.apps.googleusercontent.com",
    });

    googleSignInConfigured = true;
  } catch {
    //Silently fail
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

      await GoogleSignin.signIn();
      const googleUser = await GoogleSignin.getCurrentUser();

      if (!googleUser?.idToken) {
        throw new Error("Falha ao obter token do Google");
      }

      const googleCredential = GoogleAuthProvider.credential(
        googleUser.idToken
      );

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

      throw error;
    }
  },
};
