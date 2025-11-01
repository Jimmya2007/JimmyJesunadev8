import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  selectedClass?: string;
  isAuthenticated: boolean;
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
  selectClass: (className: string) => void;
  isClassLocked: (className: string) => boolean;
  clearAllData: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    // Mock login - no backend, no email validation required
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser({
          id: '1',
          name: email, // Use email/username as name
          email: email,
          isAuthenticated: true,
          selectedClass: user?.selectedClass,
        });
        setLoading(false);
        resolve(true); // Always successful login
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    // Mock registration - no backend
    setTimeout(() => {
      setUser({
        id: '1',
        name: name,
        email: email,
        isAuthenticated: true,
        selectedClass: user?.selectedClass,
      });
      setLoading(false);
    }, 500);
  };

  const selectClass = (className: string) => {
    if (user) {
      setUser({ ...user, selectedClass: className });
    } else {
      // Create a lightweight guest profile to store class selection
      setUser({
        id: 'guest',
        name: 'Invité',
        email: 'guest@local',
        isAuthenticated: false,
        selectedClass: className,
      });
    }
  };

  const isClassLocked = (className: string) => {
    // Lock the other class if one is selected
    if (!user || !user.selectedClass) return false;
    return user.selectedClass !== className;
  };

  const clearAllData = async () => {
    // Clear user state
    setUser(null);
    setLoading(false);
  };

  return (
    <UserContext.Provider value={{
      user,
      loading,
      login,
      logout,
      register,
      selectClass,
      isClassLocked,
      clearAllData
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
