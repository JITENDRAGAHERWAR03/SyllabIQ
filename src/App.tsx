import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { CommandPalette } from './components/common/CommandPalette';
import { NotificationsDrawer } from './components/common/NotificationsDrawer';
import { Footer } from './components/common/Footer';

// Modules
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { SyllabusManager } from './components/syllabus/SyllabusManager';
import { CourseOutcomesManager } from './components/syllabus/CourseOutcomesManager';
import { QuestionBankManager } from './components/questionBank/QuestionBankManager';
import { AIQuizGenerator } from './components/quizGenerator/AIQuizGenerator';
import { QuizCenter } from './components/quizRunner/QuizCenter';
import { AIRoadmapManager } from './components/roadmap/AIRoadmapManager';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { LeaderboardView } from './components/leaderboard/LeaderboardView';
import { AIToolsStudio } from './components/aiTools/AIToolsStudio';
import { OBEReportsExporter } from './components/reports/OBEReportsExporter';
import { AdminSecurityLogs } from './components/admin/AdminSecurityLogs';

// Initial Mock Seed Data
import { INITIAL_SYLLABI, INITIAL_QUESTIONS, INITIAL_QUIZZES, INITIAL_ATTEMPTS, INITIAL_NOTIFICATIONS, INITIAL_ROADMAPS } from './data/mockData';
import { Syllabus, Question, Quiz, QuizAttempt, SystemNotification, StudyRoadmap } from './types';

function SyllabIQMainApp() {
  const [activeTab, setActiveTab] = useState('landing');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Platform state
  const [syllabi, setSyllabi] = useState<Syllabus[]>(INITIAL_SYLLABI);
  const [selectedSyllabusId, setSelectedSyllabusId] = useState(INITIAL_SYLLABI[0].id);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [quizzes, setQuizzes] = useState<Quiz[]>(INITIAL_QUIZZES);
  const [attempts, setAttempts] = useState<QuizAttempt[]>(INITIAL_ATTEMPTS);
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);
  const [roadmaps, setRoadmaps] = useState<StudyRoadmap[]>(INITIAL_ROADMAPS);

  const currentSyllabus = syllabi.find((s) => s.id === selectedSyllabusId) || syllabi[0];

  const handleSaveSyllabus = (newSyl: Syllabus) => {
    setSyllabi((prev) => [newSyl, ...prev.filter((s) => s.id !== newSyl.id)]);
  };

  const handleUpdateCourseOutcomes = (outcomes: any) => {
    setSyllabi((prev) =>
      prev.map((s) => (s.id === selectedSyllabusId ? { ...s, courseOutcomes: outcomes } : s))
    );
  };

  const handleSaveQuestion = (q: Question) => {
    setQuestions((prev) => [q, ...prev.filter((item) => item.id !== q.id)]);
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handlePublishQuiz = (newQuiz: Quiz) => {
    setQuizzes((prev) => [newQuiz, ...prev]);
    setActiveTab('quiz-center');
  };

  const handleCompleteAttempt = (att: QuizAttempt) => {
    setAttempts((prev) => [att, ...prev]);
  };

  const handleSaveRoadmap = (rm: StudyRoadmap) => {
    setRoadmaps((prev) => [rm, ...prev.filter((r) => r.id !== rm.id)]);
  };

  const handleMarkNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200 selection:bg-indigo-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        unreadNotificationCount={notifications.filter((n) => !n.read).length}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex gap-6 px-4 sm:px-6 lg:px-8 pt-4">
        
        {/* Left Sidebar Navigation */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Content Area */}
        <main className="flex-1 min-w-0 pb-12">
          {activeTab === 'landing' && <LandingPage onSelectTab={setActiveTab} />}
          {activeTab === 'login' && (
            <LoginPage
              onLoginSuccess={() => setActiveTab('syllabus')}
              onNavigateTab={setActiveTab}
            />
          )}
          {activeTab === 'syllabus' && (
            <div className="space-y-8">
              <SyllabusManager
                syllabi={syllabi}
                onSaveSyllabus={handleSaveSyllabus}
                onSelectSyllabus={setSelectedSyllabusId}
                selectedSyllabusId={selectedSyllabusId}
              />
              <CourseOutcomesManager
                syllabus={currentSyllabus}
                onUpdateOutcomes={handleUpdateCourseOutcomes}
              />
            </div>
          )}
          {activeTab === 'question-bank' && (
            <QuestionBankManager
              questions={questions}
              onSaveQuestion={handleSaveQuestion}
              onDeleteQuestion={handleDeleteQuestion}
            />
          )}
          {activeTab === 'quiz-generator' && (
            <AIQuizGenerator
              syllabi={syllabi}
              onPublishQuiz={handlePublishQuiz}
            />
          )}
          {activeTab === 'quiz-center' && (
            <QuizCenter
              quizzes={quizzes}
              attempts={attempts}
              onCompleteAttempt={handleCompleteAttempt}
              onNavigateRoadmap={() => setActiveTab('roadmap')}
            />
          )}
          {activeTab === 'roadmap' && (
            <AIRoadmapManager
              roadmaps={roadmaps}
              syllabi={syllabi}
              onSaveRoadmap={handleSaveRoadmap}
            />
          )}
          {activeTab === 'analytics' && (
            <AnalyticsDashboard syllabi={syllabi} attempts={attempts} />
          )}
          {activeTab === 'leaderboard' && <LeaderboardView />}
          {activeTab === 'ai-tools' && <AIToolsStudio />}
          {activeTab === 'reports' && (
            <OBEReportsExporter syllabi={syllabi} attempts={attempts} />
          )}
          {activeTab === 'admin-logs' && <AdminSecurityLogs />}
        </main>
      </div>

      {/* Overlays */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={(tab) => {
          if (tab) setActiveTab(tab);
        }}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkNotificationsRead}
        onSelectTab={setActiveTab}
      />

      {/* Footer */}
      <Footer onSelectTab={setActiveTab} />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SyllabIQMainApp />
      </ThemeProvider>
    </AuthProvider>
  );
}
