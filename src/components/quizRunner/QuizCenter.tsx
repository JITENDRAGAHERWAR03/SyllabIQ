import React, { useState } from 'react';
import { Quiz, QuizAttempt } from '../../types';
import { QuizPlayer } from './QuizPlayer';
import { QuizResultsView } from './QuizResultsView';
import { PlayCircle, Clock, Sparkles, CheckCircle2, Trophy, RotateCw, ArrowRight } from 'lucide-react';

interface QuizCenterProps {
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  onCompleteAttempt: (attempt: QuizAttempt) => void;
  onNavigateRoadmap: () => void;
}

export const QuizCenter: React.FC<QuizCenterProps> = ({
  quizzes,
  attempts,
  onCompleteAttempt,
  onNavigateRoadmap
}) => {
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [viewAttempt, setViewAttempt] = useState<QuizAttempt | null>(null);

  if (activeQuiz) {
    return (
      <QuizPlayer
        quiz={activeQuiz}
        onCompleteAttempt={(attempt) => {
          onCompleteAttempt(attempt);
          setActiveQuiz(null);
          setViewAttempt(attempt);
        }}
        onCancel={() => setActiveQuiz(null)}
      />
    );
  }

  if (viewAttempt) {
    const quiz = quizzes.find((q) => q.id === viewAttempt.quizId) || quizzes[0];
    return (
      <QuizResultsView
        quiz={quiz}
        attempt={viewAttempt}
        onGenerateRoadmap={onNavigateRoadmap}
        onRetakeQuiz={() => {
          setViewAttempt(null);
          setActiveQuiz(quiz);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <PlayCircle className="h-6 w-6 text-emerald-600" />
            <span>Module 6 & 7: OB-Assessment Center & Quiz Runner</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Take live timed assessments with automatic saving, question flagging, negative marking, and instant AI score diagnostics.
          </p>
        </div>
      </div>

      {/* Available Published Quizzes Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Available Course Assessments ({quizzes.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizzes.map((quiz) => {
            const pastAttempt = attempts.find((a) => a.quizId === quiz.id);

            return (
              <div
                key={quiz.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                      {quiz.subjectName}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {quiz.settings.timeLimitMinutes} Mins
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {quiz.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {quiz.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  {pastAttempt ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-emerald-600">Score: {pastAttempt.percentage}%</span>
                      <button
                        onClick={() => setViewAttempt(pastAttempt)}
                        className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold underline"
                      >
                        View AI Diagnostic
                      </button>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-400">
                      {quiz.questions.length} Questions • {quiz.totalMarks} Marks
                    </span>
                  )}

                  <button
                    onClick={() => setActiveQuiz(quiz)}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5"
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>{pastAttempt ? 'Retake Test' : 'Start Assessment'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
