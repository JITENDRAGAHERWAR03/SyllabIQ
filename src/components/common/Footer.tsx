import React from 'react';
import { Brain, ShieldCheck, Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC<{ onSelectTab: (tab: string) => void }> = ({ onSelectTab }) => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-blue-600 flex items-center justify-center text-white shadow-xs">
                <Brain className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
                SyllabIQ
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              AI Powered Outcome-Based Learning & Assessment Platform. Streamlining course outcomes (CO1-CO6), syllabus extraction, question generation, and personalized study roadmaps.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">
              Core Modules
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => onSelectTab('syllabus')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  AI Syllabus & CO Matrix
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('quiz-generator')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  AI Quiz Studio
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('question-bank')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  OBE Question Bank
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('roadmap')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Personalized AI Roadmaps
                </button>
              </li>
            </ul>
          </div>

          {/* OBE & Analytics */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">
              Assessment & Tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => onSelectTab('analytics')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  CO Attainment Analytics
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('leaderboard')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Department Leaderboards
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('ai-tools')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  OCR & YouTube Quiz Tool
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('reports')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  PDF & Excel Reports
                </button>
              </li>
            </ul>
          </div>

          {/* OBE Standards Badge */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">
              OBE Standards & AI
            </h4>
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Bloom's Taxonomy Compliant</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Supports Remember, Understand, Apply, Analyze, Evaluate, and Create levels with CO1-CO6 attainment tracking.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-slate-200 dark:border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <p>© 2026 SyllabIQ Platform. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Powered by</span>
            <Sparkles className="h-3.5 w-3.5 text-indigo-500 inline" />
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">Google Gemini 3.6</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
