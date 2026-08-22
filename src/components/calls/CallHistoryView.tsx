import React from 'react';
import { PhoneCall } from 'lucide-react';

export const CallHistoryView: React.FC = () => {
  return (
    <div className="flex flex-col h-full items-center justify-center p-4 text-slate-500">
      <div className="flex items-center gap-2 mb-2">
        <PhoneCall className="w-6 h-6 text-purple-500" />
        <h2 className="text-xl font-medium text-slate-800 dark:text-slate-100">Calls</h2>
      </div>
      <p className="text-sm">Coming soon</p>
    </div>
  );
};
