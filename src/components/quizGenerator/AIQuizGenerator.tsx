import React, { useState } from 'react';
import { Syllabus, Question, Quiz } from '../../types';
import { generateQuizAI } from '../../services/api';
import { QuestionReviewPanel } from './QuestionReviewPanel';
import { Sparkles, BookOpen, Layers, CheckSquare, Zap, Target } from 'lucide-react';

interface AIQuizGeneratorProps {
  syllabi: Syllabus[];
  onPublishQuiz: (quiz: Quiz) => void;
}

export const AIQuizGenerator: React.FC<AIQuizGeneratorProps> = ({ syllabi, onPublishQuiz }) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState(syllabi[0]?.id || 'syl-cs101');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [bloomLevel, setBloomLevel] = useState<string>('all');
  const [difficulty, setDifficulty] = useState<string>('medium');
  const [questionType, setQuestionType] = useState<string>('mcq');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [loading, setLoading] = useState(false);

  const [generatedQuestions, setGeneratedQuestions] = useState<Question[] | null>(null);

  const currentSyllabus = syllabi.find((s) => s.id === selectedSubjectId) || syllabi[0];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const selectedUnit = currentSyllabus?.units?.find(u => u.id === selectedUnitId);
      const selectedTopic = selectedUnit?.topics?.find(t => t.id === selectedTopicId);

      const contextText = `Subject: ${currentSyllabus?.subjectName || ''} (${currentSyllabus?.subjectCode || ''})
Unit: ${selectedUnit ? selectedUnit.title : 'All Units'}
Topic: ${selectedTopic ? selectedTopic.title : 'All Topics'}
Course Outcomes: ${(currentSyllabus?.courseOutcomes || []).map(c => `${c.code}: ${c.description}`).join('; ')}
Raw Syllabus Context: ${currentSyllabus?.rawText || 'Outcome-based algorithms, time complexity, trees, graphs, sorting.'}`;

      const questions = await generateQuizAI({
        syllabusContext: contextText,
        subjectName: currentSyllabus.subjectName,
        unitTitle: selectedUnit?.title,
        topicTitle: selectedTopic?.title,
        bloomLevel: bloomLevel === 'all' ? undefined : bloomLevel,
        difficulty,
        questionType,
        count: questionCount
      });

      setGeneratedQuestions(questions);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (generatedQuestions) {
    return (
      <QuestionReviewPanel
        initialQuestions={generatedQuestions}
        subjectName={currentSyllabus.subjectName}
        onPublishQuiz={onPublishQuiz}
        onBackToGenerator={() => setGeneratedQuestions(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Module 4: Contextual AI Quiz Generator Studio
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Generates rigorous outcome-based assessment questions strictly grounded in your syllabus context using Gemini 3.6 AI.
            </p>
          </div>
        </div>
      </div>

      {/* Generator Form */}
      <form onSubmit={handleGenerate} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
          Assessment Generation Parameters
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Subject Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Course / Subject
            </label>
            <select
              value={selectedSubjectId}
              onChange={(e) => {
                setSelectedSubjectId(e.target.value);
                setSelectedUnitId('all');
                setSelectedTopicId('all');
              }}
              className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              {syllabi.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.subjectCode} - {s.subjectName}
                </option>
              ))}
            </select>
          </div>

          {/* Unit Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Unit
            </label>
            <select
              value={selectedUnitId}
              onChange={(e) => {
                setSelectedUnitId(e.target.value);
                setSelectedTopicId('all');
              }}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              <option value="all">Entire Syllabus (All Units)</option>
              {currentSyllabus?.units.map((u) => (
                <option key={u.id} value={u.id}>
                  Unit {u.unitNumber}: {u.title}
                </option>
              ))}
            </select>
          </div>

          {/* Topic Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Specific Topic
            </label>
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              <option value="all">All Topics in Unit</option>
              {currentSyllabus?.units
                .filter((u) => selectedUnitId === 'all' || u.id === selectedUnitId)
                .flatMap((u) => u.topics)
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
            </select>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Bloom Level */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Bloom's Taxonomy Level
            </label>
            <select
              value={bloomLevel}
              onChange={(e) => setBloomLevel(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              <option value="all">Any Cognitive Level</option>
              <option value="Remember">Remember (Knowledge)</option>
              <option value="Understand">Understand (Comprehension)</option>
              <option value="Apply">Apply (Application)</option>
              <option value="Analyze">Analyze (Analysis)</option>
              <option value="Evaluate">Evaluate (Evaluation)</option>
              <option value="Create">Create (Synthesis)</option>
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Difficulty Tier
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              <option value="easy">Easy (Foundational)</option>
              <option value="medium">Medium (Standard OB-Assessment)</option>
              <option value="hard">Hard (Advanced Problem Solving)</option>
            </select>
          </div>

          {/* Question Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Question Format
            </label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              <option value="mcq">Multiple Choice (MCQ)</option>
              <option value="true_false">True / False</option>
              <option value="fill_blank">Fill in the Blank</option>
              <option value="coding">Coding Challenge</option>
              <option value="case_study">Real-World Case Study</option>
            </select>
          </div>

          {/* Question Count Options: 5, 10, 15, 20, 25, 30, 40, 50, 100 */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Question Count Option
            </label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-indigo-300 dark:border-indigo-700 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200"
            >
              {[5, 10, 15, 20, 25, 30, 40, 50, 100].map((num) => (
                <option key={num} value={num}>
                  {num} Questions
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Action Button */}
        <div className="pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>Strict syllabus grounding mode enabled</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-extrabold text-xs shadow-lg shadow-indigo-500/30 flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span>Synthesizing Contextual Questions...</span>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate {questionCount} AI Questions</span>
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};
