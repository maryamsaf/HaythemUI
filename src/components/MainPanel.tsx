import React, { useRef, useEffect } from 'react';
import { TopBar } from './TopBar';
import { EmptyState } from './EmptyState';
import { FloatingInputBar } from './FloatingInputBar';
import { Terminal, Copy } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'haythem';
  content: string;
  timestamp: string;
}

interface Thread {
  id: string;
  title: string;
  group: 'Today' | 'Yesterday' | 'Older';
  timestamp: string;
  messages: Message[];
}

interface MainPanelProps {
  activeThread: Thread | null;
  onSendMessage: (content: string) => void;
  activeTab: 'Local' | 'Worktree' | 'Cloud';
  onTabChange: (tab: 'Local' | 'Worktree' | 'Cloud') => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  inputValue: string;
  setInputValue: (val: string) => void;
}

export const MainPanel: React.FC<MainPanelProps> = ({
  activeThread,
  onSendMessage,
  activeTab,
  onTabChange,
  sidebarOpen,
  setSidebarOpen,
  inputValue,
  setInputValue,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages]);

  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
    setInputValue('');
  };

  const handleQuickAction = (text: string) => {
    onSendMessage(text);
  };

  // Helper to highlight code blocks or format message content
  const renderMessageContent = (content: string) => {
    // Basic regex checks for markdown backticks to show code snippets beautifully
    const codeBlockRegex = /```(\w+)?\n([\s\S]+?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      // Add text before code block
      if (match.index > lastIndex) {
        parts.push(
          <span key={`text-${lastIndex}`} className="whitespace-pre-wrap leading-relaxed text-[13px]">
            {content.substring(lastIndex, match.index)}
          </span>
        );
      }

      // Add code block
      const lang = match[1] || 'code';
      const code = match[2];
      const partIndex = match.index;
      
      parts.push(
        <div key={`code-${partIndex}`} className="my-4 border border-dark-divider rounded-brand-md overflow-hidden bg-black/40 font-mono shadow-inner" style={{ borderColor: 'var(--border-muted)', borderRadius: 'var(--radius-md)' }}>
          <div className="flex items-center justify-between px-4 py-2 bg-white/[0.02] border-b border-dark-divider text-[10px] text-dark-muted font-mono uppercase tracking-wider" style={{ borderColor: 'var(--border-muted)' }}>
            <div className="flex items-center gap-2">
              <Terminal size={12} className="text-brand-red" />
              <span>{lang}</span>
            </div>
            <button 
              onClick={() => navigator.clipboard.writeText(code)}
              className="flex items-center gap-1 hover:text-white transition-colors"
              title="Copy snippet"
            >
              <Copy size={11} />
              <span>Copy</span>
            </button>
          </div>
          <pre className="p-4 overflow-x-auto text-[12px] text-zinc-300 leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      );

      lastIndex = codeBlockRegex.lastIndex;
    }

    if (lastIndex < content.length) {
      parts.push(
        <span key={`text-${lastIndex}`} className="whitespace-pre-wrap leading-relaxed text-[13px]">
          {content.substring(lastIndex)}
        </span>
      );
    }

    return parts.length > 0 ? parts : <span className="text-[13px]">{content}</span>;
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-dark-bg min-w-0" style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* Top Header */}
      <TopBar 
        activeThreadTitle={activeThread ? activeThread.title : null} 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Body Grid */}
      <div className="flex-1 overflow-y-auto flex flex-col min-h-0 relative">
        {!activeThread || activeThread.messages.length === 0 ? (
          <EmptyState onQuickAction={handleQuickAction} />
        ) : (
          <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 space-y-6">
            <div className="max-w-3xl mx-auto space-y-6">
              {activeThread.messages.map((message) => {
                const isUser = message.sender === 'user';
                return (
                  <div 
                    key={message.id}
                    className={`flex gap-4 items-start ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-fadeIn`}
                  >
                    {/* Avatar Icon */}
                    <div 
                      className={`w-7 h-7 rounded-brand-full flex items-center justify-center text-[10px] font-bold border transition-colors flex-shrink-0 ${
                        isUser 
                          ? 'bg-white/[0.04] border-dark-divider text-dark-text' 
                          : 'bg-gradient-red border-brand-red/30 text-white shadow-sm shadow-brand-red/5'
                      }`}
                      style={{ 
                        borderRadius: 'var(--radius-full)', 
                        borderColor: isUser ? 'var(--border-muted)' : undefined 
                      }}
                    >
                      {isUser ? 'ME' : 'H'}
                    </div>

                    {/* Chat Bubble Container */}
                    <div 
                      className={`max-w-[85%] rounded-brand-md px-4 py-3 border shadow-sm ${
                        isUser 
                          ? 'bg-white/[0.02] border-dark-divider text-dark-text' 
                          : 'bg-dark-surface/30 border-white/[0.03] text-dark-text/95'
                      }`}
                      style={{ 
                        borderRadius: 'var(--radius-md)', 
                        borderColor: isUser ? 'var(--border-muted)' : 'rgba(255, 255, 255, 0.03)',
                        backgroundColor: isUser ? 'rgba(255,255,255,0.01)' : 'rgba(10, 4, 4, 0.4)'
                      }}
                    >
                      {/* Meta header inside bubble */}
                      <div className="flex items-center gap-2 mb-1.5 text-[10px] text-dark-muted font-mono">
                        <span className="font-semibold">{isUser ? 'Mary' : 'haythem-agent'}</span>
                        <span>•</span>
                        <span>{message.timestamp}</span>
                      </div>

                      {/* Content text */}
                      <div className="text-sm font-sans space-y-2">
                        {renderMessageContent(message.content)}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}
      </div>

      {/* Floating capsule and control row */}
      <FloatingInputBar
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSubmit}
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
    </div>
  );
};
