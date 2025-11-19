/**
 * Firebase Configuration and Initialization
 * 
 * This file initializes Firebase and exports the Firestore database instance.
 * Uses the modular Firebase SDK (v9+) for better tree-shaking and performance.
 */

// Import Firebase functions from the modular SDK
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics } from 'firebase/analytics'

/**
 * Firebase configuration object
 * 
 * This contains your Firebase project credentials.
 * These values are safe to expose in client-side code as they are
 * meant to be public. Firebase security is handled through Firestore Rules.
 */
const firebaseConfig = {
  apiKey: "AIzaSyDqT23Se0DTefPlLueWx3we3SAxy2z8quA",
  authDomain: "anime-atlas-cecb0.firebaseapp.com",
  projectId: "anime-atlas-cecb0",
  storageBucket: "anime-atlas-cecb0.firebasestorage.app",
  messagingSenderId: "697571144036",
  appId: "1:697571144036:web:69640d653c52aef4030a71",
  measurementId: "G-CWFB0Q7LX6"
}

/**
 * Initialize Firebase App
 * 
 * This creates a Firebase app instance using the configuration above.
 * The initializeApp function returns an app instance that we can use
 * to access Firebase services like Firestore, Authentication, etc.
 */
const app = initializeApp(firebaseConfig)

/**
 * Initialize Firebase Analytics (optional)
 * 
 * Analytics is initialized only if running in a browser environment.
 * This helps track user interactions and app usage.
 */
let analytics = null
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app)
}

/**
 * Initialize Firestore Database
 * 
 * getFirestore() returns a Firestore instance that we use to:
 * - Read data from collections
 * - Write data to collections
 * - Listen to real-time updates
 * 
 * This is the main database object we'll use throughout the app.
 */
const db = getFirestore(app)

/**
 * Export the Firestore database instance
 * 
 * Other components can import this to interact with Firestore:
 * import { db } from '../services/firebaseConfig'
 */
export { db }

/**
 * Export the app instance if needed for other Firebase services
 * (Authentication, Storage, etc.)
 */
export default app

/**
 * Export analytics instance (optional, for tracking)
 */
export { analytics }

