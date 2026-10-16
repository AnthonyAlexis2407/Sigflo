import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface UserData {
  id_usuario?: string;
  email: string;
  nombre: string;
  apellido: string;
  rol: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserData | null;
  login: (userData?: UserData) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserData | null>(() => {
    try {
      const stored = localStorage.getItem('sigflo_user');
      return stored ? JSON.parse(stored) : {
        email: 'rquispe@sigflo.com',
        nombre: 'Rosa',
        apellido: 'Quispe Mallma',
        rol: 'Coordinador de Operaciones'
      };
    } catch {
      return null;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(localStorage.getItem('sigflo_token') || localStorage.getItem('sigflo_user'));
  });

  const login = (userData?: UserData) => {
    if (userData) {
      setUser(userData);
      localStorage.setItem('sigflo_user', JSON.stringify(userData));
    }
    if (!localStorage.getItem('sigflo_token')) {
      localStorage.setItem('sigflo_token', 'demo-valid-token-sigflo');
    }
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('sigflo_token');
    localStorage.removeItem('sigflo_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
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
