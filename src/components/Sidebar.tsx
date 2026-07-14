import React, { useState } from 'react';
import { 
  Plus, 
  MessageSquare, 
  Settings, 
  History, 
  BookOpen, 
  ChevronDown, 
  ChevronRight, 
  Folder, 
  FolderOpen,
  Menu,
  X,
  Compass,
  Code
} from 'lucide-react';

interface Thread {
  id: string;
  title: string;
  group: 'Today' | 'Yesterday' | 'Older';
  timestamp: string;
}

interface SidebarProps {
  threads: Thread[];
  activeThreadId: string | null;
  onSelectThread: (id: string) => void;
  onNewThread: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  threads,
  activeThreadId,
  onSelectThread,
  onNewThread,
  isOpen,
  setIsOpen,
}) => {
  // Manage collapsible thread groupings
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({
    Today: false,
    Yesterday: false,
    Older: false,
  });

  const toggleGroup = (group: string) => {
    setCollapsedGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  // Group threads
  const groupedThreads = {
    Today: threads.filter(t => t.group === 'Today'),
    Yesterday: threads.filter(t => t.group === 'Yesterday'),
    Older: threads.filter(t => t.group === 'Older'),
  };

  const menuItems = [
    { id: 'chat', label: 'Playground', icon: Compass },
    { id: 'library', label: 'Context Files', icon: BookOpen },
    { id: 'history', label: 'Execution Logs', icon: History },
    { id: 'settings', label: 'Preferences', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-brand-full bg-dark-surface border border-dark-divider hover:border-brand-red text-dark-text transition-colors duration-200"
        style={{ borderRadius: 'var(--radius-full)' }}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Container */}
      <aside 
        className={`fixed lg:static top-0 left-0 bottom-0 z-40 w-64 lg:w-[270px] bg-dark-surface border-r border-dark-divider flex flex-col h-full transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-muted)' }}
      >
        {/* Top Branding Section */}
        <div className="h-16 flex items-center justify-start gap-3 px-5 border-b border-dark-divider" style={{ borderColor: 'var(--border-muted)' }}>
          {/* Refactr Logo Image from folder */}
          <img src="/logo.png" alt="Refactr Logo" className="w-5 h-5 object-contain" />
          
          <span className="font-semibold text-sm tracking-wider text-dark-text uppercase">
            Refactr <span className="text-[10px] text-brand-red opacity-80 font-mono lowercase">/ haythem</span>
          </span>
        </div>

        {/* Primary Action Button */}
        <div className="px-4 pt-4 pb-2">
          <button
            onClick={() => {
              onNewThread();
              // Auto-close sidebar on mobile after choosing action
              if (window.innerWidth < 1024) setIsOpen(false);
            }}
            className="w-full h-11 flex items-center justify-center gap-2 bg-gradient-metal-dark hover:bg-none border border-dark-divider hover:border-brand-red text-dark-text hover:text-white transition-all duration-200 shadow-sm rounded-brand-pill text-xs font-medium"
            style={{ borderRadius: 'var(--radius-pill)', borderColor: 'var(--border-muted)' }}
          >
            <Plus size={15} className="text-brand-red" />
            <span>New Session</span>
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="px-2 py-2 space-y-0.5">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className="w-full flex items-center gap-3 px-3 py-2 text-[13px] font-medium text-dark-muted hover:text-dark-text rounded-brand-sm hover:bg-white/[0.02] transition-all duration-150"
                style={{ borderRadius: 'var(--radius-sm)' }}
              >
                <Icon size={16} className="text-dark-muted group-hover:text-dark-text" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Separator */}
        <div className="mx-4 my-2 border-t border-dark-divider" style={{ borderColor: 'var(--border-muted)' }} />

        {/* Grouped Threads List */}
        <div className="flex-1 overflow-y-auto px-2 space-y-4 pb-4">
          {(Object.keys(groupedThreads) as Array<'Today' | 'Yesterday' | 'Older'>).map(groupName => {
            const groupList = groupedThreads[groupName];
            const isCollapsed = collapsedGroups[groupName];

            return (
              <div key={groupName} className="space-y-1">
                {/* Header Section */}
                <button
                  onClick={() => toggleGroup(groupName)}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-semibold text-dark-muted hover:text-dark-text transition-colors duration-150"
                >
                  <div className="flex items-center gap-2">
                    {isCollapsed ? (
                      <Folder size={12} className="text-dark-muted opacity-80" />
                    ) : (
                      <FolderOpen size={12} className="text-dark-muted opacity-80" />
                    )}
                    <span className="uppercase tracking-wider font-mono">{groupName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] bg-white/[0.04] px-1.5 py-0.2 rounded-brand-sm" style={{ borderRadius: 'var(--radius-sm)' }}>{groupList.length}</span>
                    {isCollapsed ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
                  </div>
                </button>

                {/* Sub-threads */}
                {!isCollapsed && (
                  <div className="space-y-0.5 pl-2 border-l border-white/[0.03] ml-4">
                    {groupList.length === 0 ? (
                      <div className="px-3 py-2 text-[11px] text-dark-muted/50 italic">
                        Empty
                      </div>
                    ) : (
                      groupList.map(thread => {
                        const isActive = activeThreadId === thread.id;
                        return (
                          <button
                            key={thread.id}
                            onClick={() => {
                              onSelectThread(thread.id);
                              if (window.innerWidth < 1024) setIsOpen(false);
                            }}
                            className={`w-full text-left flex items-center justify-between px-3 py-2 text-[12px] transition-all duration-150 group rounded-brand-sm ${
                              isActive 
                                ? 'bg-white/[0.04] text-white font-medium' 
                                : 'text-dark-muted hover:text-dark-text hover:bg-white/[0.01]'
                            }`}
                            style={{ borderRadius: 'var(--radius-sm)' }}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <MessageSquare size={13} className={isActive ? 'text-brand-red' : 'text-dark-muted group-hover:text-dark-text'} />
                              <span className="truncate">{thread.title}</span>
                            </div>
                            
                            {/* Active Accent Dot on selection */}
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-brand-full bg-brand-red shadow-sm shadow-brand-red" style={{ borderRadius: 'var(--radius-full)' }} />
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-dark-divider bg-black/[0.15] text-[11px] text-dark-muted font-mono flex items-center justify-between" style={{ borderColor: 'var(--border-muted)' }}>
          <div className="flex items-center gap-2">
            <Code size={12} className="text-brand-red/80" />
            <span>v0.4.1-beta</span>
          </div>
          <span>Refactr AI</span>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden z-30 transition-opacity duration-300"
        />
      )}
    </>
  );
};
