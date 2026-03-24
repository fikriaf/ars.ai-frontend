import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Settings, 
  Users, 
  BarChart3, 
  Layers, 
  HelpCircle,
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: MessageSquare, label: 'Chat', path: '/chat' },
  { icon: Users, label: 'Audience', path: '/audience' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Layers, label: 'Projects', path: '/projects' },
];

const secondaryNavItems = [
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: HelpCircle, label: 'Help', path: '/help' },
];

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white border border-outline-variant rounded-lg shadow-sm"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-white border-r border-outline-variant flex flex-col transition-transform duration-300 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">U</span>
        </div>
        <span className="font-display font-bold text-xl tracking-tight">Unfil.ai</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        <p className="px-2 mb-2 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
          Main Menu
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
              isActive 
                ? "bg-primary/10 text-primary" 
                : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
            {item.label === 'Chat' && (
              <span className="ml-auto bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full">
                4
              </span>
            )}
          </NavLink>
        ))}

        <div className="pt-8">
          <p className="px-2 mb-2 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
            System
          </p>
          {secondaryNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-outline-variant">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-container cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white font-semibold">
            VS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Vulgan Saran</p>
            <p className="text-xs text-on-surface-variant truncate">vulgansaran@gmail.com</p>
          </div>
          <LogOut className="w-4 h-4 text-on-surface-variant" />
        </div>
      </div>
    </aside>
    </>
  );
};
