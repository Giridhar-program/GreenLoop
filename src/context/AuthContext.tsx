'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { type AuthUser, login, register, getUserFromToken, refreshUser } from '@/lib/auth';

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  refreshCurrentUser: () => void;
  updatePoints: (delta: number, type: 'earn' | 'spend') => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('gl_token');
    if (token) {
      const u = getUserFromToken(token);
      setUser(u);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = useCallback(async (email: string, password: string) => {
    const result = login(email, password);
    if (result.success && result.user && result.token) {
      localStorage.setItem('gl_token', result.token);
      setUser(result.user);
      return { success: true };
    }
    return { success: false, error: result.error };
  }, []);

  const handleRegister = useCallback(async (name: string, email: string, password: string) => {
    const result = register(name, email, password);
    if (result.success && result.user && result.token) {
      localStorage.setItem('gl_token', result.token);
      setUser(result.user);
      return { success: true };
    }
    return { success: false, error: result.error };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('gl_token');
    setUser(null);
  }, []);

  const refreshCurrentUser = useCallback(() => {
    if (user) {
      const updated = refreshUser(user.id);
      if (updated) setUser(updated);
    }
  }, [user]);

  const updatePoints = useCallback((delta: number, type: 'earn' | 'spend') => {
    setUser(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        points: prev.points + (type === 'earn' ? delta : -delta),
        totalEarned: type === 'earn' ? prev.totalEarned + delta : prev.totalEarned,
        totalSpent: type === 'spend' ? prev.totalSpent + delta : prev.totalSpent,
      };
    });
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login: handleLogin,
      register: handleRegister,
      logout,
      refreshCurrentUser,
      updatePoints,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
