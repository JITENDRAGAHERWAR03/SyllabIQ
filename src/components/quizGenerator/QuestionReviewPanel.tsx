import React, { useState } from 'react';
import { Question, Quiz } from '../../types';
import { generateQuizAI } from '../../services/api';
import {
  Sparkles,
  CheckCircle,
  XCircle,
  RotateCw,
  Edit2,
  Eye,
  Send,
  Save,
  Clock,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface QuestionReviewPanelProps {
  initialQuestions: Question[];
  subjectName: string;
  onPublishQuiz: (quiz: Quiz) => void;
  onBackToGenerator: () => void;
}

export const QuestionReviewPanel: React.FC<QuestionReviewPanelProps> = ({
  initialQuestions,
  subjectName,
  onPublishQuiz,
  onBackToGenerator
}) => {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [quizTitle, setQuizTitle] = useState(`${subjectName} AI OB-Assessment`);
  const [timeLimit, setTimeLimit] = useState(20);
  const [shuffle, setShuffle] = useState(true);
  const [negativeMarking, setNegativeMarking] = useState(true);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [regeneratingIndex, setRegeneratingIndex] = useState<number | null>(null);

  const handleApprove = (index: number) => {
    const next = [...questions];
    next[index] = { ...next[index], status: 'approved' };
    setQuestions(next);
  };

  const handleReject = (index: number) => {
    const next = [...questions];
    next[index] = { ...next[index], status: 'rejected' };
    setQuestions(next);
  };

  const handleRegenerateOne = async (index: number) => {
    setRegeneratingIndex(index);
    try {
      const q = questions[index];
      const newGen = await generateQuizAI({
        syllabusContext: q.questionText,
        subjectName,
        difficulty: q.difficulty,
        bloomLevel: q.bloomLevel,
        count: 1
      });

      if (newGen && newGen.length > 0) {
        const next = [...questions];
        next[index] = { ...newGen[0], id: q.id };
        setQuestions(next);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRegeneratingIndex(null);
    }
  };

  const handlePublish = () => {
    const approvedQuestions = questions.filter((q) => q.status !== 'rejected');
    const newQuiz: Quiz = {
      id: `quiz-${Date.now()}`,
      title: quizTitle,
      description: `Outcome-based assessment covering ${subjectName} with Gemini AI syllabus grounding.`,
      subjectId: 'syl-cs101',
      subjectName,
      questions: approvedQuestions,
      settings: {
        timeLimitMinutes: timeLimit,
        shuffleQuestions: shuffle,
        shuffleOptions: shuffle,
        negativeMarking,
        negativeMarksPerWrong: 0.5,
        allowResume: true,
        showInstantExplanation: true,
        passingScorePercent: 60
      },
      status: 'published',
      totalMarks: approvedQuestions.reduce((acc, q) => acc + q.marks, 0),
      createdAt: new Date().toISOString().split('T')[0],
      publishedAt: new Date().toISOString().split('T')[0],
      createdBy: 'Faculty Member',
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
    };

    onPublishQuiz(newQuiz);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 text-xs font-bold">
              Module 5: Question Review Panel
            </span>
            <span className="text-xs text-slate-500 font-medium">
              ({questions.filter(q => q.status === 'approved').length}/{questions.length} Approved)
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            Review AI Generated Questions
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onBackToGenerator}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-semibold"
          >
            ← Back to Generator
          </button>
          <button
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className="px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-semibold flex items-center gap-1.5"
          >
            <Eye className="h-4 w-4" />
            <span>{isPreviewMode ? 'Exit Preview' : 'Preview Quiz'}</span>
          </button>
          <button
            onClick={handlePublish}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>Publish Assessment</span>
          </button>
        </div>
      </div>

      {/* Quiz Title & Timer Settings */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
          Quiz Publishing Configuration
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Assessment Title
            </label>
            <input
              type="text"
              value={quizTitle}
              onChange={(e) => setQuizTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Timer Limit (Minutes)
            </label>
            <input
              type="number"
              min={5}
              max={180}
              value={timeLimit}
              onChange={(e) => setTimeLimit(Number(e.target.value))}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div className="flex items-center gap-4 pt-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={shuffle}
                onChange={(e) => setShuffle(e.target.checked)}
                className="rounded text-indigo-600"
              />
              <span>Shuffle Questions & Options</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={negativeMarking}
                onChange={(e) => setNegativeMarking(e.target.checked)}
                className="rounded text-indigo-600"
              />
              <span>Negative Marking (-0.5)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Question Review Cards */}
      <div className="space-y-4">
        {(questions || []).map((q, idx) => {
          const isRegen = regeneratingIndex === idx;
          const isApproved = q.status === 'approved';
          const isRejected = q.status === 'rejected';

          return (
            <div
              key={q.id || idx}
              className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border shadow-xs transition-all space-y-4 ${
                isRejected
                  ? 'border-rose-200 dark:border-rose-900/50 bg-rose-50/30 opacity-60'
                  : isApproved
                  ? 'border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/10'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-600 text-white">
                    {(q.coMapping || []).join(', ')}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-blue-800">
                    Bloom: {q.bloomLevel}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    ({q.marks} Marks)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRegenerateOne(idx)}
                    disabled={isRegen}
                    className="px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCw className={`h-3.5 w-3.5 ${isRegen ? 'animate-spin' : ''}`} />
                    <span>Regenerate</span>
                  </button>
                  <button
                    onClick={() => handleApprove(idx)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isApproved ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-emerald-600'
                    }`}
                    title="Approve Question"
                  >
                    <CheckCircle className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleReject(idx)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isRejected ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-rose-600'
                    }`}
                    title="Reject Question"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {q.questionText}
              </p>

              {/* Options */}
              {q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(q.options || []).map((opt) => (
                    <div
                      key={opt.id}
                      className={`p-3 rounded-xl text-xs flex items-center justify-between border ${
                        opt.isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{opt.text}</span>
                      {opt.isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    </div>
                  ))}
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

    </div>
  );
};
