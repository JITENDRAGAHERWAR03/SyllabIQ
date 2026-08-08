import React, { useState, useEffect } from 'react';
import { Quiz, QuizAttempt, QuestionResponse } from '../../types';
import {
  Timer,
  Flag,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  CheckCircle,
  Save,
  HelpCircle,
  AlertTriangle,
  Play
} from 'lucide-react';

interface QuizPlayerProps {
  quiz: Quiz;
  onCompleteAttempt: (attempt: QuizAttempt) => void;
  onCancel: () => void;
}

export const QuizPlayer: React.FC<QuizPlayerProps> = ({ quiz, onCompleteAttempt, onCancel }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(quiz.settings.timeLimitMinutes * 60);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);

  // Timer Countdown Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentQ = quiz.questions[currentIndex];

  const handleSelectOption = (optId: string) => {
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: optId }));
  };

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    const responses: Record<string, QuestionResponse> = {};

    quiz.questions.forEach((q) => {
      const ans = userAnswers[q.id];
      const correctOpt = q.options?.find((o) => o.isCorrect)?.id || q.correctAnswer;
      const isCorrect = ans === correctOpt;

      let marksObtained = 0;
      if (isCorrect) {
        marksObtained = q.marks;
      } else if (ans && quiz.settings.negativeMarking) {
        marksObtained = -quiz.settings.negativeMarksPerWrong;
      }

      score += marksObtained;

      responses[q.id] = {
        questionId: q.id,
        userAnswer: ans || '',
        isCorrect,
        marksObtained,
        timeSpentSeconds: 45,
        flagged: Boolean(flagged[q.id])
      };
    });

    const totalMarks = quiz.totalMarks || quiz.questions.length * 2;
    const finalScore = Math.max(0, score);
    const percentage = Number(((finalScore / totalMarks) * 100).toFixed(1));

    const attempt: QuizAttempt = {
      id: `att-${Date.now()}`,
      quizId: quiz.id,
      quizTitle: quiz.title,
      subjectName: quiz.subjectName,
      userId: 'user-student',
      userName: 'Alex Rivera',
      startedAt: new Date().toISOString(),
      submittedAt: new Date().toISOString(),
      isCompleted: true,
      responses,
      score: finalScore,
      totalMarks,
      percentage,
      timeSpentSeconds: quiz.settings.timeLimitMinutes * 60 - timeRemainingSeconds
    };

    onCompleteAttempt(attempt);
  };

  const minutes = Math.floor(timeRemainingSeconds / 60);
  const seconds = timeRemainingSeconds % 60;
  const progressPercent = ((currentIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Quiz Top Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {quiz.title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {quiz.subjectName} • Question {currentIndex + 1} of {quiz.questions.length}
          </p>
        </div>

        <div className="flex items-center gap-4">
          
          {/* Timer Display */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono font-bold text-sm border border-indigo-200 dark:border-indigo-800">
            <Timer className="h-4 w-4 text-indigo-500 animate-pulse" />
            <span>
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setShowReviewModal(true)}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-md cursor-pointer"
          >
            Finish Assessment
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-500 to-blue-500 h-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Question Display */}
        <div className="lg:col-span-3 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-indigo-600 text-white font-mono text-xs font-bold">
                  {currentQ.coMapping.join(', ')}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-blue-800">
                  Bloom: {currentQ.bloomLevel}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  ({currentQ.marks} Marks)
                </span>
              </div>

              <button
                onClick={() => toggleFlag(currentQ.id)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-xl transition-colors ${
                  flagged[currentQ.id]
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Flag className={`h-3.5 w-3.5 ${flagged[currentQ.id] ? 'fill-amber-500 text-amber-500' : ''}`} />
                <span>{flagged[currentQ.id] ? 'Flagged' : 'Flag Question'}</span>
              </button>
            </div>

            <p className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {currentQ.questionText}
            </p>

            {/* Options */}
            {currentQ?.options && (
              <div className="space-y-2.5">
                {(currentQ.options || []).map((opt) => {
                  const isSelected = userAnswers[currentQ.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full p-4 rounded-xl text-xs font-semibold text-left transition-all border flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                          : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{opt.text}</span>
                      <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 dark:border-slate-600'
                      }`}>
                        {isSelected && <div className="h-1.5 w-1.5 bg-white rounded-full" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Pagination controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center gap-1 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>

              <button
                disabled={currentIndex === (quiz?.questions || []).length - 1}
                onClick={() => setCurrentIndex((prev) => Math.min((quiz?.questions || []).length - 1, prev + 1))}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Question Palette Sidebar */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Question Palette
            </h3>

            <div className="grid grid-cols-5 gap-2">
              {(quiz?.questions || []).map((q, idx) => {
                const isAnswered = Boolean(userAnswers[q.id]);
                const isFlag = Boolean(flagged[q.id]);
                const isCurrent = idx === currentIndex;

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 w-full rounded-xl text-xs font-bold flex items-center justify-center transition-all cursor-pointer relative ${
                      isCurrent
                        ? 'ring-2 ring-indigo-500 ring-offset-2 bg-indigo-600 text-white'
                        : isAnswered
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                    {isFlag && (
                      <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-amber-500 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5 text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emerald-500" /> Answered ({Object.keys(userAnswers).length})
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-slate-300" /> Unanswered ({quiz.questions.length - Object.keys(userAnswers).length})
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-amber-500" /> Flagged ({Object.keys(flagged).filter(k => flagged[k]).length})
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Final Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Submit Assessment?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              You have answered <span className="font-bold text-indigo-600">{Object.keys(userAnswers).length}</span> out of <span className="font-bold">{quiz.questions.length}</span> questions.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowReviewModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl"
              >
                Return to Test
              </button>
              <button
                onClick={handleSubmitQuiz}
                className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 rounded-xl cursor-pointer"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
