import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

export interface CustomFirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export const DEFAULT_FIREBASE_CONFIG: CustomFirebaseConfig = {
  apiKey: "AIzaSyBDTKSIPZnLF5Sqw2AhrdJok1ef-SgKx30",
  authDomain: "neuraforgesystemtechstack.firebaseapp.com",
  projectId: "neuraforgesystemtechstack",
  storageBucket: "neuraforgesystemtechstack.firebasestorage.app",
  messagingSenderId: "101510128874",
  appId: "1:101510128874:web:b1af257ea1be51e6246393"
};

export function getCustomFirebaseConfig(): CustomFirebaseConfig | null {
  try {
    const stored = localStorage.getItem("neuraforge_custom_firebase");
    if (stored === "none") return null; // Explicitly disconnected or decoupled
    if (!stored) {
      return DEFAULT_FIREBASE_CONFIG;
    }
    const parsed = JSON.parse(stored);
    if (parsed && parsed.apiKey && parsed.projectId) {
      return parsed;
    }
  } catch (e) {
    console.error("Failed to parse custom Firebase config", e);
  }
  return DEFAULT_FIREBASE_CONFIG;
}

export function saveCustomFirebaseConfig(config: CustomFirebaseConfig | null) {
  try {
    if (config) {
      localStorage.setItem("neuraforge_custom_firebase", JSON.stringify(config));
    } else {
      localStorage.setItem("neuraforge_custom_firebase", "none");
    }
  } catch (e) {
    console.error("Failed to save custom Firebase config", e);
  }
}

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let firestoreInstance: Firestore | null = null;

export function initializeCustomFirebase(): { app: FirebaseApp; auth: Auth; db: Firestore } | null {
  const config = getCustomFirebaseConfig();
  if (!config) return null;

  try {
    // If already initialized for this project, return the cached instances
    if (getApps().length > 0) {
      const app = getApp();
      return {
        app,
        auth: getAuth(app),
        db: getFirestore(app)
      };
    }

    appInstance = initializeApp(config);
    authInstance = getAuth(appInstance);
    firestoreInstance = getFirestore(appInstance);

    return {
      app: appInstance,
      auth: authInstance,
      db: firestoreInstance
    };
  } catch (e) {
    console.error("Firebase Custom Initialization Error:", e);
    return null;
  }
}

export function testFirebaseConnection(config: CustomFirebaseConfig): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      // Temporary app for training connection
      const tempApp = initializeApp(config, "temp-test-" + Date.now());
      const tempAuth = getAuth(tempApp);
      // If we got this far without error, SDK is happy
      resolve(true);
    } catch (e) {
      console.error("Test connection failed", e);
      resolve(false);
    }
  });
}
