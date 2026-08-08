import React, { useState, useEffect } from 'react';
import { Search, X, BookOpen, HelpCircle, Sparkles, Map, BarChart3, Trophy, FileText, ArrowRight, LogIn } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onSelectTab }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onSelectTab(''); // will trigger open
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { id: 'login', title: 'Institutional Login & Role Portal', icon: LogIn, desc: 'Sign in as Student, Teacher, or Admin' },
    { id: 'syllabus', title: 'Syllabus & CO Mapping Matrix', icon: BookOpen, desc: 'View Subject Units, Topics, Subtopics & Bloom Levels' },
    { id: 'question-bank', title: 'Question Bank', icon: HelpCircle, desc: 'Manage MCQs, Coding, Case Studies & Bloom Levels' },
    { id: 'quiz-generator', title: 'AI Quiz Studio', icon: Sparkles, desc: 'Generate 5 to 100 contextual syllabus questions' },
    { id: 'quiz-center', title: 'Quiz Center', icon: Sparkles, desc: 'Take active assessments & view AI score analysis' },
    { id: 'roadmap', title: 'AI Learning Roadmap', icon: Map, desc: 'Personalized 7, 14, 30 day adaptive study schedule' },
    { id: 'analytics', title: 'OBE Analytics & Heatmaps', icon: BarChart3, desc: 'CO Attainment rates & Class mastery trends' },
    { id: 'leaderboard', title: 'Leaderboard & Badges', icon: Trophy, desc: 'Student department rankings & achievement badges' },
    { id: 'ai-tools', title: 'OCR & YouTube Quiz Generator', icon: FileText, desc: 'Extract quizzes & flashcards from docs or videos' },
    { id: 'reports', title: 'Generate PDF Reports', icon: FileText, desc: 'Export outcome attainment and student progress PDF' },
  ];

  const filtered = actions.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in duration-150">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="h-5 w-5 text-indigo-500" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search modules (e.g., 'CO1', 'Quiz', 'Roadmap')..."
            className="w-full bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching modules or actions found for "{query}".
            </div>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => {
                    onSelectTab(action.id);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {action.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {action.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })
          )}
        </div>

        {/* Command Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>Tip: Press <kbd className="px-1 py-0.5 bg-slate-200 dark:bg-slate-800 rounded">ESC</kbd> to dismiss</span>
          <span>SyllabIQ Quick Navigator</span>
        </div>

      </div>
    </div>
  );
};
