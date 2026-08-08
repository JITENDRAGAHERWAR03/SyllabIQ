import React, { useState } from 'react';
import { Syllabus, SyllabusUnit, SyllabusTopic, CourseOutcome, BloomLevel } from '../../types';
import { extractSyllabusAI } from '../../services/api';
import {
  BookOpen,
  Upload,
  Sparkles,
  Edit2,
  Trash2,
  Plus,
  Save,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Layers,
  FileText,
  AlertCircle
} from 'lucide-react';

interface SyllabusManagerProps {
  syllabi: Syllabus[];
  onSaveSyllabus: (syllabus: Syllabus) => void;
  onSelectSyllabus: (syllabusId: string) => void;
  selectedSyllabusId: string;
}

export const SyllabusManager: React.FC<SyllabusManagerProps> = ({
  syllabi,
  onSaveSyllabus,
  onSelectSyllabus,
  selectedSyllabusId
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'view' | 'edit'>('view');
  const [rawText, setRawText] = useState('');
  const [subjectName, setSubjectName] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [loading, setLoading] = useState(false);
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>({ u1: true });

  const currentSyllabus = syllabi.find((s) => s.id === selectedSyllabusId) || syllabi[0];
  const [editingSyllabus, setEditingSyllabus] = useState<Syllabus | null>(null);

  const handleExtractAI = async () => {
    if (!rawText.trim()) return;
    setLoading(true);
    try {
      const extracted = await extractSyllabusAI({
        syllabusText: rawText,
        subjectName,
        subjectCode,
        department
      });

      const newSyllabus: Syllabus = {
        id: `syl-${Date.now()}`,
        subjectCode: extracted.subjectCode || subjectCode || 'CS302',
        subjectName: extracted.subjectName || subjectName || 'Extracted Course Syllabus',
        department: extracted.department || department,
        semester: extracted.semester || 'Semester IV',
        academicYear: extracted.academicYear || '2026-2027',
        units: extracted.units as any || [
          {
            id: 'u1',
            unitNumber: 1,
            title: 'Unit 1: Fundamentals & Analysis',
            topics: [
              {
                id: 't1',
                title: 'Asymptotic Notation & Time Complexity',
                coIds: ['CO1'],
                bloomLevel: 'Analyze',
                keywords: ['Big-O', 'Master Theorem'],
                subtopics: [{ id: 'st1', title: 'Recurrence Relations', bloomLevel: 'Apply', keywords: ['Divide & Conquer'] }]
              }
            ]
          }
        ],
        courseOutcomes: extracted.courseOutcomes as any || [
          { id: 'CO1', code: 'CO1', description: 'Analyze algorithmic complexity', subjectId: 'new', targetAttainment: 80 },
          { id: 'CO2', code: 'CO2', description: 'Design dynamic linear structures', subjectId: 'new', targetAttainment: 75 }
        ],
        rawText,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };

      onSaveSyllabus(newSyllabus);
      onSelectSyllabus(newSyllabus.id);
      setActiveTab('view');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleUnitExpand = (unitId: string) => {
    setExpandedUnits((prev) => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  return (
    <div className="space-y-6">
      
      {/* Module Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Module 1: AI Syllabus & Outcome Management
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Upload raw course documents to auto-extract Units, Topics, Subtopics, and map Course Outcomes (CO1-CO6) with Bloom Taxonomy levels.
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('view')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'view' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Structured View
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'upload' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 inline mr-1 text-cyan-500" />
            AI Upload
          </button>
        </div>
      </div>

      {/* Upload & Extract View */}
      {activeTab === 'upload' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Extract Syllabus Data with Gemini AI
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Paste your course outline, syllabus PDF/DOCX text, or curriculum specifications below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Subject Code
              </label>
              <input
                type="text"
                value={subjectCode}
                onChange={(e) => setSubjectCode(e.target.value)}
                placeholder="e.g. CS302"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Subject Name
              </label>
              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="e.g. Data Structures & Algorithms"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Computer Science & Engineering"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Document File Dropzone / Upload Area */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Upload Syllabus Document File (PDF, TXT, DOCX, JSON)
            </label>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const files = e.dataTransfer.files;
                if (files && files.length > 0) {
                  const file = files[0];
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    const content = event.target?.result as string;
                    if (content) {
                      setRawText(content);
                      if (file.name.includes('.')) {
                        const codeGuess = file.name.split('.')[0].toUpperCase();
                        if (!subjectCode) setSubjectCode(codeGuess);
                      }
                    }
                  };
                  reader.readAsText(file);
                }
              }}
              className="p-6 rounded-2xl border-2 border-dashed border-indigo-300 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors text-center cursor-pointer relative group"
            >
              <input
                type="file"
                accept=".txt,.pdf,.doc,.docx,.json,.csv"
                onChange={(e) => {
                  const files = e.target.files;
                  if (files && files.length > 0) {
                    const file = files[0];
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const content = event.target?.result as string;
                      if (content) {
                        setRawText(content);
                        const parts = file.name.split('.');
                        if (parts.length > 1 && !subjectCode) {
                          setSubjectCode(parts[0].toUpperCase());
                        }
                      }
                    };
                    reader.readAsText(file);
                  }
                }}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 group-hover:scale-110 transition-transform">
                  <Upload className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Drag & Drop your Syllabus Document here or <span className="text-indigo-600 dark:text-indigo-400 underline">Browse File</span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Supports .pdf, .txt, .docx, .json, .csv files (Auto-reads & extracts Units + COs)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Raw Syllabus Document Content / Text
            </label>
            <textarea
              rows={8}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste raw syllabus content (e.g., Unit 1: Asymptotic notation, Big-O, Master Theorem... Unit 2: Binary Search Trees, AVL balance rotations... Course Outcomes: CO1: Analyze time complexity...)"
              className="w-full p-3 text-xs font-mono rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => {
                setRawText(`Unit 1: Asymptotic Analysis & Linear Structures\nTopics: Big-O, Big-Theta, Big-Omega, Time vs Space Tradeoffs, Master Theorem, Stacks, Infix to Postfix evaluation.\nCO1: Analyze asymptotic time complexity.\nCO2: Design stacks & queues.\n\nUnit 2: Binary Trees & AVL Balancing\nTopics: Binary Search Trees, AVL rotations, balance factor.\nCO3: Implement balanced trees.`);
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl"
            >
              Fill Sample Text
            </button>
            <button
              onClick={handleExtractAI}
              disabled={loading || !rawText.trim()}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>Extracting with Gemini AI...</span>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Extract Syllabus & COs</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Structured View */}
      {activeTab === 'view' && currentSyllabus && (
        <div className="space-y-6">
          
          {/* Syllabus Info Header */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-bold">
                  {currentSyllabus.subjectCode}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {currentSyllabus.subjectName}
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {currentSyllabus.department} • {currentSyllabus.semester} • {currentSyllabus.academicYear}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">Select Subject:</span>
              <select
                value={currentSyllabus.id}
                onChange={(e) => onSelectSyllabus(e.target.value)}
                className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold"
              >
                {syllabi.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.subjectCode} - {s.subjectName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Course Outcomes (CO1-CO6) Bar */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Mapped Course Outcomes (CO1 - CO6)</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {(currentSyllabus?.courseOutcomes || []).map((co) => (
                <div
                  key={co.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-indigo-600 text-white">
                      {co.code}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
                      Target: {co.targetAttainment}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
                    {co.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Units, Topics, Subtopics Tree */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-500" />
                <span>Units & Topic Breakdown</span>
              </span>
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                {(currentSyllabus?.units || []).length} Units Extracted
              </span>
            </h4>

            <div className="space-y-4">
              {(currentSyllabus?.units || []).map((unit) => {
                const isExpanded = expandedUnits[unit.id] ?? true;
                return (
                  <div
                    key={unit.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleUnitExpand(unit.id)}
                      className="w-full p-4 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between gap-4 text-left transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-7 w-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          U{unit.unitNumber}
                        </span>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {unit.title}
                        </span>
                      </div>
                      {isExpanded ? <ChevronDown className="h-4 w-4 text-slate-400" /> : <ChevronRight className="h-4 w-4 text-slate-400" />}
                    </button>

                    {isExpanded && (
                      <div className="p-4 space-y-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
                        {(unit.topics || []).map((topic) => (
                          <div
                            key={topic.id}
                            className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-3"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                {topic.title}
                              </h5>
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                  Bloom: {topic.bloomLevel}
                                </span>
                                {(topic.coIds || []).map((c) => (
                                  <span key={c} className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-600 text-white">
                                    {c}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Keywords */}
                            {topic.keywords && topic.keywords.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {(topic.keywords || []).map((kw, i) => (
                                  <span key={i} className="px-2 py-0.5 text-[10px] font-medium bg-slate-200/70 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 rounded-md">
                                    #{kw}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Subtopics */}
                            {topic.subtopics && topic.subtopics.length > 0 && (
                              <div className="pl-4 border-l-2 border-indigo-200 dark:border-indigo-800 space-y-1.5 pt-1">
                                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Sub-topics:</p>
                                {(topic.subtopics || []).map((st) => (
                                  <div key={st.id} className="text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
                                    <span>• {st.title}</span>
                                    <span className="text-[10px] text-slate-400">({st.bloomLevel})</span>
                                  </div>
                                ))}
                              </div>
                            )}

                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
