import { type Href } from 'expo-router';
import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

import {
  authService,
  type AuthResult,
  type AuthUser,
  type LoginPayload,
  type UserRole,
} from '@/services/auth';

interface AuthContextValue {
  user: AuthUser | null;
  login: (payload: LoginPayload) => Promise<AuthResult<AuthUser>>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<AuthUser | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function getHomeRouteForRole(role: UserRole): Href {
  switch (role) {
    case 'admin':
      return '/(admin)' as Href;
    case 'guru':
      return '/(guru)' as Href;
    case 'wali':
      return '/(wali)' as Href;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback(async (payload: LoginPayload) => {
    const res = await authService.login(payload);
    if (res.ok) {
      setUser(res.data);
    }
    return res;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const refreshSession = useCallback(async () => {
    const session = await authService.getSession();
    setUser(session);
    return session;
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return ctx;
}
