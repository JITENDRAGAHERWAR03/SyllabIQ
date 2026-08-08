import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { UserRole } from '../../types';
import {
  Brain,
  Moon,
  Sun,
  Bell,
  Search,
  UserCheck,
  ShieldAlert,
  GraduationCap,
  BookOpen,
  Sparkles,
  LogIn
} from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenNotifications: () => void;
  unreadNotificationCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  onOpenNotifications,
  unreadNotificationCount,
  activeTab,
  setActiveTab
}) => {
  const { currentUser, switchRole } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 dark:from-indigo-400 dark:via-blue-400 dark:to-cyan-400 bg-clip-text text-transparent tracking-tight">
                SyllabIQ
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-md border border-indigo-200 dark:border-indigo-800/60">
                AI OBE v2.0
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block font-medium">
              Outcome-Based Learning & Assessment
            </p>
          </div>
        </div>

        {/* Command Palette Trigger */}
        <div className="flex-1 max-w-md hidden md:block">
          <button
            onClick={onOpenCommandPalette}
            className="w-full flex items-center justify-between px-3.5 py-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 rounded-xl transition-all shadow-inner"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <span>Search syllabus, quizzes, COs, questions...</span>
            </span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600 shadow-xs">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right Actions: Role Switcher, Notifications, Dark Mode, Profile */}
        <div className="flex items-center gap-2.5">
          
          {/* Quick Search Mobile Icon */}
          <button
            onClick={onOpenCommandPalette}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg md:hidden"
            title="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Role Switcher Pill */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium">
            <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 px-2 hidden sm:inline">
              Role:
            </span>
            {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => {
              const isActive = currentUser.role === r;
              return (
                <button
                  key={r}
                  onClick={() => switchRole(r)}
                  className={`px-2.5 py-1 rounded-lg capitalize transition-all ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-semibold shadow-xs border border-slate-200 dark:border-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {r === 'student' && <GraduationCap className="h-3 w-3 inline mr-1" />}
                  {r === 'teacher' && <BookOpen className="h-3 w-3 inline mr-1" />}
                  {r === 'admin' && <ShieldAlert className="h-3 w-3 inline mr-1" />}
                  {r}
                </button>
              );
            })}
          </div>

          {/* Notifications Button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            title="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 text-[10px] font-bold text-white bg-rose-500 rounded-full flex items-center justify-center animate-pulse">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {/* Login Portal Button */}
          <button
            onClick={() => setActiveTab('login')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'login'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800'
            }`}
            title="Open Institutional Login Portal"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Login / Roles</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5 text-amber-400" />}
          </button>

          {/* User Profile Avatar */}
          <div
            onClick={() => setActiveTab('login')}
            className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800 cursor-pointer hover:opacity-80 transition-opacity"
            title="Click to manage account / login"
          >
            <img
              src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={currentUser.name}
              className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-500/30"
            />
            <div className="hidden lg:block text-left">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-none">
                {currentUser.name}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 capitalize mt-0.5">
                {currentUser.role} • {currentUser.department?.split(' ')[0]}
              </p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
