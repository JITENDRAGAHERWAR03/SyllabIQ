import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  BookOpenCheck,
  HelpCircle,
  Sparkles,
  PlayCircle,
  Map,
  BarChart3,
  Trophy,
  FileText,
  ShieldAlert,
  FileSearch,
  Youtube,
  GraduationCap,
  LogIn
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser } = useAuth();

  const navItems = [
    { id: 'landing', label: 'Platform Home', icon: LayoutDashboard, roles: ['admin', 'teacher', 'student'] },
    { id: 'login', label: 'Login & Role Auth', icon: LogIn, roles: ['admin', 'teacher', 'student'], badge: 'Multi-Role' },
    { id: 'syllabus', label: 'Syllabus & CO Matrix', icon: BookOpenCheck, roles: ['admin', 'teacher', 'student'], badge: 'OBE' },
    { id: 'question-bank', label: 'Question Bank', icon: HelpCircle, roles: ['admin', 'teacher'] },
    { id: 'quiz-generator', label: 'AI Quiz Studio', icon: Sparkles, roles: ['admin', 'teacher'], badge: 'AI' },
    { id: 'quiz-center', label: 'Quiz Center', icon: PlayCircle, roles: ['admin', 'teacher', 'student'] },
    { id: 'roadmap', label: 'AI Learning Roadmap', icon: Map, roles: ['student', 'teacher'], badge: 'Personalized' },
    { id: 'analytics', label: 'OBE Analytics', icon: BarChart3, roles: ['admin', 'teacher', 'student'] },
    { id: 'leaderboard', label: 'Leaderboard & Badges', icon: Trophy, roles: ['admin', 'teacher', 'student'] },
    { id: 'ai-tools', label: 'OCR & YouTube Quiz', icon: Youtube, roles: ['admin', 'teacher', 'student'], badge: 'Multimodal' },
    { id: 'reports', label: 'OBE Reports Export', icon: FileText, roles: ['admin', 'teacher'] },
    { id: 'admin-logs', label: 'Security & Audit', icon: ShieldAlert, roles: ['admin'] },
  ];

  const filteredItems = navItems.filter((item) => item.roles.includes(currentUser.role));

  return (
    <aside className="w-64 shrink-0 hidden md:block border-r border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-4 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        
        {/* Role Identity Banner */}
        <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/40 dark:to-blue-950/30 border border-indigo-100 dark:border-indigo-900/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600 text-white font-bold text-xs">
              {currentUser.role === 'student' && <GraduationCap className="h-4 w-4" />}
              {currentUser.role === 'teacher' && <BookOpenCheck className="h-4 w-4" />}
              {currentUser.role === 'admin' && <ShieldAlert className="h-4 w-4" />}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 capitalize">
                {currentUser.role} Workspace
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {currentUser.department || 'Computer Science'}
              </p>
            </div>
          </div>
        </div>

        {/* Main Navigation List */}
        <div>
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-2">
            Modules & Navigation
          </p>
          <nav className="space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick System Stats Footer */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1 px-3">
          <div className="flex justify-between">
            <span>OBE CO Attainment</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">78.4%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full w-[78.4%]" />
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 pt-1">
            Engineered with Gemini 3.6 & OBE Bloom Taxonomies
          </p>
        </div>

      </div>
    </aside>
  );
};
