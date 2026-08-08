import React from 'react';
import { ShieldAlert, ShieldCheck, Key, Lock, Eye, CheckCircle2 } from 'lucide-react';

export const AdminSecurityLogs: React.FC = () => {
  const auditLogs = [
    { id: '1', user: 'Teacher (Dr. Smith)', action: 'Published AI OB-Assessment', module: 'Quiz Studio', ip: '192.168.1.42', timestamp: '2026-08-06 14:32:10', status: 'SUCCESS' },
    { id: '2', user: 'Student (Alex Rivera)', action: 'Completed CS302 Quiz Attempt', module: 'Quiz Center', ip: '10.0.0.12', timestamp: '2026-08-06 14:28:45', status: 'SUCCESS' },
    { id: '3', user: 'System Agent', action: 'Extracted Syllabus CO1-CO6 Matrix', module: 'Syllabus AI', ip: '127.0.0.1', timestamp: '2026-08-06 14:15:00', status: 'SUCCESS' },
    { id: '4', user: 'Admin User', action: 'Exported NBA Accreditation Report', module: 'OBE Reports', ip: '192.168.1.1', timestamp: '2026-08-06 13:50:22', status: 'SUCCESS' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-purple-600" />
            <span>Module 16: Security Audit Logs & RBAC Middleware</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Role-based access management, API security policies, and system audit trail for institutional compliance.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-bold text-xs border border-purple-200">
          JWT + CORS Active
        </span>
      </div>

      {/* Security Policies Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600">
            <Key className="h-4 w-4" />
            <span>JWT Token Auth</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Bearer authentication enforced across all backend API endpoints with 24h refresh expiration.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
            <ShieldCheck className="h-4 w-4" />
            <span>Role-Based Access (RBAC)</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Strict permissions matrix isolates Student, Teacher, and Administrator capabilities.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-600">
            <Lock className="h-4 w-4" />
            <span>Input Sanitization</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Automated XSS and injection prevention on all raw syllabus and question upload endpoints.
          </p>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Real-Time Audit Trails
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-mono text-slate-500">{log.timestamp}</td>
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{log.user}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{log.action}</td>
                  <td className="py-3 px-4 font-mono text-indigo-600">{log.module}</td>
                  <td className="py-3 px-4 font-mono text-slate-400">{log.ip}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {log.status}
                    </span>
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
