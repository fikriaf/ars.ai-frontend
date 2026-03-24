import React, { useState } from 'react';
import { 
  Send, 
  Plus, 
  Search, 
  MoreVertical, 
  Paperclip, 
  Mic, 
  Image as ImageIcon,
  Code,
  Sparkles,
  ChevronRight,
  Info,
  History,
  Layout,
  Cpu,
  Zap,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const projects = [
  { id: 1, name: 'E-commerce Redesign', active: true, color: '#003b93' },
  { id: 2, name: 'Marketing Campaign', active: false, color: '#0051c3' },
  { id: 3, name: 'Mobile App V2', active: false, color: '#434653' },
  { id: 4, name: 'Brand Identity', active: false, color: '#c3c6d6' },
];

const initialMessages = [
  { 
    id: 1, 
    role: 'assistant', 
    content: "Hi Vulgan! I've analyzed the latest traffic data for the E-commerce project. Conversion rates are up by 12% since we implemented the new checkout flow. Would you like to see a detailed breakdown?",
    time: '10:24 AM',
    model: 'Architect-v4'
  },
  { 
    id: 2, 
    role: 'user', 
    content: "That's great news! Can you compare this with the same period last month and highlight which traffic sources contributed most to this growth?",
    time: '10:25 AM'
  },
  { 
    id: 3, 
    role: 'assistant', 
    content: "Comparing with February 2026: Organic search and Direct traffic are the primary drivers. Organic search saw a 15% increase in conversions, while Direct traffic grew by 8%. I've prepared a visualization of the attribution model for you.",
    time: '10:26 AM',
    model: 'Architect-v4',
    attachment: { type: 'chart', title: 'Attribution Model' }
  },
];

export const Chat = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isProjectSidebarOpen, setIsProjectSidebarOpen] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        role: 'assistant',
        content: "I'm processing that request. I'll have the comparison ready in just a moment.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: 'Architect-v4'
      }]);
    }, 1000);
  };

  return (
    <div className="flex-1 h-screen flex bg-surface overflow-hidden relative">
      {/* Project Sidebar */}
      <div className={cn(
        "fixed lg:relative z-30 w-72 h-full border-r border-outline-variant bg-white flex flex-col transition-transform duration-300",
        isProjectSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 border-b border-outline-variant mt-12 lg:mt-0">
          <button className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary-container transition-colors">
            <Plus className="w-5 h-5" />
            New Session
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <p className="px-2 mb-3 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Active Projects</p>
            <div className="space-y-1">
              {projects.map((project) => (
                <button 
                  key={project.id}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-left group",
                    project.active ? "bg-surface-container text-primary" : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                  )}
                >
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: project.color}}></div>
                  <span className="font-semibold flex-1 truncate">{project.name}</span>
                  {project.active && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="px-2 mb-3 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Recent Sessions</p>
            <div className="space-y-1">
              {['Q1 Performance Review', 'Ad Spend Optimization', 'User Feedback Analysis'].map((session) => (
                <button key={session} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-left">
                  <History className="w-4 h-4" />
                  <span className="text-sm font-medium truncate">{session}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-surface relative min-w-0">
        <header className="h-16 border-b border-outline-variant bg-white/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsProjectSidebarOpen(!isProjectSidebarOpen)}
              className="lg:hidden p-2 hover:bg-surface-container rounded-lg transition-colors"
            >
              <Layout className="w-5 h-5 text-on-surface-variant" />
            </button>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-base md:text-lg tracking-tight truncate">Architect-v4</h2>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] md:text-[10px] font-bold text-on-surface-variant uppercase tracking-widest truncate">Active Intelligence</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-surface-container rounded-lg transition-colors">
              <Search className="w-5 h-5 text-on-surface-variant" />
            </button>
            <button className="p-2 hover:bg-surface-container rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-on-surface-variant" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8 scroll-smooth">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-3 md:gap-4 max-w-4xl",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "w-8 h-8 md:w-10 md:h-10 rounded-xl flex-shrink-0 flex items-center justify-center",
                  msg.role === 'user' ? "bg-primary text-white" : "bg-primary-container text-white"
                )}>
                  {msg.role === 'user' ? 'VS' : <Sparkles className="w-4 h-4 md:w-5 md:h-5" />}
                </div>
                <div className={cn(
                  "flex flex-col gap-1.5 max-w-[85%] md:max-w-none",
                  msg.role === 'user' ? "items-end" : "items-start"
                )}>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] md:text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                      {msg.role === 'user' ? 'You' : msg.model}
                    </span>
                    <span className="text-[9px] md:text-[10px] text-on-surface-variant/60 font-medium">{msg.time}</span>
                  </div>
                  <div className={cn(
                    "p-3 md:p-4 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-primary text-white rounded-tr-none" 
                      : "bg-white border border-outline-variant card-shadow rounded-tl-none"
                  )}>
                    {msg.content}
                    {msg.attachment && (
                      <div className="mt-4 p-3 bg-surface-container rounded-xl border border-outline-variant flex items-center gap-3 cursor-pointer hover:bg-outline-variant transition-colors">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex-shrink-0 flex items-center justify-center border border-outline-variant">
                          <Layout className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] md:text-xs font-bold truncate">{msg.attachment.title}</p>
                          <p className="text-[9px] md:text-[10px] text-on-surface-variant truncate">Click to expand visualization</p>
                        </div>
                        <ChevronRight className="w-4 h-4 ml-auto flex-shrink-0 text-on-surface-variant" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-4 md:p-6 bg-surface border-t border-outline-variant">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute -top-12 left-0 right-0 flex gap-2 overflow-x-auto pb-2 scrollbar-hide px-2">
              {['Analyze conversion rate', 'Summarize traffic', 'Compare with last month', 'Export session data'].map((suggestion) => (
                <button key={suggestion} className="whitespace-nowrap px-3 py-1.5 bg-white border border-outline-variant rounded-full text-[10px] md:text-xs font-semibold text-on-surface-variant hover:border-primary hover:text-primary transition-all shadow-sm">
                  {suggestion}
                </button>
              ))}
            </div>
            <div className="bg-white border border-outline-variant rounded-2xl shadow-lg focus-within:ring-2 focus-within:ring-primary/20 transition-all overflow-hidden">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Ask Architect anything..."
                className="w-full p-3 md:p-4 text-sm bg-transparent border-none focus:outline-none resize-none h-20 md:h-24"
              />
              <div className="flex items-center justify-between px-3 md:px-4 py-2 md:py-3 bg-surface-container/50 border-t border-outline-variant">
                <div className="flex items-center gap-0.5 md:gap-1">
                  <button className="p-1.5 md:p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 md:p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
                    <ImageIcon className="w-4 h-4" />
                  </button>
                  <button className="hidden sm:block p-1.5 md:p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
                    <Code className="w-4 h-4" />
                  </button>
                  <div className="hidden sm:block w-px h-4 bg-outline-variant mx-1"></div>
                  <button className="p-1.5 md:p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant">
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="bg-primary text-white px-3 md:px-4 py-1.5 md:py-2 rounded-xl font-bold text-xs md:text-sm flex items-center gap-2 hover:bg-primary-container transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="hidden sm:inline">Send</span>
                  <Send className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Context Panel */}
      <div className="w-80 border-l border-outline-variant bg-white p-6 flex flex-col gap-8 hidden xl:flex">
        <div>
          <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            Session Context
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-surface-container rounded-2xl border border-outline-variant">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Active Intelligence</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold">Architect-v4</p>
                  <p className="text-[10px] text-on-surface-variant">Optimized for Analytics</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-surface-container rounded-2xl border border-outline-variant">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Project Scope</p>
              <p className="text-sm font-bold">E-commerce Redesign</p>
              <p className="text-xs text-on-surface-variant mt-1">Analyzing conversion funnels and user behavior patterns.</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Layout, label: 'Visualizer' },
              { icon: Code, label: 'API Docs' },
              { icon: History, label: 'Logs' },
              { icon: Settings, label: 'Config' }
            ].map((action) => (
              <button key={action.label} className="p-3 bg-white border border-outline-variant rounded-xl hover:border-primary hover:text-primary transition-all flex flex-col items-center gap-2 group shadow-sm">
                <action.icon className="w-5 h-5 text-on-surface-variant group-hover:text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto p-4 bg-primary/5 rounded-2xl border border-primary/10">
          <p className="text-xs font-semibold text-primary mb-2">Pro Tip</p>
          <p className="text-[11px] text-on-surface-variant leading-relaxed">
            You can use <kbd className="px-1 py-0.5 bg-white border border-outline-variant rounded text-[9px] font-bold">@project</kbd> to reference specific data sources in your queries.
          </p>
        </div>
      </div>
    </div>
  );
};
