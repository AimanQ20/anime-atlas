import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDqT23Se0DTefPlLueWx3we3SAxy2z8quA",
  authDomain: "anime-atlas-cecb0.firebaseapp.com",
  projectId: "anime-atlas-cecb0",
  storageBucket: "anime-atlas-cecb0.firebasestorage.app",
  messagingSenderId: "697571144036",
  appId: "1:697571144036:web:69640d653c52aef4030a71",
  measurementId: "G-CWFB0Q7LX6"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

export default app

