import React, { useState } from 'react';
import { LayoutDashboard, MessageSquare, ShieldCheck, FileCode, Menu, Activity } from 'lucide-react';
import { AppView, LearningSnippet } from './types';
import { INITIAL_CONFIG, MOCK_SNIPPETS, MOCK_LOGS } from './constants';
import DashboardView from './components/DashboardView';
import ChatView from './components/ChatView';
import BufferReview from './components/BufferReview';
import ConfigView from './components/ConfigView';
import SafetyLogs from './components/SafetyLogs';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [snippets, setSnippets] = useState<LearningSnippet[]>(MOCK_SNIPPETS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSnippetUpdate = (id: string, status: 'APPROVED' | 'REJECTED') => {
    setSnippets(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const navItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: AppView.CHAT, label: 'Research Chat', icon: <MessageSquare className="w-5 h-5" /> },
    { id: AppView.BUFFER, label: 'Learning Buffer', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: AppView.LOGS, label: 'Safety Logs', icon: <Activity className="w-5 h-5" /> },
    { id: AppView.CONFIG, label: 'Configuration', icon: <FileCode className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <DashboardView config={INITIAL_CONFIG} snippets={snippets} />;
      case AppView.CHAT:
        return <ChatView config={INITIAL_CONFIG} />;
      case AppView.BUFFER:
        return <BufferReview snippets={snippets} onUpdateSnippet={handleSnippetUpdate} />;
      case AppView.LOGS:
        return <SafetyLogs logs={MOCK_LOGS} />;
      case AppView.CONFIG:
        return <ConfigView config={INITIAL_CONFIG} />;
      default:
        return <DashboardView config={INITIAL_CONFIG} snippets={snippets} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-200 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:relative
      `}>
        <div className="flex items-center justify-center h-16 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="font-bold text-white text-xl">T</span>
            </div>
            <span className="text-xl font-bold text-white tracking-wide">TAY <span className="text-slate-500 text-sm font-normal">Research</span></span>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150
                ${currentView === item.id 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <div>
              <p className="text-xs text-slate-400 font-medium">System Status</p>
              <p className="text-xs text-emerald-500 font-bold">ONLINE / SECURE</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="md:hidden h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4">
          <span className="font-bold text-white">TAY Research</span>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-slate-400 hover:text-white p-2"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <main className="flex-1 overflow-hidden relative">
          {renderContent()}
        </main>
      </div>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
