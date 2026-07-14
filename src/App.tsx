import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainPanel } from './components/MainPanel';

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

const SEED_THREADS: Thread[] = [
  {
    id: 'thread-1',
    title: 'Performance audit for DB pool',
    group: 'Today',
    timestamp: '10:42 PM',
    messages: [
      {
        id: 'm1',
        sender: 'user',
        content: 'How can I measure query latency on the active database connection pool?',
        timestamp: '10:42 PM'
      },
      {
        id: 'm2',
        sender: 'haythem',
        content: 'To audit execution latency on your Postgres connection pool, wrap queries with a simple timer proxy. Add the following to your database entry point:\n\n```typescript\nimport { Pool } from \'pg\';\n\nconst pool = new Pool({\n  connectionString: process.env.DATABASE_URL,\n  max: 20,\n  idleTimeoutMillis: 30000,\n});\n\n// Add middleware to log query timings\npool.on(\'connect\', (client) => {\n  const originalQuery = client.query;\n  client.query = function (...args: any[]) {\n    const start = performance.now();\n    const queryStr = typeof args[0] === \'string\' ? args[0] : args[0]?.text;\n    \n    return originalQuery.apply(this, args as any).finally(() => {\n      const duration = (performance.now() - start).toFixed(2);\n      console.log(`[DB Profile] ${duration}ms | ${queryStr?.slice(0, 80)}...`);\n    });\n  } as any;\n});\n```\n\nThis will output clear milliseconds timings for all queries run through the pool.',
        timestamp: '10:43 PM'
      }
    ]
  },
  {
    id: 'thread-2',
    title: 'CSS Custom property mappings',
    group: 'Yesterday',
    timestamp: 'Yesterday',
    messages: [
      {
        id: 'm3',
        sender: 'user',
        content: 'Can you map the design.md color tokens to active CSS variables?',
        timestamp: 'Yesterday'
      },
      {
        id: 'm4',
        sender: 'haythem',
        content: 'Certainly. Here are the core tokens mapped under `:root` in `src/index.css`:\n\n```css\n:root {\n  --red: #FF3C00;            /* Primary brand red */\n  --bg-base: #000000;        /* Base page background */\n  --bg-surface: #0A0A0A;     /* Sidebar / Metal background */\n  --bg-card: #121212;        /* Dark sections */\n  --text-primary: #E0E0E4;   /* Light neutrals */\n  --text-muted: #8A9490;      /* Muted text on dark */\n  --border-muted: rgba(200, 194, 191, 0.12);\n}\n```\n\nUse these variables across your styling hooks for uniform visual appearance.',
        timestamp: 'Yesterday'
      }
    ]
  },
  {
    id: 'thread-3',
    title: 'Refactr engine design guidelines',
    group: 'Older',
    timestamp: '3 days ago',
    messages: []
  }
];

function App() {
  const [threads, setThreads] = useState<Thread[]>(SEED_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string | null>('thread-1');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'Local' | 'Worktree' | 'Cloud'>('Worktree');
  const [inputValue, setInputValue] = useState('');

  // Handle active thread lookup
  const activeThread = threads.find(t => t.id === activeThreadId) || null;

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
  };

  const handleNewThread = () => {
    const newId = `thread-${Date.now()}`;
    const newThread: Thread = {
      id: newId,
      title: 'New Session',
      group: 'Today',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [],
    };
    setThreads(prev => [newThread, ...prev]);
    setActiveThreadId(newId);
  };

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content,
      timestamp,
    };

    let targetThreadId = activeThreadId;

    // Create thread if none is active or selected
    if (!targetThreadId) {
      targetThreadId = `thread-${Date.now()}`;
      const newThread: Thread = {
        id: targetThreadId,
        title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
        group: 'Today',
        timestamp,
        messages: [userMessage],
      };
      setThreads(prev => [newThread, ...prev]);
      setActiveThreadId(targetThreadId);
    } else {
      // Append message to active thread
      setThreads(prev => prev.map(t => {
        if (t.id === targetThreadId) {
          const updatedMessages = [...t.messages, userMessage];
          // Auto-rename thread title if it was named "New Session"
          const updatedTitle = t.title === 'New Session' 
            ? content.slice(0, 30) + (content.length > 30 ? '...' : '') 
            : t.title;
          return {
            ...t,
            title: updatedTitle,
            messages: updatedMessages
          };
        }
        return t;
      }));
    }

    // Simulate Haythem AI response
    setTimeout(() => {
      const responseText = generateMockResponse(content, activeTab);
      const haythemMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: 'haythem',
        content: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setThreads(prev => prev.map(t => {
        if (t.id === targetThreadId) {
          return {
            ...t,
            messages: [...t.messages, haythemMessage]
          };
        }
        return t;
      }));
    }, 1000);
  };

  // Helper to generate simulated response texts containing code and design tokens
  const generateMockResponse = (query: string, scope: string): string => {
    const qLower = query.toLowerCase();
    
    if (qLower.includes('refactor') || qLower.includes('function') || qLower.includes('code')) {
      return `Here is a refactored version matching your request under the **${scope}** scope:\n\n\`\`\`typescript\n// Refactored with optimization hook\nexport function resolveContextScope(scope: string): boolean {\n  const activeScopes = ['Local', 'Worktree', 'Cloud'];\n  if (!activeScopes.includes(scope)) {\n    console.warn("[Haythem] Invalid context selector:", scope);\n    return false;\n  }\n  return true;\n}\n\`\`\`\nLet me know if you would like me to generate unit tests for this resolver.`;
    }

    if (qLower.includes('color') || qLower.includes('brand') || qLower.includes('style')) {
      return `I've analyzed the branding styles. The main orange/red accent color is \`#FF3C00\`. Remember, per UI guidelines, this color should be used as a minor highlight (such as selection rings or indicators) and never as a dominant solid background.`;
    }

    return `I received your prompt: "${query}" under context scope: **${scope}**.\n\nHere is how you can implement this in your project workflow:\n\n1. Verify your local workspace configurations.\n2. Ensure standard modules are mapped inside \`vite.config.ts\`.\n3. Run: \`npm run dev\` to test bindings.\n\nLet me know how you'd like to proceed!`;
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-black text-dark-text font-sans">
      {/* Sidebar Navigation */}
      <Sidebar
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={handleSelectThread}
        onNewThread={handleNewThread}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Main Panel Content Area */}
      <MainPanel
        activeThread={activeThread}
        onSendMessage={handleSendMessage}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        inputValue={inputValue}
        setInputValue={setInputValue}
      />
    </div>
  );
}

export default App;
