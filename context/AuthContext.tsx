
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { MOCK_USER } from '../services/mockData';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (userData: Partial<User>) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial auth check
    const savedUser = localStorage.getItem('bl_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    // Mock login delay
    await new Promise(r => setTimeout(r, 1000));
    const mockUser = { ...MOCK_USER, email };
    setUser(mockUser);
    localStorage.setItem('bl_user', JSON.stringify(mockUser));
    setLoading(false);
  };

  const signup = async (userData: Partial<User>) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const newUser: User = {
      uid: 'user_' + Math.random().toString(36).substr(2, 9),
      name: userData.name || '',
      penName: userData.penName || '',
      email: userData.email || '',
      bio: '',
      referralCode: (userData.penName || 'USER').toUpperCase().slice(0, 4) + Math.floor(100 + Math.random() * 900),
      followers: 0,
      following: 0,
      totalReads: 0,
      totalLikes: 0,
      role: 'writer'
    };
    setUser(newUser);
    localStorage.setItem('bl_user', JSON.stringify(newUser));
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bl_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem('bl_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
