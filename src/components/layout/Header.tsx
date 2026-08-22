import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export const Header: React.FC = () => {
  const { user, signOut } = useAuth();
  const { activeTab } = useApp();

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sticky top-0 z-10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-indigo-500 hidden sm:block">Twoya</h1>
        <span className="ml-2 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium capitalize text-slate-600 dark:text-slate-300">
          {activeTab}
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-3">
             <div className="flex flex-col items-end hidden sm:flex">
               <span className="text-sm font-medium">{user.displayName || 'User'}</span>
               <span className="text-xs text-slate-500">{user.email}</span>
             </div>
             <img src={user.photoURL || 'https://via.placeholder.com/150'} alt="Profile" className="w-9 h-9 rounded-full border border-slate-200 dark:border-slate-700" />
             <button onClick={signOut} className="text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-lg transition-colors">
               Sign Out
             </button>
          </div>
        ) : null}
      </div>
    </header>
  );
};
