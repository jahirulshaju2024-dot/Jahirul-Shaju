import React, { createContext, useContext, useState } from 'react';

type Tab = 'chat' | 'call' | 'feed' | 'reels' | 'community' | 'search' | 'notification' | 'profile';

interface AppContextType {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  return (
    <AppContext.Provider value={{ activeTab, setActiveTab, activeConversationId, setActiveConversationId }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
