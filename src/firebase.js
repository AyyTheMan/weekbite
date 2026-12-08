/**
 * File: src/firebase.js
 * Purpose: Initializes the Firebase app and exports the Firebase Authentication instance.
 * Setup: Replace the placeholder values inside `firebaseConfig` with the credentials
 *        from your own Firebase Console (Project Settings -> Your apps -> Web app).
 */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Firebase web app configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQRRosHJyxZKqPpKQCHb8HSwN0ccLfKq4",
  authDomain: "cpit405-finalproject.firebaseapp.com",
  projectId: "cpit405-finalproject",
  storageBucket: "cpit405-finalproject.firebasestorage.app",
  messagingSenderId: "1090769125723",
  appId: "1:1090769125723:web:3f279e053fa08a0631da7e",
  measurementId: "G-EWK99YE21Z",
};

// Initialize Firebase and export the auth service for use in AuthContext
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
