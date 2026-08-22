import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Header } from "./components/layout/Header";
import { BottomNav } from "./components/layout/BottomNav";
import { DesktopSidebar } from "./components/layout/DesktopSidebar";

// Feature Views
import { ChatListView } from "./components/chat/ChatListView";
import { ChatRoomView } from "./components/chat/ChatRoomView";
import { CallHistoryView } from "./components/calls/CallHistoryView";
import { FeedView } from "./components/feed/FeedView";
import { ReelsView } from "./components/reels/ReelsView";
import { CommunityView } from "./components/community/CommunityView";
import { UniversalSearchView } from "./components/search/UniversalSearchView";
import { NotificationView } from "./components/notifications/NotificationView";
import { ProfileView } from "./components/profile/ProfileView";

// Modals
import { CallScreenModal } from "./components/calls/CallScreenModal";
import { StoryViewerModal } from "./components/story/StoryViewerModal";
import { CreateStoryModal } from "./components/story/CreateStoryModal";
import { CreatePostModal } from "./components/feed/CreatePostModal";
import { TwoyaAIAssistantModal } from "./components/ai/TwoyaAIAssistantModal";
import { SettingsModal } from "./components/settings/SettingsModal";
import { PrivacyModal } from "./components/settings/PrivacyModal";
import { PremiumModal } from "./components/premium/PremiumModal";

const LoginScreen: React.FC = () => {
  const { signIn, loading } = useAuth();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9F7FD] dark:bg-[#0C061B] text-slate-900 dark:text-slate-100 font-sans">
      <div className="p-8 max-w-sm w-full bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold mb-2">Twoya Social</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">Sign in to connect with friends, share moments, and explore communities.</p>
        
        <button 
          onClick={signIn} 
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors font-medium shadow-sm"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          {loading ? 'Connecting...' : 'Continue with Google'}
        </button>
      </div>
    </div>
  );
};

const MainLayout: React.FC = () => {
  const { activeTab, activeConversationId } = useApp();
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#F9F7FD] dark:bg-[#0C061B] text-purple-500 font-medium">Loading Twoya...</div>;
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7FD] dark:bg-[#0C061B] text-slate-900 dark:text-slate-100 font-sans transition-colors selection:bg-purple-500 selection:text-white">
      
      {/* Top Header */}
      <Header />

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto relative overflow-hidden">
        
        {/* Left Desktop Sidebar */}
        <DesktopSidebar />

        {/* Dynamic Center Stage */}
        <main className="flex-1 flex overflow-hidden min-h-[calc(100vh-4rem)]">
          
          {/* Chat Tab (Split view on Desktop, Toggle on Mobile) */}
          {activeTab === "chat" && (
            <div className="flex-1 flex h-[calc(100vh-4rem)] overflow-hidden">
              {/* List */}
              <div
                className={`w-full md:w-80 lg:w-96 flex shrink-0 ${
                  activeConversationId ? "hidden md:flex" : "flex"
                }`}
              >
                <ChatListView />
              </div>

              {/* Room */}
              <div
                className={`flex-1 flex ${
                  !activeConversationId ? "hidden md:flex" : "flex"
                }`}
              >
                <ChatRoomView />
              </div>
            </div>
          )}

          {/* Calls History Tab */}
          {activeTab === "call" && (
            <div className="flex-1 overflow-y-auto">
              <CallHistoryView />
            </div>
          )}

          {/* Feed Tab */}
          {activeTab === "feed" && (
            <div className="flex-1 overflow-y-auto">
              <FeedView />
            </div>
          )}

          {/* Reels Tab */}
          {activeTab === "reels" && (
            <div className="flex-1 overflow-hidden flex items-center justify-center">
              <ReelsView />
            </div>
          )}

          {/* Community Tab */}
          {activeTab === "community" && (
            <div className="flex-1 overflow-y-auto">
              <CommunityView />
            </div>
          )}

          {/* Universal Search Tab */}
          {activeTab === "search" && (
            <div className="flex-1 overflow-y-auto">
              <UniversalSearchView />
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notification" && (
            <div className="flex-1 overflow-y-auto">
              <NotificationView />
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="flex-1 overflow-y-auto">
              <ProfileView />
            </div>
          )}

        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Global Modals */}
      <CallScreenModal />
      <StoryViewerModal />
      <CreateStoryModal />
      <CreatePostModal />
      <TwoyaAIAssistantModal />
      <SettingsModal />
      <PrivacyModal />
      <PremiumModal />

    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </AuthProvider>
  );
}
