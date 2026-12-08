/**
 * File: src/contexts/AuthContext.jsx
 * Purpose: Provides Firebase authentication state (`user`, `loading`) and helper
 *          functions (`signup`, `login`, `logout`) to the entire app via React Context.
 * Props:
 *   - AuthProvider({ children }): wraps the app so child components can call `useAuth()`.
 */

import { createContext, useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Listen for Firebase login/logout changes on initial load and whenever auth state updates
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Clean up the listener when AuthProvider unmounts
    return () => unsubscribe();
  }, []);

  // Create a new user account with email and password
  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  // Sign in an existing user with email and password
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Sign out the currently logged-in user
  function logout() {
    return signOut(auth);
  }

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook so any component can easily read auth state and actions
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
