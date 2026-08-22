import React from 'react';
import { useApp } from '../../context/AppContext';

export const DesktopSidebar: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  const menuItems = [
    { id: 'chat', icon: '💬', label: 'Messages' },
    { id: 'call', icon: '📞', label: 'Calls' },
    { id: 'feed', icon: '📰', label: 'Feed' },
    { id: 'reels', icon: '📱', label: 'Reels' },
    { id: 'community', icon: '🌐', label: 'Community' },
    { id: 'search', icon: '🔍', label: 'Search' },
    { id: 'notification', icon: '🔔', label: 'Notifications' },
    { id: 'profile', icon: '👤', label: 'Profile' }
  ] as const;

  return (
    <aside className="hidden sm:flex flex-col w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shrink-0 py-4">
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 font-medium' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'notification' && <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>}
          </button>
        ))}
      </nav>
      
      <div className="px-4 mt-auto">
        <div className="p-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl text-white shadow-lg shadow-purple-500/20">
          <h3 className="font-semibold mb-1">Go Premium</h3>
          <p className="text-xs text-white/80 mb-3">Unlock AI features and more.</p>
          <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};
