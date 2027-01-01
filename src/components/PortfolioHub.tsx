import { ChangeEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileJson,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { ALL_WEEKS } from '../data/curriculum';
import { AssignmentStatus, CourseProgressState } from '../types/course';
import { ActiveRoute } from './Sidebar';

interface PortfolioHubProps {
  progress: CourseProgressState;
  completedAssignmentCount: number;
  startedAssignmentCount: number;
  onNavigate: (next: ActiveRoute) => void;
  onBuildPortfolioMarkdown: () => string;
  onImportJson: (raw: string) => { ok: boolean; error?: string };
  onResetAll: () => void;
}

export function PortfolioHub({
  progress,
  completedAssignmentCount,
  startedAssignmentCount,
  onNavigate,
  onBuildPortfolioMarkdown,
  onImportJson,
  onResetAll,
}: PortfolioHubProps) {
  const [filter, setFilter] = useState<'all' | AssignmentStatus>('all');
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const items = ALL_WEEKS.map((week) => {
    const sub = progress.assignments[week.assignment.id];
    const status: AssignmentStatus = sub?.status ?? 'not_started';
    const wordCount = sub?.content?.trim() ? sub.content.trim().split(/\s+/).length : 0;
    const hasCaseNotes = Boolean(progress.caseStudyNotes[week.caseStudy.id]?.trim());
    return { week, sub, status, wordCount, hasCaseNotes };
  }).filter((item) => (filter === 'all' ? true : item.status === filter));

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const handleExportMarkdown = () => {
    const md = onBuildPortfolioMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'digital-marketing-academy-portfolio.md';
    a.click();
    URL.revokeObjectURL(url);
    showNotice('Exported your saved portfolio as Markdown.');
  };

  const handleExportBackupJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'digital-marketing-academy-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showNotice('Downloaded full JSON progress backup.');
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportJson(String(reader.result ?? ''));
      showNotice(res.ok ? 'Backup restored successfully!' : res.error ?? 'Import failed.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-8 lg:px-10">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold text-indigo-600">Career Proof-of-Work</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
            Your Digital Marketing Portfolio Hub
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Every assignment and case study note auto-saves to your browser. Export your finished artifacts anytime as a clean Markdown portfolio or JSON backup.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportMarkdown}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" />
            Export Portfolio (.md)
          </button>
          <button
            type="button"
            onClick={handleExportBackupJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileJson className="h-4 w-4" />
            Backup JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="h-4 w-4" />
            Restore
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="h-4 w-4" />
            Print
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {notice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {notice}
        </div>
      )}

      {/* Summary metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Completed Artifacts</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-emerald-700">
            {completedAssignmentCount}/{ALL_WEEKS.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Started / Drafted</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-slate-900">
            {startedAssignmentCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Role Plays Practiced</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-indigo-700">
            {progress.completedRolePlays.length}/{ALL_WEEKS.filter((w) => w.rolePlay).length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all' as const, label: 'All 11' },
            { id: 'completed' as const, label: 'Completed' },
            { id: 'in_progress' as const, label: 'In Progress' },
            { id: 'not_started' as const, label: 'Not Started' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === f.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {confirmReset ? (
            <>
              <span className="text-xs text-rose-700 font-medium">Reset all local progress?</span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  showNotice('Progress cleared.');
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset progress
            </button>
          )}
        </div>
      </div>

      {/* Deliverable list */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-5 py-3.5 font-semibold text-slate-700">Module / Deliverable</th>
                <th className="px-4 py-3.5 font-semibold text-slate-700">Company</th>
                <th className="px-4 py-3.5 font-semibold text-slate-700">Status</th>
                <th className="px-4 py-3.5 font-semibold text-slate-700">Saved Work</th>
                <th className="px-5 py-3.5 font-semibold text-slate-700 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map(({ week, status, wordCount, hasCaseNotes }) => (
                <tr key={week.week} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-display text-sm font-semibold text-slate-900">
                      {week.week}. {week.assignment.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{week.assignment.deliverableType}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-700 whitespace-nowrap">{week.primaryCompany}</td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {status === 'completed' ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Completed
                      </span>
                    ) : status === 'in_progress' ? (
                      <span className="text-xs font-medium text-indigo-700">In progress</span>
                    ) : (
                      <span className="text-xs text-slate-400">Not started</span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                    {wordCount > 0 ? `${wordCount} words` : 'Empty draft'}
                    {hasCaseNotes && ' · Case notes'}
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'week', week: week.week, tab: 'assignment' })}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                    >
                      {status === 'not_started' ? 'Start' : 'Open'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
