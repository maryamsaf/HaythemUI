import React, { useRef, useEffect, useState } from 'react';
import { Plus, ArrowUp, Cpu, Server, Network } from 'lucide-react';

interface FloatingInputBarProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  activeTab: 'Local' | 'Worktree' | 'Cloud';
  onTabChange: (tab: 'Local' | 'Worktree' | 'Cloud') => void;
}

export const FloatingInputBar: React.FC<FloatingInputBarProps> = ({
  value,
  onChange,
  onSubmit,
  activeTab,
  onTabChange,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Auto-grow textarea height as the user types
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  const tabs: Array<'Local' | 'Worktree' | 'Cloud'> = ['Local', 'Worktree', 'Cloud'];

  const tabIcons = {
    Local: Server,
    Worktree: Network,
    Cloud: Cpu,
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 md:px-6 pb-6 pt-2">
      {/* Floating capsule input box */}
      <div 
        className={`flex items-end gap-3 px-4 py-3 bg-dark-surface border transition-all duration-300 shadow-xl ${
          isFocused 
            ? 'border-brand-red ring-1 ring-brand-red/20 shadow-brand-red/5' 
            : 'border-dark-divider hover:border-white/[0.15]'
        } rounded-brand-pill`}
        style={{ 
          borderColor: isFocused ? 'var(--red)' : 'var(--border-muted)', 
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-pill)'
        }}
      >
        {/* Left Attachment Icon Button (Circular) */}
        <button
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-dark-muted hover:text-dark-text bg-white/[0.03] border border-white/[0.05] hover:border-white/10 hover:scale-105 active:scale-95 transition-all duration-150 rounded-brand-full"
          style={{ borderRadius: 'var(--radius-full)' }}
          title="Add Attachment"
        >
          <Plus size={16} />
        </button>

        {/* Central Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Ask Haythem to audit code, refactor variables, or explain layers..."
          rows={1}
          className="flex-1 max-h-[180px] bg-transparent text-sm text-dark-text placeholder-dark-muted/60 focus:outline-none resize-none pb-1.5 pt-1.5 font-mono leading-relaxed"
        />

        {/* Right Send Icon Button (Circular) */}
        <button
          onClick={onSubmit}
          disabled={!value.trim()}
          className={`flex-shrink-0 w-8 h-8 flex items-center justify-center transition-all duration-200 rounded-brand-full hover:scale-105 active:scale-95 ${
            value.trim() 
              ? 'bg-brand-red text-white shadow-md shadow-brand-red/20 hover:opacity-90' 
              : 'bg-white/[0.02] text-dark-muted border border-white/[0.04] cursor-not-allowed'
          }`}
          style={{ 
            borderRadius: 'var(--radius-full)',
            backgroundColor: value.trim() ? 'var(--red)' : undefined 
          }}
          title="Send query"
        >
          <ArrowUp size={16} />
        </button>
      </div>

      {/* Row under the capsule input bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-3 px-3">
        {/* Segmented Tab Control (Pill switcher) */}
        <div 
          className="flex bg-white/[0.02] border border-white/[0.04] p-0.5 rounded-brand-pill self-start"
          style={{ borderRadius: 'var(--radius-pill)', borderColor: 'rgba(200, 194, 191, 0.05)' }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            const TabIcon = tabIcons[tab];
            return (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase font-mono transition-all duration-200 rounded-brand-pill ${
                  isActive 
                    ? 'bg-white/[0.06] text-white' 
                    : 'text-dark-muted hover:text-dark-text'
                }`}
                style={{ borderRadius: 'var(--radius-pill)' }}
              >
                <TabIcon size={10} className={isActive ? 'text-brand-red' : 'text-dark-muted'} />
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Info Label / System Badge */}
        <div className="flex items-center gap-2 text-[10px] font-mono text-dark-muted">
          <div className="flex items-center gap-1.5 bg-white/[0.01] border border-white/[0.04] px-2 py-1 rounded-brand-sm" style={{ borderRadius: 'var(--radius-sm)' }}>
            <span className="w-1.5 h-1.5 rounded-brand-full bg-brand-red/50" style={{ borderRadius: 'var(--radius-full)' }}></span>
            <span>claude-3-5-sonnet</span>
          </div>
          <span className="opacity-40">|</span>
          <span>utf-8</span>
          <span className="opacity-40">|</span>
          <span className="text-brand-red hover:underline cursor-pointer">refactr.config</span>
        </div>
      </div>
    </div>
  );
};
