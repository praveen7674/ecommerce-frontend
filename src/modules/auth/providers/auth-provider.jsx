'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/shared/constants/routes';
import { login as authLogin, getSession } from '@/modules/auth/services/auth-service';

export const AUTH_STORAGE_KEY = 'app_auth_token';
export const AUTH_COOKIE_NAME = 'app_auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        const session = getSession(stored);
        setToken(stored);
        setUser(session.user);
      } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }finally{
        setIsLoading(false);
      }
    }else{
      setIsLoading(false);
    }
    console.log(stored, "stored");
  }, []);

  const login = useCallback(
    async (credentials) => {
      const result = authLogin(credentials.email, credentials.password);
      localStorage.setItem(AUTH_STORAGE_KEY, result.token);
      document.cookie = `${AUTH_COOKIE_NAME}=${result.token}; path=/; max-age=86400; SameSite=Lax`;
      setToken(result.token);
      setUser(result.user);
      router.push(credentials.redirect || ROUTES.products);
      return result;
    },
    [router]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0`;
    setToken(null);
    setUser(null);
    router.push(ROUTES.login);
  }, [router]);

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, token, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
}
