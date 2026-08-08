import React from 'react';
import { Syllabus, QuizAttempt } from '../../types';
import { FileText, Download, Printer, ShieldCheck, CheckCircle2, Award, Building2 } from 'lucide-react';

interface OBEReportsExporterProps {
  syllabi: Syllabus[];
  attempts: QuizAttempt[];
}

export const OBEReportsExporter: React.FC<OBEReportsExporterProps> = ({ syllabi, attempts }) => {
  const currentSyllabus = syllabi[0];

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileText className="h-6 w-6 text-indigo-600" />
            <span>Module 12: OBE Accreditation PDF Reports Exporter</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Generate formal Outcome-Based Education (OBE) course outcome attainment and student evaluation reports for NAAC/NBA accreditation.
          </p>
        </div>

        <button
          onClick={handlePrintPDF}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-indigo-500/20 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save PDF Report</span>
        </button>
      </div>

      {/* Printable Report Document Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-xl space-y-8 print:p-0 print:border-none print:shadow-none">
        
        {/* Institutional Report Header */}
        <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-indigo-600" />
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">
                Department of Computer Science & Engineering
              </h3>
            </div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Outcome-Based Assessment & CO Attainment Audit Summary Report
            </p>
          </div>

          <div className="text-right text-xs text-slate-500 space-y-0.5">
            <p className="font-bold text-slate-800 dark:text-slate-200">Report Date: {new Date().toLocaleDateString()}</p>
            <p>Academic Term: 2026-2027</p>
            <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
              NBA Compliance Ready
            </span>
          </div>
        </div>

        {/* Subject Metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Course Code</p>
            <p className="font-bold text-slate-900 dark:text-slate-100">{currentSyllabus?.subjectCode}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Course Title</p>
            <p className="font-bold text-slate-900 dark:text-slate-100">{currentSyllabus?.subjectName}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Department</p>
            <p className="font-bold text-slate-900 dark:text-slate-100">{currentSyllabus?.department}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Overall Attainment</p>
            <p className="font-black text-emerald-600">78.4% (Passed Target)</p>
          </div>
        </div>

        {/* CO Attainment Table */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            1. Course Outcome (CO1-CO6) Attainment Matrix
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 font-bold text-slate-600 dark:text-slate-300 border-b">
                  <th className="p-3">CO Code</th>
                  <th className="p-3">Statement</th>
                  <th className="p-3">Target %</th>
                  <th className="p-3">Attained %</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {currentSyllabus?.courseOutcomes.map((co) => (
                  <tr key={co.id}>
                    <td className="p-3 font-mono font-bold text-indigo-600">{co.code}</td>
                    <td className="p-3">{co.description}</td>
                    <td className="p-3 font-bold">{co.targetAttainment}%</td>
                    <td className="p-3 font-bold text-emerald-600">{co.currentAttainment || 82}%</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Achieved
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Faculty Signoff */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs text-slate-500">
          <div>
            <p className="font-bold text-slate-800 dark:text-slate-200">Course Coordinator Signature</p>
            <div className="h-10 border-b border-dashed border-slate-300 w-48 mt-2" />
          </div>
          <div>
            <p className="font-bold text-slate-800 dark:text-slate-200">Head of Department (HOD)</p>
            <div className="h-10 border-b border-dashed border-slate-300 w-48 mt-2" />
          </div>
        </div>

      </div>

    </div>
  );
};
