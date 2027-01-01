import {
  CheckCircle2,
  Download,
  FileText,
  Lightbulb,
} from 'lucide-react';
import {
  Assignment,
  AssignmentStatus,
  AssignmentSubmission,
} from '../types/course';

interface AssignmentPanelProps {
  weekNumber: number;
  companyName: string;
  assignment: Assignment;
  submission?: AssignmentSubmission;
  onUpdate: (
    patch: Partial<{
      status: AssignmentStatus;
      content: string;
      checkedRubric: number[];
    }>
  ) => void;
}

export function AssignmentPanel({
  weekNumber,
  companyName,
  assignment,
  submission,
  onUpdate,
}: AssignmentPanelProps) {
  const status: AssignmentStatus = submission?.status ?? 'not_started';
  const content = submission?.content ?? '';
  const checkedRubric = submission?.checkedRubric ?? [];
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  const toggleRubric = (idx: number) => {
    const exists = checkedRubric.includes(idx);
    onUpdate({
      checkedRubric: exists
        ? checkedRubric.filter((i) => i !== idx)
        : [...checkedRubric, idx],
    });
  };

  const handleDownloadMd = () => {
    const body = content.trim() || assignment.template;
    const blob = new Blob([body], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `week-${weekNumber}-${companyName.toLowerCase()}-portfolio.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      {/* Left column: Brief, Requirements & Self-Check Rubric */}
      <div className="space-y-5 xl:col-span-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-medium text-indigo-600">
            Module {weekNumber} Portfolio Deliverable · {assignment.estimatedTime}
          </p>
          <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">
            {assignment.title}
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500">
            {assignment.deliverableType}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            {assignment.brief}
          </p>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold text-slate-900">Requirements</h3>
            <ul className="mt-2.5 space-y-2 pl-4 text-xs leading-relaxed text-slate-700 list-disc marker:text-indigo-500">
              {assignment.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="font-display text-sm font-semibold text-slate-900">
            Quality Rubric Self-Check ({checkedRubric.length}/{assignment.rubric.length})
          </h3>
          <div className="mt-3 space-y-2.5">
            {assignment.rubric.map((item, idx) => {
              const checked = checkedRubric.includes(idx);
              return (
                <label
                  key={idx}
                  className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 text-xs leading-relaxed text-slate-700 hover:bg-slate-100/70"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleRubric(idx)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-emerald-600"
                  />
                  <span className={checked ? 'line-through text-slate-400' : ''}>{item}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
            <Lightbulb className="h-4 w-4" />
            <span>Portfolio Showcase Tip</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-900/90">
            {assignment.portfolioTip}
          </p>
        </div>
      </div>

      {/* Right column: Workspace editor */}
      <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 xl:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <select
              aria-label="Assignment status"
              value={status}
              onChange={(e) => onUpdate({ status: e.target.value as AssignmentStatus })}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none cursor-pointer"
            >
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <span className="text-xs text-slate-400 tabular-nums">
              {wordCount} words · Auto-saved locally
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdate({ content: content.trim() ? content : assignment.template, status: status === 'not_started' ? 'in_progress' : status })}
              disabled={content.trim().length > 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5" />
              Load starter template
            </button>
            <button
              type="button"
              onClick={handleDownloadMd}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Download .md
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ status: status === 'completed' ? 'in_progress' : 'completed' })}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                status === 'completed'
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-500'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {status === 'completed' ? 'Saved to Portfolio' : 'Mark Complete'}
            </button>
          </div>
        </div>

        <textarea
          value={content}
          onChange={(e) => onUpdate({ content: e.target.value })}
          rows={22}
          placeholder="Click 'Load starter template' above or start drafting your portfolio deliverable in Markdown..."
          className="mt-4 flex-1 resize-y rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-[13px] leading-relaxed text-slate-800 placeholder:font-sans placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
        />

        {submission?.updatedAt && (
          <p className="mt-3 text-right text-xs text-slate-400 tabular-nums">
            Last updated {new Date(submission.updatedAt).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
}
