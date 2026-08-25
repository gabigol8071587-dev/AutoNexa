import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { fetchCurrentUser, loginUser, registerUser } from '../services/api';

interface UserState {
  email: string;
}

interface AuthContextData {
  user: UserState | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, passwordConfirm: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);
const STORAGE_KEY = 'autonexa_auth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const data = saved ? JSON.parse(saved) : null;
      return data?.accessToken ?? null;
    } catch {
      return null;
    }
  });
  const [user, setUser] = useState<UserState | null>(null);

  useEffect(() => {
    if (!accessToken) {
      setUser(null);
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    fetchCurrentUser(accessToken)
      .then((data) => setUser({ email: data.email }))
      .catch(() => {
        setUser(null);
        setAccessToken(null);
        localStorage.removeItem(STORAGE_KEY);
      });
  }, [accessToken]);

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ accessToken }));
    }
  }, [accessToken]);

  const login = async (email: string, password: string) => {
    const data = await loginUser(email, password);
    setAccessToken(data.access);
  };

  const register = async (email: string, password: string, passwordConfirm: string) => {
    await registerUser(email, password, passwordConfirm);
    // after successful registration, redirect user to verification page
    window.location.href = `/verificar-email?email=${encodeURIComponent(email)}`;
  };

  const logout = () => {
    setAccessToken(null);
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{ user, accessToken, isAuthenticated: Boolean(accessToken), login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}
