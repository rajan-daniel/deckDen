"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { apiFetch } from "./api";

type User = {
  id: number;
  username: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithToken: (token: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function loadUser(savedToken: string) {
    try {
      setUser(await apiFetch<User>("/me", { token: savedToken }));
      setToken(savedToken);
    } catch {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      loadUser(savedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  async function loginWithToken(newToken: string) {
    localStorage.setItem("token", newToken);
    await loadUser(newToken);
  }

  async function login(email: string, password: string) {
    const result = await apiFetch<{ access_token: string }>("/login", {
      method: "POST",
      body: { email, password },
    });
    await loginWithToken(result.access_token);
  }

  async function signup(username: string, email: string, password: string) {
    await apiFetch("/signup", { method: "POST", body: { username, email, password } });
    await login(email, password);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, loginWithToken, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
