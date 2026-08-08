import React, { useState } from 'react';
import { Question, QuestionType, Difficulty, BloomLevel, QuestionStatus } from '../../types';
import {
  HelpCircle,
  Plus,
  Download,
  Upload,
  Copy,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  History,
  Code,
  FileSpreadsheet,
  Search,
  Filter,
  Eye,
  CheckCircle2
} from 'lucide-react';

interface QuestionBankManagerProps {
  questions: Question[];
  onSaveQuestion: (question: Question) => void;
  onDeleteQuestion: (id: string) => void;
}

export const QuestionBankManager: React.FC<QuestionBankManagerProps> = ({
  questions,
  onSaveQuestion,
  onDeleteQuestion
}) => {
  const [search, setSearch] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewHistoryQuestion, setViewHistoryQuestion] = useState<Question | null>(null);

  // Form state
  const [qText, setQText] = useState('');
  const [qType, setQType] = useState<QuestionType>('mcq');
  const [qDiff, setQDiff] = useState<Difficulty>('medium');
  const [qBloom, setQBloom] = useState<BloomLevel>('Apply');
  const [qCo, setQCo] = useState('CO1');
  const [qMarks, setQMarks] = useState(2);
  const [qExplanation, setQExplanation] = useState('');
  const [qOptions, setQOptions] = useState([
    { id: 'opt1', text: '', isCorrect: true },
    { id: 'opt2', text: '', isCorrect: false },
    { id: 'opt3', text: '', isCorrect: false },
    { id: 'opt4', text: '', isCorrect: false }
  ]);

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.questionText.toLowerCase().includes(search.toLowerCase()) || q.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesDiff = filterDifficulty === 'all' || q.difficulty === filterDifficulty;
    const matchesType = filterType === 'all' || q.type === filterType;
    const matchesStatus = filterStatus === 'all' || q.status === filterStatus;
    return matchesSearch && matchesDiff && matchesType && matchesStatus;
  });

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim()) return;

    const newQ: Question = {
      id: `q-${Date.now()}`,
      subjectId: 'syl-cs101',
      questionText: qText,
      type: qType,
      difficulty: qDiff,
      coMapping: [qCo],
      bloomLevel: qBloom,
      marks: qMarks,
      options: qType === 'mcq' ? qOptions : undefined,
      correctAnswer: qType === 'mcq' ? (qOptions.find(o => o.isCorrect)?.id || 'opt1') : 'Correct answer text',
      explanation: qExplanation || 'Clear explanation provided for OBE outcome mastery.',
      hints: ['Review related syllabus topic notes.'],
      tags: [qCo, qType],
      timeEstimateSeconds: 60,
      status: 'approved',
      version: 1,
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: 'Faculty User'
    };

    onSaveQuestion(newQ);
    setIsModalOpen(false);
    setQText('');
    setQExplanation('');
  };

  const handleDuplicate = (q: Question) => {
    const dup: Question = {
      ...q,
      id: `q-dup-${Date.now()}`,
      questionText: `[COPY] ${q.questionText}`,
      version: 1,
      createdAt: new Date().toISOString().split('T')[0]
    };
    onSaveQuestion(dup);
  };

  const handleStatusChange = (q: Question, status: QuestionStatus) => {
    const updated: Question = {
      ...q,
      status,
      version: q.version + 1,
      versionHistory: [
        ...(q.versionHistory || []),
        {
          version: q.version,
          updatedAt: new Date().toLocaleString(),
          updatedBy: 'Faculty User',
          changesSummary: `Status changed to ${status}`,
          questionText: q.questionText
        }
      ]
    };
    onSaveQuestion(updated);
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(questions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `SyllabIQ_QuestionBank_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      
      {/* Module Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <HelpCircle className="h-6 w-6 text-indigo-600" />
            <span>Module 3: OBE Question Bank & Version Control</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage MCQs, Coding problems, Case Studies with CO Mappings, Bloom Levels, version history, and approval workflows.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportJSON}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Export JSON</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create Question</span>
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex-1 min-w-[240px] relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions by text or tags..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium"
          >
            <option value="all">All Types</option>
            <option value="mcq">MCQ</option>
            <option value="true_false">True / False</option>
            <option value="coding">Coding</option>
            <option value="case_study">Case Study</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium"
          >
            <option value="all">All Statuses</option>
            <option value="approved">Approved</option>
            <option value="pending_review">Pending Review</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Question List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center text-slate-400 dark:text-slate-500 text-xs bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            No questions found matching your filter criteria.
          </div>
        ) : (
          filteredQuestions.map((q) => (
            <div
              key={q.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-600 text-white">
                      {q.coMapping.join(', ') || 'CO1'}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                      Bloom: {q.bloomLevel}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${
                      q.difficulty === 'easy' ? 'bg-emerald-100 text-emerald-700' :
                      q.difficulty === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {q.difficulty}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      v{q.version}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 pt-1">
                    {q.questionText}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {q.status === 'pending_review' && (
                    <>
                      <button
                        onClick={() => handleStatusChange(q, 'approved')}
                        className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                        title="Approve"
                      >
                        <CheckCircle className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleStatusChange(q, 'rejected')}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                        title="Reject"
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDuplicate(q)}
                    className="p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                    title="Duplicate"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewHistoryQuestion(q)}
                    className="p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                    title="Version History"
                  >
                    <History className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDeleteQuestion(q.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Options or Answer */}
              {q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {(q.options || []).map((opt) => (
                    <div
                      key={opt.id}
                      className={`p-2.5 rounded-xl text-xs flex items-center justify-between ${
                        opt.isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{opt.text}</span>
                      {opt.isCorrect && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                    </div>
                  ))}
                </div>
              )}

              {/* Coding snippet if present */}
              {q.codeSnippet && (
                <div className="p-3 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto">
                  <pre>{q.codeSnippet}</pre>
                </div>
              )}

              <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                Explanation: {q.explanation}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Modal: Create Question */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Create New OB-Assessment Question
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">Type</label>
                <select value={qType} onChange={(e) => setQType(e.target.value as any)} className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="mcq">MCQ</option>
                  <option value="true_false">True / False</option>
                  <option value="coding">Coding</option>
                  <option value="case_study">Case Study</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">Difficulty</label>
                <select value={qDiff} onChange={(e) => setQDiff(e.target.value as any)} className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">Bloom Level</label>
                <select value={qBloom} onChange={(e) => setQBloom(e.target.value as any)} className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="Remember">Remember</option>
                  <option value="Understand">Understand</option>
                  <option value="Apply">Apply</option>
                  <option value="Analyze">Analyze</option>
                  <option value="Evaluate">Evaluate</option>
                  <option value="Create">Create</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">CO Mapping</label>
                <select value={qCo} onChange={(e) => setQCo(e.target.value)} className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono">
                  <option value="CO1">CO1</option>
                  <option value="CO2">CO2</option>
                  <option value="CO3">CO3</option>
                  <option value="CO4">CO4</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">Question Prompt</label>
              <textarea
                rows={3}
                value={qText}
                onChange={(e) => setQText(e.target.value)}
                placeholder="Enter question text..."
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            {qType === 'mcq' && (
              <div className="space-y-2">
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">Options (Select correct one)</label>
                {qOptions.map((opt, i) => (
                  <div key={opt.id} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correct-opt"
                      checked={opt.isCorrect}
                      onChange={() => setQOptions(qOptions.map((o, idx) => ({ ...o, isCorrect: idx === i })))}
                    />
                    <input
                      type="text"
                      value={opt.text}
                      onChange={(e) => {
                        const val = e.target.value;
                        setQOptions(qOptions.map((o, idx) => idx === i ? { ...o, text: val } : o));
                      }}
                      placeholder={`Option ${i + 1}`}
                      className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                ))}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">Detailed Explanation</label>
              <textarea
                rows={2}
                value={qExplanation}
                onChange={(e) => setQExplanation(e.target.value)}
                placeholder="Explanation for students after submission..."
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateQuestion}
                className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl"
              >
                Save to Question Bank
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Version History */}
      {viewHistoryQuestion && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <History className="h-5 w-5 text-indigo-600" />
              <span>Version Audit History (Question v{viewHistoryQuestion.version})</span>
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto">
              <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200 text-xs space-y-1">
                <div className="flex justify-between font-bold text-indigo-900 dark:text-indigo-200">
                  <span>Version {viewHistoryQuestion.version} (Current)</span>
                  <span>{viewHistoryQuestion.createdAt}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">{viewHistoryQuestion.questionText}</p>
                <p className="text-[10px] text-slate-500">Author: {viewHistoryQuestion.createdBy}</p>
              </div>

              {(viewHistoryQuestion.versionHistory || []).map((vh, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs space-y-1 border border-slate-200 dark:border-slate-700">
                  <div className="flex justify-between font-bold">
                    <span>Version {vh.version}</span>
                    <span>{vh.updatedAt}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{vh.questionText}</p>
                  <p className="text-[10px] text-slate-400">Change: {vh.changesSummary} by {vh.updatedBy}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setViewHistoryQuestion(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl"
              >
                Close Audit Log
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
