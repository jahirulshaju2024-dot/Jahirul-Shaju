import React from 'react';
import { MessagesSquare } from 'lucide-react';

export const ChatRoomView: React.FC = () => {
  return (
    <div className="flex flex-col h-full items-center justify-center p-4 text-slate-500">
      <div className="flex items-center gap-2 mb-2">
        <MessagesSquare className="w-6 h-6 text-purple-500" />
        <h2 className="text-xl font-medium text-slate-800 dark:text-slate-100">Chat Room</h2>
      </div>
      <p className="text-sm">Select a conversation to start chatting.</p>
    </div>
  );
};
