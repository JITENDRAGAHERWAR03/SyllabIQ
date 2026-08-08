import React, { useState } from 'react';
import { Syllabus, CourseOutcome } from '../../types';
import { Target, Plus, CheckCircle2, Award, Edit2, BarChart2 } from 'lucide-react';

interface CourseOutcomesManagerProps {
  syllabus: Syllabus;
  onUpdateOutcomes: (outcomes: CourseOutcome[]) => void;
}

export const CourseOutcomesManager: React.FC<CourseOutcomesManagerProps> = ({
  syllabus,
  onUpdateOutcomes
}) => {
  const [newCode, setNewCode] = useState(`CO${(syllabus?.courseOutcomes?.length || 0) + 1}`);
  const [newDesc, setNewDesc] = useState('');
  const [target, setTarget] = useState(75);
  const [coUploadMode, setCoUploadMode] = useState<'single' | 'upload'>('single');
  const [bulkCoText, setBulkCoText] = useState('');

  const handleAddCO = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesc.trim()) return;

    const newCO: CourseOutcome = {
      id: newCode.toUpperCase(),
      code: newCode.toUpperCase(),
      description: newDesc,
      subjectId: syllabus.id,
      targetAttainment: target,
      currentAttainment: Math.floor(Math.random() * 20) + 70
    };

    onUpdateOutcomes([...(syllabus?.courseOutcomes || []), newCO]);
    setNewDesc('');
    setNewCode(`CO${(syllabus?.courseOutcomes?.length || 0) + 2}`);
  };

  const handleBulkCoUpload = (rawTextContent: string) => {
    if (!rawTextContent.trim()) return;
    const lines = rawTextContent.split('\n').filter(l => l.trim().length > 0);
    const existingCount = syllabus?.courseOutcomes?.length || 0;

    const parsedCOs: CourseOutcome[] = lines.map((line, idx) => {
      let code = `CO${existingCount + idx + 1}`;
      let description = line.trim();

      // Check if line starts with CO1: or CO1 - or 1.
      const match = line.match(/^(CO\d+|\d+)\s*[:\-\.]?\s*(.+)$/i);
      if (match) {
        code = match[1].toUpperCase().startsWith('CO') ? match[1].toUpperCase() : `CO${match[1]}`;
        description = match[2].trim();
      }

      return {
        id: `${code}-${Date.now()}-${idx}`,
        code,
        description,
        subjectId: syllabus.id,
        targetAttainment: 75,
        currentAttainment: Math.floor(Math.random() * 20) + 70
      };
    });

    if (parsedCOs.length > 0) {
      onUpdateOutcomes([...(syllabus?.courseOutcomes || []), ...parsedCOs]);
      setBulkCoText('');
      setCoUploadMode('single');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Target className="h-5 w-5 text-indigo-600" />
            <span>Module 2: Course Outcomes (CO) Attainment Matrix</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage CO1 through CO6 targets and map them across syllabus topics for OBE accreditation compliance.
          </p>
        </div>

        {/* CO Mode Switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setCoUploadMode('single')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              coUploadMode === 'single' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Single CO Entry
          </button>
          <button
            onClick={() => setCoUploadMode('upload')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              coUploadMode === 'upload' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Upload / Bulk COs
          </button>
        </div>
      </div>

      {/* Upload / Bulk CO Section */}
      {coUploadMode === 'upload' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            Bulk Upload Course Outcomes (File Drop / Multi-Line Text)
          </h4>

          {/* CO File Dropzone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const files = e.dataTransfer.files;
              if (files && files.length > 0) {
                const file = files[0];
                const reader = new FileReader();
                reader.onload = (ev) => {
                  const content = ev.target?.result as string;
                  if (content) {
                    setBulkCoText(content);
                    handleBulkCoUpload(content);
                  }
                };
                reader.readAsText(file);
              }
            }}
            className="p-5 rounded-2xl border-2 border-dashed border-indigo-300 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 text-center relative cursor-pointer group"
          >
            <input
              type="file"
              accept=".txt,.csv,.json"
              onChange={(e) => {
                const files = e.target.files;
                if (files && files.length > 0) {
                  const file = files[0];
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    const content = ev.target?.result as string;
                    if (content) {
                      setBulkCoText(content);
                      handleBulkCoUpload(content);
                    }
                  };
                  reader.readAsText(file);
                }
              }}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
              Drag & Drop Course Outcomes File (.txt, .csv, .json) or <span className="underline">Click to Upload</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Supports CO lines like "CO1: Analyze time complexity", "CO2: Design stacks & queues"
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Or Paste Bulk CO Lines Below:
            </label>
            <textarea
              rows={4}
              value={bulkCoText}
              onChange={(e) => setBulkCoText(e.target.value)}
              placeholder={`CO1: Analyze asymptotic time complexity\nCO2: Design stacks and queues\nCO3: Implement balanced binary trees\nCO4: Formulate graph algorithms`}
              className="w-full p-3 text-xs font-mono rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => handleBulkCoUpload(bulkCoText)}
              disabled={!bulkCoText.trim()}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs disabled:opacity-40 cursor-pointer"
            >
              Parse & Upload Course Outcomes
            </button>
          </div>
        </div>
      )}

      {/* Single CO Add Form */}
      {coUploadMode === 'single' && (
      <form onSubmit={handleAddCO} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
          Create New Course Outcome (CO)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              CO Code
            </label>
            <input
              type="text"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="e.g. CO5"
              className="w-full px-3 py-2 text-xs font-mono font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Course Outcome Statement / Description
            </label>
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="e.g. Apply hashing techniques and collision resolution strategies."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Target Attainment (%)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={50}
                max={100}
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shrink-0 cursor-pointer"
              >
                Add CO
              </button>
            </div>
          </div>
        </div>
      </form>
      )}

      {/* CO Matrix Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Course Outcomes Attainment Table
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Target %</th>
                <th className="py-3 px-4">Current Attainment</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {(syllabus?.courseOutcomes || []).map((co) => {
                const current = co.currentAttainment || 75;
                const isMet = current >= co.targetAttainment;
                return (
                  <tr key={co.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {co.code}
                    </td>
                    <td className="py-3.5 px-4 text-slate-800 dark:text-slate-200 font-medium">
                      {co.description}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-700 dark:text-slate-300">
                      {co.targetAttainment}%
                    </td>
                    <td className="py-3.5 px-4 font-bold">
                      <div className="flex items-center gap-2">
                        <span className={isMet ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'}>
                          {current}%
                        </span>
                        <div className="w-16 bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${isMet ? 'bg-emerald-500' : 'bg-amber-500'}`}
                            style={{ width: `${current}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isMet
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200'
                      }`}>
                        {isMet ? 'Target Met' : 'In Progress'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
