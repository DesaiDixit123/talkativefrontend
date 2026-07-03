import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getAnalytics } from 'firebase/analytics'

import {
  firebase_apiKey,
  firebase_appId,
  firebase_authDomain,
  firebase_measurementId,
  firebase_messagingSenderId,
  firebase_projectId,
  firebase_storageBucket
} from '@/config'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: firebase_apiKey,
  authDomain: firebase_authDomain,
  projectId: firebase_projectId,
  storageBucket: firebase_storageBucket,
  messagingSenderId: firebase_messagingSenderId,
  appId: firebase_appId,
  measurementId: firebase_measurementId
}

// Full Config Diagnostic Log (Compare this with your Firebase Console)
console.log('Firebase Configuration Check:', firebaseConfig)

// Initialize Firebase
let app
let auth
let analytics

try {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp()
  auth = getAuth(app)
  
  // Analytics is only supported in browser and needs a valid measurementId
  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    analytics = getAnalytics(app)
  }
  
  console.log('Firebase initialized successfully')
} catch (error) {
  console.error('Firebase initialization error:', error)
}

export { auth, analytics }
export default app