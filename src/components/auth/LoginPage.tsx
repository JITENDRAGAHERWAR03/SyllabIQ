import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole, UserProfile } from '../../types';
import { INITIAL_USERS } from '../../data/mockData';
import {
  ShieldCheck,
  GraduationCap,
  BookOpen,
  ShieldAlert,
  LogIn,
  CheckCircle2,
  User,
  Mail,
  Lock,
  ArrowRight,
  LogOut,
  Sparkles,
  School,
  Building2,
  KeyRound
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigateTab }) => {
  const { currentUser, loginAsUser, switchRole } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentUser.role || 'teacher');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [successMsg, setSuccessMsg] = useState('');

  // Find demo account for selected role
  const targetDemoUser = INITIAL_USERS.find((u) => u.role === selectedRole) || INITIAL_USERS[0];

  const handleDemoLogin = (user: UserProfile) => {
    loginAsUser(user.id);
    setSuccessMsg(`Authenticated successfully as ${user.name} (${user.role.toUpperCase()})`);
    setTimeout(() => {
      setSuccessMsg('');
      if (onLoginSuccess) onLoginSuccess();
      if (onNavigateTab) {
        if (user.role === 'student') onNavigateTab('quiz-center');
        else if (user.role === 'teacher') onNavigateTab('syllabus');
        else onNavigateTab('analytics');
      }
    }, 900);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Match by role or create fallback login
    const foundUser = INITIAL_USERS.find(u => u.role === selectedRole);
    if (foundUser) {
      handleDemoLogin(foundUser);
    } else {
      switchRole(selectedRole);
      setSuccessMsg(`Logged in with role: ${selectedRole.toUpperCase()}`);
      setTimeout(() => setSuccessMsg(''), 1000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 text-white shadow-xl relative overflow-hidden border border-indigo-500/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Multi-Role Outcome Based Access Control</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              SyllabIQ Institutional Authentication
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Sign in as a <span className="text-cyan-400 font-semibold">Student</span>, <span className="text-indigo-300 font-semibold">Teacher</span>, or <span className="text-rose-300 font-semibold">Administrator</span> to access targeted OBE assessment tools, syllabus design studios, and analytics.
            </p>
          </div>

          {/* Current Session Badge */}
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2 shrink-0 w-full md:w-auto">
            <div className="flex items-center gap-3">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-indigo-400/50"
              />
              <div>
                <p className="text-xs font-bold text-white">{currentUser.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                    currentUser.role === 'admin'
                      ? 'bg-rose-500/30 text-rose-200 border border-rose-400/30'
                      : currentUser.role === 'teacher'
                      ? 'bg-indigo-500/30 text-indigo-200 border border-indigo-400/30'
                      : 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/30'
                  }`}>
                    {currentUser.role}
                  </span>
                  <span className="text-[10px] text-slate-400">• Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Banner */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 flex items-center gap-3 text-xs font-bold animate-fadeIn">
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 1-Click Quick Demo Login Cards */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">
          Quick Demo Role Login (1-Click Switch)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Student Card */}
          <div
            onClick={() => handleDemoLogin(INITIAL_USERS[2])}
            className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
              currentUser.role === 'student'
                ? 'bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/40 dark:to-slate-900 border-emerald-400 dark:border-emerald-600 shadow-md'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
                STUDENT
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 transition-colors">
                Alex Rivera
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                alex.rivera@student.syllabiq.edu
              </p>
              <div className="pt-2 text-[11px] text-slate-600 dark:text-slate-400 font-medium space-y-1">
                <p>✓ Attempt quizzes & view instant solutions</p>
                <p>✓ Track CO attainment & weaknesses</p>
                <p>✓ AI Study Roadmaps & Flashcards</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span>Sign in as Student</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Teacher Card */}
          <div
            onClick={() => handleDemoLogin(INITIAL_USERS[1])}
            className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
              currentUser.role === 'teacher'
                ? 'bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950/40 dark:to-slate-900 border-indigo-400 dark:border-indigo-600 shadow-md'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300">
                FACULTY / TEACHER
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition-colors">
                Prof. Marcus Vance
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                marcus.vance@syllabiq.edu
              </p>
              <div className="pt-2 text-[11px] text-slate-600 dark:text-slate-400 font-medium space-y-1">
                <p>✓ Upload Syllabus & map CO1–CO6</p>
                <p>✓ Generate AI Contextual Quizzes</p>
                <p>✓ Export OBE Attainment Reports</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span>Sign in as Teacher</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Admin Card */}
          <div
            onClick={() => handleDemoLogin(INITIAL_USERS[0])}
            className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
              currentUser.role === 'admin'
                ? 'bg-gradient-to-b from-rose-50 to-white dark:from-rose-950/40 dark:to-slate-900 border-rose-400 dark:border-rose-600 shadow-md'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-rose-300 dark:hover:border-rose-700'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="p-3 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300">
                ADMINISTRATOR
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-rose-600 transition-colors">
                Dr. Evelyn Carter
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                admin@syllabiq.edu
              </p>
              <div className="pt-2 text-[11px] text-slate-600 dark:text-slate-400 font-medium space-y-1">
                <p>✓ Institutional Security Logs & Audit</p>
                <p>✓ Accreditation Compliance Overview</p>
                <p>✓ Faculty & Student Permission Manager</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-rose-600 dark:text-rose-400">
              <span>Sign in as Admin</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </div>

      {/* Manual Custom Login Form */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-indigo-600" />
              <span>Custom Role Login Portal</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select desired role, enter institutional credentials, and access role-based features.
            </p>
          </div>

          {/* Role Pill Switcher */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setSelectedRole(r);
                  const demo = INITIAL_USERS.find(u => u.role === r);
                  if (demo) {
                    setEmail(demo.email);
                    setPassword('••••••••');
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                  selectedRole === r
                    ? r === 'student'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : r === 'teacher'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Institutional Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email || targetDemoUser.email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Account Security Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password || '••••••••'}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Department */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Academic Department
              </label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Role indicator */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Role Privileges
              </label>
              <div className="px-3 py-2 text-xs font-bold rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 flex items-center justify-between">
                <span className="capitalize">{selectedRole} Privileges</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-600 text-white font-mono">
                  {selectedRole === 'admin' ? 'FULL SYSTEM ACCESS' : selectedRole === 'teacher' ? 'FACULTY ACCESS' : 'LEARNER ACCESS'}
                </span>
              </div>
            </div>

          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                const demo = INITIAL_USERS.find(u => u.role === selectedRole);
                if (demo) handleDemoLogin(demo);
              }}
              className="px-4 py-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 rounded-xl"
            >
              Autofill {selectedRole.toUpperCase()} Credentials
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center gap-2 cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              <span>Log In as {selectedRole.toUpperCase()}</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};
