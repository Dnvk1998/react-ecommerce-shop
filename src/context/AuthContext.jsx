import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const STORAGE_KEY = "react-shop-user";

export function AuthProvider({ children }) {
  // Load user from localStorage on first render
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (err) {
      console.error("Error reading user from storage", err);
      return null;
    }
  });

  // Whenever user changes, sync to localStorage
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (err) {
      console.error("Error writing user to storage", err);
    }
  }, [user]);

  // Fake login: just save username
  const login = (username) => {
    setUser({ username });
  };

  const logout = () => {
    setUser(null);
    // we only clear auth here; cart / wishlist can decide if they want to clear or not
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
