import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'paciente' | 'medico' | 'recepcionista' | 'admin';

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, role: UserRole, twoFactorCode?: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (username: string, password: string, role: UserRole, twoFactorCode?: string): Promise<boolean> => {
    // Mock authentication logic
    // In production, this would validate against a backend
    
    // Simulate 2FA requirement for admin and medico roles
    if ((role === 'admin' || role === 'medico') && !twoFactorCode) {
      return false; // Need 2FA
    }

    // Mock user data based on role
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      name: role === 'paciente' ? 'Juan Pérez' : 
            role === 'medico' ? 'Dr. Carlos Martínez' :
            role === 'recepcionista' ? 'María García' :
            'Admin Sistema',
      role,
    };

    setUser(mockUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
