import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';
import { INITIAL_USERS } from '../data/mockData';

interface AuthContextType {
  currentUser: UserProfile;
  switchRole: (role: UserRole) => void;
  users: UserProfile[];
  loginAsUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users] = useState<UserProfile[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const savedRole = localStorage.getItem('syllabiq_user_role');
    if (savedRole) {
      const found = INITIAL_USERS.find(u => u.role === savedRole);
      if (found) return found;
    }
    return INITIAL_USERS[1]; // default to Teacher
  });

  const switchRole = (role: UserRole) => {
    const target = users.find(u => u.role === role);
    if (target) {
      setCurrentUser(target);
      localStorage.setItem('syllabiq_user_role', role);
    }
  };

  const loginAsUser = (userId: string) => {
    const target = users.find(u => u.id === userId);
    if (target) {
      setCurrentUser(target);
      localStorage.setItem('syllabiq_user_role', target.role);
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, switchRole, users, loginAsUser }}>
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
