import React, { useState } from 'react';
import { StudyRoadmap, Syllabus } from '../../types';
import { generateRoadmapAI } from '../../services/api';
import {
  Map,
  Sparkles,
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  Target,
  ChevronRight,
  Flame,
  Award
} from 'lucide-react';

interface AIRoadmapManagerProps {
  roadmaps: StudyRoadmap[];
  syllabi: Syllabus[];
  onSaveRoadmap: (roadmap: StudyRoadmap) => void;
}

export const AIRoadmapManager: React.FC<AIRoadmapManagerProps> = ({
  roadmaps,
  syllabi,
  onSaveRoadmap
}) => {
  const [selectedDuration, setSelectedDuration] = useState<7 | 14 | 30>(7);
  const [loading, setLoading] = useState(false);
  const [activeRoadmap, setActiveRoadmap] = useState<StudyRoadmap>(roadmaps[0]);

  const handleGenerateRoadmap = async () => {
    setLoading(true);
    try {
      const generated = await generateRoadmapAI({
        weakTopics: ['Asymptotic Analysis & Big-O', 'Recurrence Relations', 'Tree Rotations'],
        durationDays: selectedDuration,
        subjectName: syllabi[0]?.subjectName || 'Data Structures & Algorithms'
      });

      const newRoadmap: StudyRoadmap = {
        id: `rm-${Date.now()}`,
        userId: 'user-student',
        subjectName: syllabi[0]?.subjectName || 'Data Structures & Algorithms',
        durationDays: selectedDuration,
        dailyTasks: (generated.days || []).map((d) => ({
          dayNumber: d.dayNumber,
          topic: d.title,
          coCode: 'CO1',
          estimatedHours: 1.5,
          tasks: d.practiceTasks || ['Read lecture notes', 'Complete 3 practice questions'],
          completed: d.isCompleted
        })),
        progressPercent: 0,
        createdAt: new Date().toISOString().split('T')[0]
      };

      onSaveRoadmap(newRoadmap);
      setActiveRoadmap(newRoadmap);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskComplete = (dayIdx: number, taskIdx: number) => {
    if (!activeRoadmap) return;
    const updatedTasks = [...activeRoadmap.dailyTasks];
    const day = { ...updatedTasks[dayIdx] };
    const tasks = [...day.tasks];
    // Simple completion toggle for UI
    tasks[taskIdx] = tasks[taskIdx].startsWith('✓ ') ? tasks[taskIdx].replace('✓ ', '') : `✓ ${tasks[taskIdx]}`;
    day.tasks = tasks;
    updatedTasks[dayIdx] = day;

    const completedDays = updatedTasks.filter(d => d.tasks.every(t => t.startsWith('✓ '))).length;
    const progressPercent = Math.round((completedDays / updatedTasks.length) * 100);

    const updatedRM = { ...activeRoadmap, dailyTasks: updatedTasks, progressPercent };
    setActiveRoadmap(updatedRM);
    onSaveRoadmap(updatedRM);
  };

  return (
    <div className="space-y-6">
      
      {/* Module Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Map className="h-6 w-6 text-amber-500" />
            <span>Module 8: Personalized AI Learning Roadmap</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Adaptive 7-day, 14-day, or 30-day study plan dynamically tailored to your weak topics, missed quiz questions, and Course Outcome targets.
          </p>
        </div>

        {/* Duration selector */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
          {[7, 14, 30].map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDuration(d as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedDuration === d
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {d} Days
            </button>
          ))}
          <button
            onClick={handleGenerateRoadmap}
            disabled={loading}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer disabled:opacity-50"
          >
            {loading ? <Sparkles className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            <span>Generate Plan</span>
          </button>
        </div>
      </div>

      {/* Progress & Overview Card */}
      {activeRoadmap && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-800/40 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase">
                Active Study Plan ({activeRoadmap.durationDays} Days)
              </span>
              <h3 className="text-2xl font-black text-white mt-1">
                {activeRoadmap.subjectName} Roadmap
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-2xl font-black text-emerald-400">{activeRoadmap.progressPercent}%</p>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Plan Completed</p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-emerald-500/30 flex items-center justify-center font-black text-sm text-emerald-300">
                {activeRoadmap.progressPercent}%
              </div>
            </div>
          </div>

          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full transition-all duration-300" style={{ width: `${activeRoadmap.progressPercent}%` }} />
          </div>
        </div>
      )}

      {/* Daily Schedule Cards List */}
      <div className="space-y-4">
        {(activeRoadmap?.dailyTasks || []).map((day, dIdx) => {
          const isFinished = (day.tasks || []).every(t => t.startsWith('✓ '));

          return (
            <div
              key={day.dayNumber}
              className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border shadow-xs space-y-4 transition-all ${
                isFinished
                  ? 'border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/10'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`h-8 w-8 rounded-xl font-black text-xs flex items-center justify-center ${
                    isFinished ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                  }`}>
                    D{day.dayNumber}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {day.topic}
                    </h4>
                    <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                      <span className="font-mono font-bold text-indigo-600">{day.coCode}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {day.estimatedHours} hrs</span>
                    </p>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  isFinished ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {isFinished ? 'Day Complete ✓' : 'In Progress'}
                </span>
              </div>

              {/* Tasks checkboxes */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                {(day.tasks || []).map((task, tIdx) => {
                  const done = task.startsWith('✓ ');
                  return (
                    <label
                      key={tIdx}
                      onClick={() => toggleTaskComplete(dIdx, tIdx)}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => {}}
                        className="rounded text-amber-500 h-4 w-4"
                      />
                      <span className={`text-xs ${done ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200 font-medium'}`}>
                        {task.replace('✓ ', '')}
                      </span>
                    </label>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
