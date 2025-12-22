import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, UserRole } from '@/types';

// Mock users for simulation
const MOCK_USERS: Record<UserRole, User> = {
  admin: {
    id: 'usr-001',
    name: 'Sarah Chen',
    email: 'sarah.chen@procuraiq.com',
    role: 'admin',
    department: 'IT Administration',
    avatar: undefined,
  },
  manager: {
    id: 'usr-002',
    name: 'Michael Torres',
    email: 'michael.torres@procuraiq.com',
    role: 'manager',
    department: 'Procurement Management',
    plant: 'HQ',
  },
  buyer: {
    id: 'usr-003',
    name: 'Emily Johnson',
    email: 'emily.johnson@procuraiq.com',
    role: 'buyer',
    department: 'Strategic Sourcing',
    plant: 'Plant-A',
  },
  viewer: {
    id: 'usr-004',
    name: 'David Kim',
    email: 'david.kim@procuraiq.com',
    role: 'viewer',
    department: 'Finance',
  },
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  hasPermission: (allowedRoles: UserRole[]) => boolean;
  canApprove: boolean;
  canEdit: boolean;
  canViewAudit: boolean;
  canManageUsers: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Default to buyer role for demo
  const [user, setUser] = useState<User | null>(MOCK_USERS.buyer);

  const isAuthenticated = user !== null;

  const login = useCallback((role: UserRole) => {
    setUser(MOCK_USERS[role]);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    setUser(MOCK_USERS[role]);
  }, []);

  const hasPermission = useCallback(
    (allowedRoles: UserRole[]) => {
      if (!user) return false;
      return allowedRoles.includes(user.role);
    },
    [user]
  );

  // Permission helpers based on role
  const canApprove = hasPermission(['admin', 'manager']);
  const canEdit = hasPermission(['admin', 'manager', 'buyer']);
  const canViewAudit = hasPermission(['admin', 'manager']);
  const canManageUsers = hasPermission(['admin']);

  const value: AuthContextType = {
    user,
    isAuthenticated,
    login,
    logout,
    switchRole,
    hasPermission,
    canApprove,
    canEdit,
    canViewAudit,
    canManageUsers,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Role display names
export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrator',
  manager: 'Manager',
  buyer: 'Buyer',
  viewer: 'Viewer',
};

// Role colors for badges
export const ROLE_COLORS: Record<UserRole, string> = {
  admin: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  manager: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  buyer: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  viewer: 'bg-gray-100 text-gray-800 dark:bg-gray-800/50 dark:text-gray-300',
};
