// ===================================
// OLD IMPLEMENTATION (Rollback Version)
// ===================================
// Uncomment this entire block if rollback is needed
// Comment out the NEW IMPLEMENTATION section below

/*
// src/firebase.ts
// Import the functions you need from the SDKs you need

import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics, isSupported } from 'firebase/analytics'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

const app = initializeApp(firebaseConfig)

// Optional: only initialize analytics if supported
let analytics: ReturnType<typeof getAnalytics> | null = null
isSupported().then((yes) => {
  if (yes) {
    analytics = getAnalytics(app)
  }
})

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)
export { analytics }
*/

// ===================================
// NEW MULTI-PLATFORM IMPLEMENTATION
// ===================================
// Comment out this section and uncomment OLD IMPLEMENTATION above if rollback is needed
//
// ARCHITECTURE:
// - Legacy: Uses VITE_FIREBASE_* variables (backward compatibility)
// - GS97: Uses VITE_GS97_FIREBASE_* for both auth and data (gs97.web.app)
// - KD: Uses VITE_KD_FIREBASE_* for both auth and data (kd.web.app)
//
// PLATFORM SELECTION:
// Controlled by VITE_BUILD_PLATFORM environment variable
// Values: 'legacy' | 'gs97' | 'kd'
//
// FIREBASE PROJECTS:
// - kd-schoolsync: SaaS platform (kd)
// - schoolsync-4277c: Makunudhoo School (gs97)

import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics, isSupported } from 'firebase/analytics'
import type { FirebaseApp } from 'firebase/app'

// Platform detection from environment
const BUILD_PLATFORM = import.meta.env.VITE_BUILD_PLATFORM || 'legacy'

// Firebase configuration builders
const getLegacyConfig = () => ({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
})

const getGs97Config = () => ({
  apiKey: import.meta.env.VITE_GS97_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_GS97_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_GS97_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_GS97_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_GS97_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_GS97_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_GS97_FIREBASE_MEASUREMENT_ID,
})

const getKdAuthConfig = () => ({
  apiKey: import.meta.env.VITE_KD_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_KD_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_KD_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_KD_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_KD_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_KD_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_KD_FIREBASE_MEASUREMENT_ID,
})

// Initialize Firebase apps based on platform
let authApp: FirebaseApp
let dataApp: FirebaseApp

if (BUILD_PLATFORM === 'legacy') {
  // Legacy: Single Firebase app using original variables
  console.log('Initializing Legacy Firebase Configuration')
  const config = getLegacyConfig()
  authApp = initializeApp(config, 'legacy')
  dataApp = authApp
} else if (BUILD_PLATFORM === 'gs97') {
  // GS97: Single Firebase app for Makunudhoo School
  console.log('Initializing GS97 Platform (Makunudhoo School)')
  const config = getGs97Config()
  authApp = initializeApp(config, 'gs97')
  dataApp = authApp
} else if (BUILD_PLATFORM === 'kd') {
  // KD: Single Firebase app (auth and data from kd-schoolsync)
  console.log('Initializing KD Platform (Auth: kd, Data: kd)')
  const config = getKdAuthConfig()
  authApp = initializeApp(config, 'kd-auth')
  dataApp = authApp  // Same project for both auth and data
} else {
  // Fallback to legacy
  console.warn('Unknown BUILD_PLATFORM, falling back to legacy configuration')
  const config = getLegacyConfig()
  authApp = initializeApp(config, 'fallback')
  dataApp = authApp
}

// Initialize Firebase Analytics
let analytics: ReturnType<typeof getAnalytics> | null = null
isSupported().then((yes) => {
  if (yes) {
    analytics = getAnalytics(authApp)
    console.log(`Firebase Analytics initialized for ${BUILD_PLATFORM} platform`)
  }
})

// Firebase service exports (same interface as legacy implementation)
export const auth = getAuth(authApp)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(dataApp)
export { analytics }

// Platform configuration for application use
export const platformConfig = {
  buildPlatform: BUILD_PLATFORM,
  isLegacy: BUILD_PLATFORM === 'legacy',
  isGs97: BUILD_PLATFORM === 'gs97',
  isKd: BUILD_PLATFORM === 'kd'
}

// Development debugging
if (import.meta.env.DEV) {
  console.log('Firebase Configuration Debug:', {
    platform: BUILD_PLATFORM
  })
}
