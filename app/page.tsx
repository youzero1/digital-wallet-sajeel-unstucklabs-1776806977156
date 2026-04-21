'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/components/Dashboard';
import Portfolio from '@/components/Portfolio';
import Transactions from '@/components/Transactions';
import SendReceive from '@/components/SendReceive';
import Settings from '@/components/Settings';

export type ActiveTab = 'dashboard' | 'portfolio' | 'transactions' | 'send' | 'settings';

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'portfolio':
        return <Portfolio />;
      case 'transactions':
        return <Transactions />;
      case 'send':
        return <SendReceive />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full">
          {/* Mobile header */}
          <div className="lg:hidden flex items-center justify-between p-4 bg-slate-800 border-b border-slate-700">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-white font-bold text-lg">CryptoWallet</span>
            <div className="w-6" />
          </div>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
