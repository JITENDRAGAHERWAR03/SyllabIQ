import React, { useState } from 'react';
import { Quiz, QuizAttempt, Question } from '../../types';
import { explainConceptAI } from '../../services/api';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  Sparkles,
  Map,
  RotateCw,
  MessageSquare,
  Bot,
  Brain,
  ArrowRight,
  BookOpen,
  ChevronRight,
  HelpCircle
} from 'lucide-react';

interface QuizResultsViewProps {
  quiz: Quiz;
  attempt: QuizAttempt;
  onGenerateRoadmap: () => void;
  onRetakeQuiz: () => void;
}

export const QuizResultsView: React.FC<QuizResultsViewProps> = ({
  quiz,
  attempt,
  onGenerateRoadmap,
  onRetakeQuiz
}) => {
  const [activeTutorQuestion, setActiveTutorQuestion] = useState<Question | null>(null);
  const [tutorExplanation, setTutorExplanation] = useState<any>(null);
  const [loadingTutor, setLoadingTutor] = useState(false);

  const isPassed = attempt.percentage >= (quiz.settings.passingScorePercent || 60);

  const handleAskTutor = async (question: Question) => {
    setActiveTutorQuestion(question);
    setLoadingTutor(true);
    setTutorExplanation(null);

    try {
      const resp = await explainConceptAI({
        topicName: question.coMapping[0] || 'Algorithm Analysis',
        questionText: question.questionText,
        userAnswer: attempt.responses[question.id]?.userAnswer || 'No answer selected',
        correctAnswer: String(question.correctAnswer)
      });
      setTutorExplanation(resp);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingTutor(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Score Summary Banner */}
      <div className={`p-8 rounded-3xl border text-white shadow-xl space-y-6 ${
        isPassed
          ? 'bg-gradient-to-br from-emerald-900 via-slate-900 to-teal-950 border-emerald-500/30'
          : 'bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border-indigo-500/30'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider">
              {isPassed ? 'Assessment Passed' : 'Assessment Completed'}
            </span>
            <h2 className="text-3xl font-black">
              Score: {attempt.score} / {attempt.totalMarks} ({attempt.percentage}%)
            </h2>
            <p className="text-xs text-slate-300">
              {quiz.title} • {quiz.subjectName}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onRetakeQuiz}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <RotateCw className="h-4 w-4" /> Retake Test
            </button>
            <button
              onClick={onGenerateRoadmap}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Map className="h-4 w-4" /> Generate AI Roadmap
            </button>
          </div>
        </div>

        {/* AI Performance Feedback Box */}
        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            <span>AI Feedback & Concept Diagnostic</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            {isPassed
              ? 'Great job! You demonstrated strong mastery in foundational algorithmic complexities. Review your missed questions below to solidify advanced edge-cases.'
              : 'You have room to improve in Asymptotic Notation and Recurrence Relations. Click "Ask AI Tutor" on missed questions for step-by-step explanations and personalized practice.'}
          </p>
        </div>
      </div>

      {/* Detailed Question Review List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-indigo-600" />
          <span>Question-by-Question Diagnostic Review</span>
        </h3>

        {(quiz?.questions || []).map((q, idx) => {
          const resp = attempt?.responses?.[q.id];
          const isCorrect = resp?.isCorrect;

          return (
            <div
              key={q.id}
              className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border shadow-xs space-y-4 ${
                isCorrect
                  ? 'border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/10'
                  : 'border-rose-200 dark:border-rose-900/40 bg-rose-50/10'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className={`h-6 w-6 rounded-lg text-white font-bold text-xs flex items-center justify-center ${
                    isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                  }`}>
                    {idx + 1}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-600 text-white">
                    {(q.coMapping || []).join(', ')}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    ({resp?.marksObtained ?? 0} / {q.marks} Marks)
                  </span>
                </div>

                <button
                  onClick={() => handleAskTutor(q)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center gap-1.5 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-all cursor-pointer"
                >
                  <Bot className="h-4 w-4 text-indigo-500" />
                  <span>Ask AI Tutor</span>
                </button>
              </div>

              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {q.questionText}
              </p>

              {/* Options Breakdown */}
              {q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(q.options || []).map((opt) => {
                    const isUserAns = resp?.userAnswer === opt.id;
                    const isCorrectOpt = opt.isCorrect;

                    let bgClass = 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300';
                    if (isCorrectOpt) {
                      bgClass = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-bold';
                    } else if (isUserAns && !isCorrectOpt) {
                      bgClass = 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 font-semibold';
                    }

                    return (
                      <div key={opt.id} className={`p-3 rounded-xl text-xs border flex items-center justify-between ${bgClass}`}>
                        <span>{opt.text}</span>
                        {isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                        {isUserAns && !isCorrectOpt && <XCircle className="h-4 w-4 text-rose-600" />}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Explanation */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">Explanation: </span>
                {q.explanation}
              </div>

            </div>
          );
        })}
      </div>

      {/* Embedded AI Tutor Slide-Over Modal */}
      {activeTutorQuestion && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200 space-y-6">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-indigo-600 text-white">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      SyllabIQ AI Tutor
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Personalized 1-on-1 Concept Explanation
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTutorQuestion(null)}
                  className="px-3 py-1 text-xs font-semibold text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-lg"
                >
                  Close
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs font-bold text-slate-800 dark:text-slate-200">
                Question: "{activeTutorQuestion.questionText}"
              </div>

              {loadingTutor ? (
                <div className="py-12 text-center text-xs text-slate-500 space-y-2">
                  <Sparkles className="h-6 w-6 text-indigo-500 animate-spin mx-auto" />
                  <p>AI Tutor is preparing your personalized explanation...</p>
                </div>
              ) : tutorExplanation ? (
                <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  
                  <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2">
                    <h4 className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                      <Brain className="h-4 w-4 text-indigo-600" />
                      <span>Step-by-Step Concept Breakdown</span>
                    </h4>
                    <p>{tutorExplanation.explanation}</p>
                  </div>

                  {/* Visual Diagram */}
                  {tutorExplanation.visualDiagram && (
                    <div className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-[11px] overflow-x-auto space-y-1">
                      <p className="text-[10px] text-slate-400 uppercase font-sans">Visual Mental Model:</p>
                      <pre>{tutorExplanation.visualDiagram}</pre>
                    </div>
                  )}

                  {/* Worked Example */}
                  {tutorExplanation.workedExample && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                      <p className="font-bold text-slate-900 dark:text-slate-100">Worked Example:</p>
                      <p>{tutorExplanation.workedExample}</p>
                    </div>
                  )}

                  {/* Follow up problem */}
                  {tutorExplanation.followUpQuestion && (
                    <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
                      <p className="font-bold text-emerald-900 dark:text-emerald-200">
                        Practice Follow-Up Question:
                      </p>
                      <p className="font-semibold">{tutorExplanation.followUpQuestion}</p>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                        Answer Hint: {tutorExplanation.followUpAnswer}
                      </p>
                    </div>
                  )}

                </div>
              ) : null}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={onGenerateRoadmap}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Map className="h-4 w-4" /> Add Topic to AI Study Roadmap
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
