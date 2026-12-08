import { initializeApp, getApp, getApps } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
  browserLocalPersistence,
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: "AIzaSyCPusuZvr1UhiMv88v3-hL0IBcpNSMCTPE",
  authDomain: "fittrack-5bd21.firebaseapp.com",
  projectId: "fittrack-5bd21",
  storageBucket: "fittrack-5bd21.firebasestorage.app",
  messagingSenderId: "786099317780",
  appId: "1:786099317780:web:edff9b1739cc76b7af8b01"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence: Platform.OS === 'web'
      ? browserLocalPersistence
      : getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === 'auth/already-initialized') {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { auth, db };