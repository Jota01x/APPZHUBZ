/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { storage } from './lib/storage';
import { View } from './types';
import Sidebar from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import Dashboard from './components/Dashboard';
import SiteCreator from './components/SiteCreator';
import Approaches from './components/Approaches';
import Objections from './components/Objections';
import Extensions from './components/Extensions';
import Settings from './components/Settings';
import Login from './components/Login';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    document.title = 'PAGEVO IA';
    const savedUser = storage.getUser();
    setUser(savedUser);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-black">
        <Loader2 className="animate-spin text-red-500" size={32} />
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard setView={setCurrentView} />;
      case 'sites': return <SiteCreator setView={setCurrentView} />;
      case 'approaches': return <Approaches setView={setCurrentView} />;
      case 'objections': return <Objections />;
      case 'extensions': return <Extensions setView={setCurrentView} />;
      case 'settings': return <Settings />;
      default: return <Dashboard setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-dvh overflow-hidden bg-black text-zinc-100 font-sans relative selection:bg-red-500/30 selection:text-red-200">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-black">
        <TopHeader 
          currentView={currentView} 
          setView={setCurrentView} 
          onOpenMobileMenu={() => setIsSidebarOpen(true)} 
        />

        <main className="flex-1 px-3.5 py-4 sm:p-6 md:p-8 lg:p-10 overflow-y-auto overflow-x-hidden custom-scrollbar">
          <div className="max-w-6xl mx-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
