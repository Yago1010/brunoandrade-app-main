import { getAnalytics, isSupported } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { initializeAuth, getAuth, Auth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

import { ReactNativeAsyncStoragePersistence } from "./firebasePersistence";

//Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5yxZ1snbpFxJVfhCAg9MZ-lesxvvrwdc",
  authDomain: "get-out-app-14f42.firebaseapp.com",
  projectId: "get-out-app-14f42",
  storageBucket: "get-out-app-14f42.firebasestorage.app",
  messagingSenderId: "708709298557",
  appId: "1:708709298557:web:8895bdc8a53e0df2399c14",
  measurementId: "G-2V6839JYYE",
};

//Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize Auth with AsyncStorage persistence for React Native
//This ensures the user session persists across app restarts
let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: ReactNativeAsyncStoragePersistence as any,
  });
} catch (error: any) {
  //Auth already initialized (e.g., during hot reload in development)
  if (error.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);

//Initialize Analytics (only if supported - doesn't work on all platforms)
let analytics: any = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export { analytics };
export default app;
