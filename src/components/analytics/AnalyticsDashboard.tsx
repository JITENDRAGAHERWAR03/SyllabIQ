import React from 'react';
import { Syllabus, QuizAttempt } from '../../types';
import { BarChart3, TrendingUp, Target, CheckCircle2, Award, Users, Brain, ShieldCheck } from 'lucide-react';

interface AnalyticsDashboardProps {
  syllabi: Syllabus[];
  attempts: QuizAttempt[];
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ syllabi, attempts }) => {
  const currentSyllabus = syllabi[0];

  const coAttainments = [
    { co: 'CO1', label: 'Asymptotic Analysis & Complexities', target: 80, current: 84, status: 'Target Met' },
    { co: 'CO2', label: 'Linear Data Structures (Stacks & Queues)', target: 75, current: 79, status: 'Target Met' },
    { co: 'CO3', label: 'Non-Linear Structures (Trees & Graphs)', target: 75, current: 68, status: 'Action Needed' },
    { co: 'CO4', label: 'Balanced Search Trees (AVL & Red-Black)', target: 70, current: 74, status: 'Target Met' },
    { co: 'CO5', label: 'Hashing & Collision Resolution', target: 80, current: 82, status: 'Target Met' },
    { co: 'CO6', label: 'Dynamic Programming & Greedy Algorithms', target: 65, current: 62, status: 'Action Needed' }
  ];

  const bloomDistribution = [
    { level: 'Remember', percentage: 15, count: 45 },
    { level: 'Understand', percentage: 25, count: 75 },
    { level: 'Apply', percentage: 35, count: 105 },
    { level: 'Analyze', percentage: 15, count: 45 },
    { level: 'Evaluate', percentage: 7, count: 21 },
    { level: 'Create', percentage: 3, count: 9 }
  ];

  const topicHeatmap = [
    { topic: 'Big-O & Master Theorem', accuracy: 92 },
    { topic: 'Stack Expression Evaluation', accuracy: 88 },
    { topic: 'AVL Balance Factors', accuracy: 54 },
    { topic: 'Dijkstra Shortest Path', accuracy: 61 },
    { topic: 'Hash Table Load Factor', accuracy: 81 },
    { topic: '0/1 Knapsack DP Matrix', accuracy: 48 }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-indigo-600" />
            <span>Module 9: Outcome-Based Analytics & Heatmap Dashboard</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time Course Outcome (CO) attainment tracking, Bloom taxonomy cognitive distribution, and topic mastery heatmaps.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200">
          OBE Attainment: 78.4%
        </span>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[11px] font-semibold text-slate-400 uppercase">Assessments Taken</p>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100">142</p>
          <p className="text-[10px] text-emerald-600 font-bold">↑ 12% this week</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[11px] font-semibold text-slate-400 uppercase">Average Score</p>
          <p className="text-2xl font-black text-indigo-600">79.2%</p>
          <p className="text-[10px] text-slate-400">Class Target: 75%</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[11px] font-semibold text-slate-400 uppercase">CO Targets Met</p>
          <p className="text-2xl font-black text-emerald-600">4 / 6</p>
          <p className="text-[10px] text-slate-400">CO1, CO2, CO4, CO5</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[11px] font-semibold text-slate-400 uppercase">Bloom Coverage</p>
          <p className="text-2xl font-black text-purple-600">100%</p>
          <p className="text-[10px] text-slate-400">6/6 Taxonomy Levels</p>
        </div>
      </div>

      {/* Course Outcome Attainment Matrix */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
          <span>Course Outcome (CO1 - CO6) Attainment Rates</span>
          <span className="text-xs font-normal text-slate-500">Subject: Data Structures & Algorithms (CS302)</span>
        </h3>

        <div className="space-y-3">
          {coAttainments.map((co) => {
            const isMet = co.current >= co.target;
            return (
              <div key={co.co} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-600 text-white">
                      {co.co}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {co.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500 font-semibold">Target: {co.target}%</span>
                    <span className={`font-black ${isMet ? 'text-emerald-600' : 'text-amber-500'}`}>
                      {co.current}%
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isMet ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {co.status}
                    </span>
                  </div>
                </div>

                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${isMet ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${co.current}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Topic Accuracy Heatmap */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Topic Mastery Heatmap Grid
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {topicHeatmap.map((t, idx) => {
            let color = 'bg-emerald-50 border-emerald-200 text-emerald-900';
            if (t.accuracy < 60) color = 'bg-rose-50 border-rose-200 text-rose-900';
            else if (t.accuracy < 75) color = 'bg-amber-50 border-amber-200 text-amber-900';

            return (
              <div key={idx} className={`p-4 rounded-xl border space-y-2 ${color}`}>
                <div className="flex justify-between items-center text-xs font-bold">
                  <span>{t.topic}</span>
                  <span className="text-base">{t.accuracy}%</span>
                </div>
                <p className="text-[10px] opacity-80 font-medium">
                  {t.accuracy >= 75 ? 'Strong Concept Mastery' : t.accuracy >= 60 ? 'Moderate Understanding' : 'Critical Weakness - Review Needed'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
