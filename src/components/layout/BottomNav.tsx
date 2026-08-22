import React from 'react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  const navItems = [
    { id: 'chat', icon: '💬', label: 'Chat' },
    { id: 'feed', icon: '📰', label: 'Feed' },
    { id: 'reels', icon: '📱', label: 'Reels' },
    { id: 'community', icon: '🌐', label: 'Community' },
    { id: 'profile', icon: '👤', label: 'Profile' }
  ] as const;

  return (
    <div className="h-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-around px-2 sm:hidden shrink-0 z-10 pb-safe">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-colors ${
            activeTab === item.id 
              ? 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10' 
              : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <span className="text-lg mb-1">{item.icon}</span>
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
};
