import React from 'react';
import { 
  Share2, 
  Settings2,
  Terminal, 
  HelpCircle,
  Eye,
  Menu
} from 'lucide-react';

interface TopBarProps {
  activeThreadTitle: string | null;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeThreadTitle,
  sidebarOpen,
  setSidebarOpen,
}) => {
  return (
    <header 
      className="h-16 border-b border-dark-divider bg-dark-bg/40 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30"
      style={{ borderColor: 'var(--border-muted)', backgroundColor: 'rgba(0, 0, 0, 0.4)' }}
    >
      <div className="flex items-center gap-3">
        {/* Toggle Button for Desktop too */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex items-center justify-center p-2 text-dark-muted hover:text-dark-text rounded-brand-sm hover:bg-white/[0.02] transition-colors"
          style={{ borderRadius: 'var(--radius-sm)' }}
          title="Toggle Sidebar"
        >
          <Menu size={16} />
        </button>

        {/* Breadcrumb Path */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-dark-muted hover:text-dark-text cursor-pointer transition-colors">refactr</span>
          <span className="text-dark-muted/40">/</span>
          <span className="text-dark-muted hover:text-dark-text cursor-pointer transition-colors">Playground</span>
          <span className="text-dark-muted/40">/</span>
          <span className="text-brand-red font-medium truncate max-w-[150px] sm:max-w-[300px]">
            {activeThreadTitle || 'New Session'}
          </span>
        </div>
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Watch Mode Indicator */}
        <div className="hidden sm:flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.04] px-2.5 py-1 rounded-brand-sm text-[11px] text-dark-muted font-mono" style={{ borderRadius: 'var(--radius-sm)' }}>
          <Eye size={12} className="text-brand-red" />
          <span>Watch mode: active</span>
        </div>

        {/* Share Action */}
        <button
          className="p-2 text-dark-muted hover:text-dark-text rounded-brand-full hover:bg-white/[0.02] border border-transparent hover:border-dark-divider transition-all duration-200"
          style={{ borderRadius: 'var(--radius-full)' }}
          title="Share Session"
        >
          <Share2 size={15} />
        </button>

        {/* Panel Options */}
        <button
          className="p-2 text-dark-muted hover:text-dark-text rounded-brand-full hover:bg-white/[0.02] border border-transparent hover:border-dark-divider transition-all duration-200"
          style={{ borderRadius: 'var(--radius-full)' }}
          title="Developer Tools"
        >
          <Terminal size={15} />
        </button>

        {/* Quick Config */}
        <button
          className="p-2 text-dark-muted hover:text-dark-text rounded-brand-full hover:bg-white/[0.02] border border-transparent hover:border-dark-divider transition-all duration-200"
          style={{ borderRadius: 'var(--radius-full)' }}
          title="Session Config"
        >
          <Settings2 size={15} />
        </button>

        {/* Help */}
        <button
          className="p-2 text-dark-muted hover:text-dark-text rounded-brand-full hover:bg-white/[0.02] border border-transparent hover:border-dark-divider transition-all duration-200"
          style={{ borderRadius: 'var(--radius-full)' }}
          title="Help Docs"
        >
          <HelpCircle size={15} />
        </button>
      </div>
    </header>
  );
};
