import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import {
  Brain,
  Sparkles,
  BookOpenCheck,
  HelpCircle,
  PlayCircle,
  Map,
  BarChart3,
  Trophy,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Youtube,
  GraduationCap,
  Users,
  TrendingUp,
  Cpu,
  ChevronDown
} from 'lucide-react';

interface LandingPageProps {
  onSelectTab: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectTab }) => {
  const { switchRole } = useAuth();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const features = [
    {
      title: 'AI Syllabus & CO Extraction',
      desc: 'Upload PDF, DOCX, PPTX, or text files. Automatically extracts Units, Topics, Subtopics, Keywords, and maps CO1-CO6 with Bloom Taxonomy levels.',
      icon: BookOpenCheck,
      color: 'from-blue-500 to-indigo-600',
      tab: 'syllabus'
    },
    {
      title: 'OBE Question Bank & Versioning',
      desc: 'Create, import/export (JSON/CSV), edit, duplicate, approve, and track version history for MCQs, Coding, Case Studies, and Short Answers.',
      icon: HelpCircle,
      color: 'from-indigo-500 to-purple-600',
      tab: 'question-bank'
    },
    {
      title: 'Contextual AI Quiz Generator',
      desc: 'Generates 5 to 100 questions strictly grounded in your uploaded syllabus context. Includes Teacher Review & Approval Panel before publishing.',
      icon: Sparkles,
      color: 'from-cyan-500 to-blue-600',
      tab: 'quiz-generator'
    },
    {
      title: 'Modern Assessment Engine',
      desc: 'Feature-rich student quiz player with live timer, question flagging, auto-save, question palette pagination, shuffle options, and negative marking.',
      icon: PlayCircle,
      color: 'from-emerald-500 to-teal-600',
      tab: 'quiz-center'
    },
    {
      title: 'Personalized AI Learning Roadmap',
      desc: 'Automatically constructs 7-day, 14-day, or 30-day adaptive study schedules based on student weak topics, missed questions, and CO performance.',
      icon: Map,
      color: 'from-amber-500 to-orange-600',
      tab: 'roadmap'
    },
    {
      title: 'Outcome-Based Analytics & Heatmaps',
      desc: 'Real-time charts and CO attainment heatmaps for students and faculty. Track department pass rates, topic accuracy, and question difficulty.',
      icon: BarChart3,
      color: 'from-purple-500 to-pink-600',
      tab: 'analytics'
    },
    {
      title: 'Leaderboard & Achievement Badges',
      desc: 'Gamified global, department, and class rankings with badges for Quiz Masters, Fast Solvers, Perfect Scores, and Consistency Champions.',
      icon: Trophy,
      color: 'from-yellow-500 to-amber-600',
      tab: 'leaderboard'
    },
    {
      title: 'Multimodal OCR & YouTube Quiz Tools',
      desc: 'Transform uploaded lecture notes, PDF scans, or YouTube lecture links into instant summaries, flashcards, and practice quizzes.',
      icon: Youtube,
      color: 'from-rose-500 to-red-600',
      tab: 'ai-tools'
    }
  ];

  const stats = [
    { label: 'Syllabus Parsing Accuracy', value: '99.4%', icon: CheckCircle2 },
    { label: 'Questions Generated', value: '15,000+', icon: Cpu },
    { label: 'CO Attainment Rate', value: '84.2%', icon: TrendingUp },
    { label: 'Active Learners & Faculty', value: '4,800+', icon: Users }
  ];

  const faqs = [
    {
      q: 'How does SyllabIQ ensure AI questions match my exact syllabus?',
      a: 'SyllabIQ uses Google Gemini 3.6 with strict syllabus grounding context constraints. Questions are synthesized strictly from the topics, subtopics, and learning outcomes in your uploaded syllabus, eliminating hallucinated or out-of-scope questions.'
    },
    {
      q: 'What is Course Outcome (CO) & Bloom Taxonomy Mapping?',
      a: 'Outcome-Based Education (OBE) requires mapping each assessment question to specific Course Outcomes (CO1-CO6) and cognitive levels (Remember, Understand, Apply, Analyze, Evaluate, Create). SyllabIQ automates this tagging and tracks student attainment rates.'
    },
    {
      q: 'Can teachers edit or customize AI-generated questions before publishing?',
      a: 'Yes! Module 5 provides a dedicated Question Review Panel where faculty can refine options, correct answers, explanations, regenerate individual questions, or re-tag difficulty before publishing the assessment.'
    },
    {
      q: 'How does the AI Learning Roadmap work for students?',
      a: 'Following a quiz submission, SyllabIQ analyzes weak topics and missed questions to automatically create a day-by-day 7-day, 14-day, or 30-day study plan with revision notes, practice tasks, and mini-quizzes.'
    }
  ];

  return (
    <div className="space-y-16 py-6">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-slate-900 to-blue-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-indigo-800/40">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span>AI Powered Outcome-Based Learning & Assessment Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
          >
            Transform Syllabi into{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              Outcome-Based AI Assessments
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal"
          >
            SyllabIQ extracts Course Outcomes (CO1-CO6), synthesizes Bloom’s Taxonomy questions, delivers modern timed quizzes, and generates 7 to 30-day personalized AI learning roadmaps for every student.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => {
                switchRole('teacher');
                onSelectTab('syllabus');
              }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/30 transition-all flex items-center gap-2 group cursor-pointer"
            >
              <BookOpenCheck className="h-4 w-4" />
              <span>Upload Syllabus & Extract COs</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                switchRole('student');
                onSelectTab('quiz-center');
              }}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <PlayCircle className="h-4 w-4 text-emerald-400" />
              <span>Take Demo OB-Assessment</span>
            </button>
          </motion.div>

          {/* Role quick switcher buttons on Hero */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
            <span>Explore by Role:</span>
            <button
              onClick={() => { switchRole('teacher'); onSelectTab('quiz-generator'); }}
              className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-indigo-300 font-medium"
            >
              Faculty View (AI Quiz Studio)
            </button>
            <button
              onClick={() => { switchRole('student'); onSelectTab('roadmap'); }}
              className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-cyan-300 font-medium"
            >
              Student View (AI Roadmap)
            </button>
            <button
              onClick={() => { switchRole('admin'); onSelectTab('admin-logs'); }}
              className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-emerald-300 font-medium"
            >
              Admin View (Audit Logs)
            </button>
          </div>

        </div>
      </section>

      {/* Real-time Statistics Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4"
            >
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Core Feature Cards Grid */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Comprehensive Outcome-Based Architecture
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Everything you need to manage syllabi, map Course Outcomes (CO1-CO6), generate contextual questions, and deliver AI tutoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                onClick={() => onSelectTab(feat.tab)}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} text-white flex items-center justify-center shadow-md`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Open Module</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Role Showcase */}
      <section className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            Role-Based Workspaces
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Designed for Faculty, Students, and Administrators
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
            <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400 w-fit">
              <BookOpenCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Teacher Workspace</h3>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-center gap-2">✓ Upload & edit syllabus units</li>
              <li className="flex items-center gap-2">✓ Auto-generate questions by CO & Bloom level</li>
              <li className="flex items-center gap-2">✓ Question review, approval & publishing</li>
              <li className="flex items-center gap-2">✓ Faculty analytics & CO attainment reports</li>
            </ul>
            <button
              onClick={() => { switchRole('teacher'); onSelectTab('syllabus'); }}
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all cursor-pointer"
            >
              Switch to Teacher Dashboard
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 w-fit">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Student Workspace</h3>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-center gap-2">✓ Timed assessments with flag & auto-save</li>
              <li className="flex items-center gap-2">✓ Personalized AI score analysis & feedback</li>
              <li className="flex items-center gap-2">✓ 7-30 day adaptive AI learning roadmaps</li>
              <li className="flex items-center gap-2">✓ Leaderboards, streaks & badges</li>
            </ul>
            <button
              onClick={() => { switchRole('student'); onSelectTab('quiz-center'); }}
              className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all cursor-pointer"
            >
              Switch to Student Dashboard
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
            <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Admin Workspace</h3>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-center gap-2">✓ System audit logs & security middleware</li>
              <li className="flex items-center gap-2">✓ Department-wide CO attainment metrics</li>
              <li className="flex items-center gap-2">✓ User permissions & role access control</li>
              <li className="flex items-center gap-2">✓ PDF & Excel report exports</li>
            </ul>
            <button
              onClick={() => { switchRole('admin'); onSelectTab('admin-logs'); }}
              className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all cursor-pointer"
            >
              Switch to Admin Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section (Demo) */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            SyllabIQ Platform Pricing
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Flexible options for individual educators, academic departments, and institutional universities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Starter Free</h3>
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100">$0 <span className="text-xs font-normal text-slate-500">/ mo</span></p>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2">
              <li>✓ 1 Active Course Syllabus</li>
              <li>✓ Up to 50 AI Questions/mo</li>
              <li>✓ Standard Quiz Player</li>
            </ul>
            <button onClick={() => onSelectTab('syllabus')} className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs text-slate-800 dark:text-slate-200 cursor-pointer">
              Current Plan
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-b from-indigo-500/10 to-blue-500/10 border-2 border-indigo-500 space-y-4 relative shadow-lg">
            <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
              POPULAR
            </span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Faculty Pro</h3>
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100">$29 <span className="text-xs font-normal text-slate-500">/ mo</span></p>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2">
              <li>✓ Unlimited Syllabi & CO Mapping</li>
              <li>✓ Unlimited AI Questions & Reviews</li>
              <li>✓ AI Learning Roadmaps & AI Tutor</li>
              <li>✓ OCR & YouTube Quiz Tools</li>
            </ul>
            <button onClick={() => onSelectTab('quiz-generator')} className="w-full py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md shadow-indigo-500/30 cursor-pointer">
              Try Pro Features
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Department Enterprise</h3>
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100">$199 <span className="text-xs font-normal text-slate-500">/ mo</span></p>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2">
              <li>✓ Full Department CO Attainment Analytics</li>
              <li>✓ PDF/Excel OBE Reports Export</li>
              <li>✓ Custom Roles & Admin Audit Logs</li>
            </ul>
            <button onClick={() => onSelectTab('reports')} className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs text-slate-800 dark:text-slate-200 cursor-pointer">
              Explore Enterprise Reports
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="space-y-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-extrabold text-center text-slate-900 dark:text-slate-100">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-800 dark:text-slate-100"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
