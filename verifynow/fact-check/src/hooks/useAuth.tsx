// src/hooks/useAuth.ts
import { useState, useEffect, useContext, createContext } from 'react';

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  login: (jwtToken: string) => void;
  logout: () => void;
}

// Create Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // ✅ Use the same key name as used in Auth.tsx
  const [token, setToken] = useState<string | null>(localStorage.getItem('app_token'));

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!token);

  useEffect(() => {
    if (token) {
      localStorage.setItem('app_token', token);
    } else {
      localStorage.removeItem('app_token');
    }
    setIsAuthenticated(!!token);
  }, [token]);

  const login = (jwtToken: string) => {
    setToken(jwtToken);
  };

  const logout = () => {
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
