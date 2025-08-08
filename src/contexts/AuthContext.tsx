import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

import { User, UserRole } from '../types/User';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const LOCAL_STORAGE_KEY = 'auth_user';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = async (email: string, password: string) => {
    // Mocked login: just check if user exists in localStorage
    const storedUsers = JSON.parse(localStorage.getItem('mock_users') || '[]');
    const found = storedUsers.find((u: any) => u.email === email && u.password === password);
    if (found) {
      const { password, ...userData } = found;
      setUser(userData);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, password: string, role: UserRole) => {
    let storedUsers = JSON.parse(localStorage.getItem('mock_users') || '[]');
    if (storedUsers.find((u: any) => u.email === email)) return false;
    const newUser = { name, email, password, role };
    storedUsers.push(newUser);
    localStorage.setItem('mock_users', JSON.stringify(storedUsers));
    const { password: _, ...userData } = newUser;
    setUser(userData);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
