import React from 'react';
import {
  LayoutDashboard,
  Globe,
  Puzzle,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  MessageSquare,
  HelpCircle,
  X
} from 'lucide-react';
import { View } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { storage } from '../lib/storage';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

interface NavGroup {
  label: string;
  items: {
    id: View;
    label: string;
    icon: React.ElementType;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Principal',
    items: [
      { id: 'dashboard', label: 'Início', icon: LayoutDashboard },
      { id: 'sites', label: 'Criar Site', icon: Globe }
    ]
  },
  {
    label: 'Comercial',
    items: [
      { id: 'approaches', label: 'Abordagens', icon: MessageSquare },
      { id: 'objections', label: 'Objeções', icon: HelpCircle }
    ]
  },
  {
    label: 'Sistema',
    items: [
      { id: 'extensions', label: 'Ferramentas', icon: Puzzle },
      { id: 'settings', label: 'Configurações', icon: Settings }
    ]
  }
];

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, setIsOpen }) => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const handleLogout = () => {
    storage.logout();
    window.location.reload();
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed inset-y-0 left-0 z-50 border-r border-white/[0.08] flex flex-col p-3.5 bg-zinc-900/95 backdrop-blur-xl transition-all duration-200 lg:relative lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}>
        {/* Brand */}
        <div className="flex items-center justify-between mb-6 px-2.5 pt-1">
          <div className={`overflow-hidden transition-all duration-200 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
            <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
              PAGEVO <span className="text-red-500">IA</span>
            </span>
          </div>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors shrink-0"
            title={isCollapsed ? 'Expandir menu' : 'Recolher menu'}
          >
            {isCollapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>

          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1.5 text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors"
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-5 flex-grow overflow-y-auto custom-scrollbar px-0.5">
          {NAV_GROUPS.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {!isCollapsed && (
                <div className="px-3 pb-1 text-xs font-medium text-zinc-500">
                  {group.label}
                </div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = currentView === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setView(item.id);
                        setIsOpen(false);
                      }}
                      title={isCollapsed ? item.label : undefined}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-[13px] font-medium relative group ${
                        isActive
                          ? 'bg-red-600 text-white'
                          : 'text-zinc-400 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <Icon size={17} className="shrink-0" />

                      <span className={`transition-all duration-200 whitespace-nowrap truncate ${isCollapsed ? 'opacity-0 w-0 pointer-events-none' : 'opacity-100'}`}>
                        {item.label}
                      </span>

                      {isCollapsed && (
                        <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-zinc-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-white/10 shadow-lg font-medium">
                          {item.label}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Account / Sign Out */}
        <div className="mt-4 pt-3 border-t border-white/[0.08]">
          <button
            onClick={handleLogout}
            title="Sair da conta"
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-xl transition-colors text-[13px] font-medium ${isCollapsed ? 'justify-center' : ''}`}
          >
            <LogOut size={17} className="shrink-0" />
            {!isCollapsed && <span>Sair da conta</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
