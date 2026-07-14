import React, { useState } from 'react';
import { Sparkles, ChevronDown, Cpu, Check } from 'lucide-react';

interface EmptyStateProps {
  onQuickAction: (text: string) => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onQuickAction }) => {
  const [context, setContext] = useState('Worktree Context');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const contextOptions = [
    { name: 'Worktree Context', desc: 'Current files and index' },
    { name: 'Local Context', desc: 'Full workspace directories' },
    { name: 'Cloud Context', desc: 'Remote branches and repositories' },
  ];

  const suggestions = [
    "Run diagnostics on current performance metrics",
    "Review refactoring suggestions for App.tsx",
    "Examine design.md and extract CSS variable colors"
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-xl mx-auto my-auto relative select-none">
      
      {/* Background Ambient Glow Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Centered Glowing Logo Wrapper */}
      <div className="relative mb-8 group">
        <div className="absolute inset-0 bg-brand-red/20 blur-md rounded-brand-full opacity-60 group-hover:opacity-100 transition-opacity duration-300" style={{ borderRadius: 'var(--radius-full)' }} />
        <div className="w-16 h-16 rounded-brand-full bg-gradient-red flex items-center justify-center relative border border-brand-red/30" style={{ borderRadius: 'var(--radius-full)' }}>
          <Sparkles className="text-white animate-pulse" size={26} />
        </div>
      </div>

      {/* Main Headline */}
      <h2 className="text-2xl sm:text-3xl font-light text-dark-text tracking-tight mb-3">
        Where coding meets <span className="font-semibold text-gradient-name">context.</span>
      </h2>

      {/* Supporting Copy */}
      <p className="text-[13px] text-dark-muted leading-relaxed mb-8 max-w-md">
        Select a codebase context and query Haythem for diagnostics, syntax fixes, refactoring suggestions, or structural reviews.
      </p>

      {/* Dropdown Selector Pill */}
      <div className="relative mb-12">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2.5 px-4.5 py-2 bg-gradient-metal-dark border border-dark-divider hover:border-brand-red/80 hover:text-white text-dark-text transition-all duration-200 shadow-sm rounded-brand-pill text-xs font-mono"
          style={{ borderRadius: 'var(--radius-pill)', borderColor: 'var(--border-muted)' }}
        >
          <Cpu size={12} className="text-brand-red" />
          <span>{context}</span>
          <ChevronDown size={12} className="opacity-60" />
        </button>

        {isDropdownOpen && (
          <>
            {/* Click-outside backdrop */}
            <div 
              onClick={() => setIsDropdownOpen(false)} 
              className="fixed inset-0 z-40 bg-transparent" 
            />
            {/* Dropdown Options */}
            <div 
              className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-dark-card border border-dark-divider rounded-brand-md shadow-2xl p-1 z-50 text-left"
              style={{ borderRadius: 'var(--radius-md)', borderColor: 'var(--border-muted)', backgroundColor: 'var(--bg-card)' }}
            >
              {contextOptions.map((opt) => (
                <button
                  key={opt.name}
                  onClick={() => {
                    setContext(opt.name);
                    setIsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-brand-sm hover:bg-white/[0.03] transition-colors flex items-center justify-between group"
                  style={{ borderRadius: 'var(--radius-sm)' }}
                >
                  <div>
                    <div className="text-[12px] font-medium text-dark-text group-hover:text-white transition-colors">{opt.name}</div>
                    <div className="text-[10px] text-dark-muted mt-0.5">{opt.desc}</div>
                  </div>
                  {context === opt.name && (
                    <Check size={12} className="text-brand-red" />
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Suggested Quick Prompts */}
      <div className="w-full space-y-2.5">
        <div className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider font-mono mb-2">
          Suggested Starting Queries
        </div>
        {suggestions.map((promptText, i) => (
          <button
            key={i}
            onClick={() => onQuickAction(promptText)}
            className="w-full text-left px-4 py-3 bg-white/[0.01] hover:bg-white/[0.03] border border-white/[0.02] hover:border-brand-red/20 text-[12px] text-dark-muted hover:text-dark-text transition-all duration-200 rounded-brand-md"
            style={{ borderRadius: 'var(--radius-md)' }}
          >
            {promptText}
          </button>
        ))}
      </div>
    </div>
  );
};
