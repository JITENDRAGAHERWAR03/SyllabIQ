import React, { useState } from 'react';
import { extractYouTubeQuizAI, processOCRQuizAI } from '../../services/api';
import { Youtube, FileText, Sparkles, BookOpen, Upload, FileUp } from 'lucide-react';

export const AIToolsStudio: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'youtube' | 'ocr'>('youtube');
  const [youtubeUrl, setYoutubeUrl] = useState('https://www.youtube.com/watch?v=8hly31xKli0');
  const [ocrText, setOcrText] = useState('Chapter 4: Binary Search Trees and AVL Self-Balancing Algorithms. An AVL tree maintains height balance where height difference between subtrees is at most 1.');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      if (activeMode === 'youtube') {
        const data = await extractYouTubeQuizAI({ youtubeUrl });
        setResult(data);
      } else {
        const data = await processOCRQuizAI({ documentText: ocrText, documentName: 'Scanned_Notes.pdf' });
        setResult({
          summary: data.summary,
          keyConcepts: ['Data Structures', 'AVL Balance', 'Shortest Path', 'Algorithmic Complexity'],
          questions: data.quizQuestions
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Youtube className="h-6 w-6 text-red-600" />
            <span>Module 14 & 15: AI Multimodal OCR & YouTube Quiz Tools</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Convert lecture YouTube video links or scanned textbook notes into instant summaries, flashcards, and outcome-based quizzes.
          </p>
        </div>

        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setActiveMode('youtube')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeMode === 'youtube' ? 'bg-white dark:bg-slate-900 text-red-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            <Youtube className="h-3.5 w-3.5 inline mr-1" />
            YouTube Link
          </button>
          <button
            onClick={() => setActiveMode('ocr')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeMode === 'ocr' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            <FileText className="h-3.5 w-3.5 inline mr-1" />
            OCR Document Scan
          </button>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleGenerate} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
          {activeMode === 'youtube' ? 'Enter YouTube Lecture URL' : 'OCR Scan & Multimodal Textbook Notes'}
        </h3>

        {activeMode === 'youtube' ? (
          <div className="flex gap-2">
            <input
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="e.g. https://www.youtube.com/watch?v=..."
              className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-slate-900 dark:text-slate-100"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Sparkles className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>Extract Quiz & Flashcards</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <textarea
              rows={3}
              value={ocrText}
              onChange={(e) => setOcrText(e.target.value)}
              placeholder="Paste scanned text, handwritten notes, or lecture transcript..."
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <FileUp className="h-3.5 w-3.5 text-indigo-500" />
                <span>Simulated Multimodal Vision OCR Active</span>
              </span>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? <Sparkles className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span>Extract OCR Quiz</span>
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Results View */}
      {result && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          
          {/* Summary */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-indigo-600" />
              <span>Lecture Video Key Summary</span>
            </h4>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {result.summary}
            </div>
          </div>

          {/* Key Concepts */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Key Concepts & Terminology
            </h4>
            <div className="flex flex-wrap gap-2">
              {(result?.keyConcepts || []).map((kc: string, idx: number) => (
                <span key={idx} className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs border border-indigo-200">
                  {kc}
                </span>
              ))}
            </div>
          </div>

          {/* Generated Questions */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Generated Video Assessment Questions ({(result?.questions || []).length})
            </h4>

            {(result?.questions || []).map((q: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {idx + 1}. {q.questionText}
                </p>
                <p className="text-[11px] text-emerald-600 font-semibold">
                  Correct Answer: {q.correctAnswer}
                </p>
                <p className="text-[11px] text-slate-500 italic">
                  Explanation: {q.explanation}
                </p>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};
