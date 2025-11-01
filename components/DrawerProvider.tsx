import React, { createContext, useContext, useState, ReactNode } from 'react';

interface DrawerContextType {
  openMenuDrawer: () => void;
  closeMenuDrawer: () => void;
  openNotificationDrawer: () => void;
  closeNotificationDrawer: () => void;
  unreadCount: number;
  isMenuOpen: boolean;
  isNotificationOpen: boolean;
}

const DrawerContext = createContext<DrawerContextType | undefined>(undefined);

export const DrawerProvider = ({ children }: { children: ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [unreadCount] = useState(3); // Mock unread count

  const openMenuDrawer = () => setIsMenuOpen(true);
  const closeMenuDrawer = () => setIsMenuOpen(false);
  const openNotificationDrawer = () => setIsNotificationOpen(true);
  const closeNotificationDrawer = () => setIsNotificationOpen(false);

  return (
    <DrawerContext.Provider value={{
      openMenuDrawer,
      closeMenuDrawer,
      openNotificationDrawer,
      closeNotificationDrawer,
      unreadCount,
      isMenuOpen,
      isNotificationOpen
    }}>
      {children}
    </DrawerContext.Provider>
  );
};

export const useDrawer = () => {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error('useDrawer must be used within DrawerProvider');
  }
  return context;
};
