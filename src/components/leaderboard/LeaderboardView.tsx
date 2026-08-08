import React, { useState } from 'react';
import { Trophy, Medal, Flame, Sparkles, Award, Star } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const [filterScope, setFilterScope] = useState<'class' | 'department' | 'global'>('department');

  const leaderData = [
    { rank: 1, name: 'Alex Rivera', points: 3420, streak: 12, accuracy: 96.4, badge: 'Quiz Master', dept: 'CSE' },
    { rank: 2, name: 'Priya Sharma', points: 3180, streak: 9, accuracy: 94.1, badge: 'Fast Solver', dept: 'CSE' },
    { rank: 3, name: 'David Chen', points: 2950, streak: 7, accuracy: 91.8, badge: 'Consistency Champ', dept: 'ECE' },
    { rank: 4, name: 'Maria Santos', points: 2810, streak: 5, accuracy: 89.2, badge: 'OBE Scholar', dept: 'CSE' },
    { rank: 5, name: 'Jordan Taylor', points: 2640, streak: 8, accuracy: 87.5, badge: 'Problem Solver', dept: 'IT' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            <span>Module 10: Gamified Leaderboards & Achievement Badges</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Recognizing top performing students by Course Outcome mastery, quiz streaks, and assessment speed.
          </p>
        </div>

        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setFilterScope('class')}
            className={`px-3 py-1.5 rounded-lg transition-all ${filterScope === 'class' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Class Rank
          </button>
          <button
            onClick={() => setFilterScope('department')}
            className={`px-3 py-1.5 rounded-lg transition-all ${filterScope === 'department' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Department
          </button>
          <button
            onClick={() => setFilterScope('global')}
            className={`px-3 py-1.5 rounded-lg transition-all ${filterScope === 'global' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Global
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {leaderData.slice(0, 3).map((student, idx) => (
          <div
            key={student.rank}
            className={`p-6 rounded-2xl border text-center space-y-3 relative overflow-hidden ${
              idx === 0
                ? 'bg-gradient-to-b from-yellow-50 to-amber-100/60 dark:from-amber-950/40 dark:to-slate-900 border-amber-300 dark:border-amber-800 shadow-md'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xs'
            }`}
          >
            {idx === 0 && (
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold text-[10px]">
                #1 Champion
              </span>
            )}
            <div className={`h-16 w-16 rounded-full mx-auto flex items-center justify-center font-black text-xl text-white shadow-md ${
              idx === 0 ? 'bg-amber-500' : idx === 1 ? 'bg-slate-400' : 'bg-amber-700'
            }`}>
              #{student.rank}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{student.name}</h3>
              <p className="text-xs text-slate-500">{student.dept} • {student.points} XP</p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-amber-600" /> {student.streak} Day Streak
              </span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                {student.badge}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Complete Rankings Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Rankings Standings
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Accuracy</th>
                <th className="py-3 px-4">Streak</th>
                <th className="py-3 px-4">Achievement Badge</th>
                <th className="py-3 px-4 text-right">XP Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {leaderData.map((s) => (
                <tr key={s.rank} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3.5 px-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    #{s.rank}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100">
                    {s.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 font-medium">{s.dept}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">{s.accuracy}%</td>
                  <td className="py-3.5 px-4 font-bold text-amber-500">🔥 {s.streak} Days</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {s.badge}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-black text-slate-900 dark:text-slate-100">
                    {s.points} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
