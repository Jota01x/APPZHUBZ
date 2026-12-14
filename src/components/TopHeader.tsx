import React, { useState } from 'react';
import { Search, Plus, X, Menu } from 'lucide-react';
import { View } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface TopHeaderProps {
  currentView: View;
  setView: (view: View) => void;
  onOpenMobileMenu: () => void;
}

const VIEW_TITLES: Record<View, string> = {
  dashboard: 'Início',
  sites: 'Criar Site',
  approaches: 'Abordagens',
  objections: 'Objeções',
  extensions: 'Ferramentas',
  settings: 'Configurações',
};

export const TopHeader: React.FC<TopHeaderProps> = ({ currentView, setView, onOpenMobileMenu }) => {
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearchModal(prev => !prev);
      }
      if (e.key === 'Escape') {
        setShowSearchModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const quickSearchItems = [
    { label: 'Criar novo site', view: 'sites' as View, category: 'Sites' },
    { label: 'Ver faturamento e vendas', view: 'dashboard' as View, category: 'Início' },
    { label: 'Modelos de abordagem WhatsApp', view: 'approaches' as View, category: 'Comercial' },
    { label: 'Contorno de objeções', view: 'objections' as View, category: 'Comercial' },
    { label: 'Ferramentas recomendadas', view: 'extensions' as View, category: 'Ferramentas' },
    { label: 'Configurações da conta', view: 'settings' as View, category: 'Sistema' },
  ].filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()));

  const currentTitle = VIEW_TITLES[currentView] || 'Início';

  return (
    <>
      <header className="h-14 sm:h-16 border-b border-white/[0.08] bg-black/80 backdrop-blur-xl px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-30">
        {/* Zone 1: Mobile Menu + Page Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 -ml-1 text-zinc-400 hover:text-white rounded-xl hover:bg-white/[0.06] transition-colors shrink-0"
            aria-label="Abrir menu"
          >
            <Menu size={20} />
          </button>

          <span className="text-sm font-semibold text-white whitespace-nowrap truncate max-w-[92px] sm:max-w-none">
            {currentTitle}
          </span>
        </div>

        {/* Zone 2: Responsive Spotlight Search (Mobile + Desktop) */}
        <div className="flex items-center flex-1 max-w-sm min-w-0 justify-center">
          <button
            onClick={() => setShowSearchModal(true)}
            className="w-full flex items-center justify-between px-3 sm:px-3.5 py-2 rounded-xl bg-zinc-900 border border-white/[0.08] text-xs text-zinc-400 hover:text-zinc-200 hover:border-white/15 transition-colors min-w-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Search size={14} className="text-zinc-500 shrink-0" />
              <span className="truncate">Buscar</span>
            </div>
            <kbd className="hidden md:inline-block text-[11px] font-sans text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded shrink-0 ml-2">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            onClick={() => setView('sites')}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Plus size={15} />
            <span className="hidden sm:inline">Novo Site</span>
            <span className="sm:hidden">Novo</span>
          </button>
        </div>
      </header>

      {/* Spotlight Search Modal */}
      <AnimatePresence>
        {showSearchModal && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSearchModal(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-lg bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
            >
              <div className="px-4 py-3.5 border-b border-white/[0.08] flex items-center gap-3">
                <Search size={17} className="text-red-500 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="O que você deseja fazer?"
                  className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
                />
                <button
                  onClick={() => setShowSearchModal(false)}
                  className="text-zinc-500 hover:text-white p-1"
                  aria-label="Fechar busca"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-2 max-h-72 overflow-y-auto custom-scrollbar">
                {quickSearchItems.length > 0 ? (
                  quickSearchItems.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setView(item.view);
                        setShowSearchModal(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.06] text-left transition-colors"
                    >
                      <span className="text-sm font-medium text-zinc-200">
                        {item.label}
                      </span>
                      <span className="text-xs text-zinc-500">
                        {item.category}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-6 text-center text-sm text-zinc-500">
                    Nenhum resultado encontrado.
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
