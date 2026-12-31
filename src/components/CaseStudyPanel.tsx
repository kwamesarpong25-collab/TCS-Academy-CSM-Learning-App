import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  NotebookPen,
  Users,
} from 'lucide-react';
import { CaseStudy } from '../types/course';

interface CaseStudyPanelProps {
  caseStudy: CaseStudy;
  completed: boolean;
  notes: string;
  onToggleComplete: () => void;
  onSaveNotes: (notes: string) => void;
}

export function CaseStudyPanel({
  caseStudy,
  completed,
  notes,
  onToggleComplete,
  onSaveNotes,
}: CaseStudyPanelProps) {
  const [showIdeal, setShowIdeal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <p className="text-xs font-medium text-indigo-600">
              {caseStudy.company} · {caseStudy.roleTitle} · {caseStudy.difficulty}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              {caseStudy.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-800">Business Model: </strong>
              {caseStudy.businessModel}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              completed
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {completed ? 'Case study completed' : 'Mark case complete'}
          </button>
        </div>

        {/* Account metrics */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {caseStudy.metrics.map((m) => (
            <div key={m.label} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <p className="text-xs text-slate-500">{m.label}</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums text-slate-900">{m.value}</p>
              {m.note && <p className="mt-0.5 text-xs text-slate-500">{m.note}</p>}
            </div>
          ))}
        </div>

        {/* Scenario narrative */}
        <div className="mt-7 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Building2 className="h-4 w-4 text-indigo-600" />
            <h3>The Real-World Scenario</h3>
          </div>
          {caseStudy.scenario.map((para, idx) => (
            <p key={idx} className="text-[15px] leading-[1.7] text-slate-700">
              {para}
            </p>
          ))}
        </div>

        {/* Stakeholder map */}
        <div className="mt-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Users className="h-4 w-4 text-indigo-600" />
            <h3>Stakeholder Map</h3>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700">Stakeholder</th>
                  <th className="px-4 py-3 font-semibold text-slate-700">Role</th>
                  <th className="px-4 py-3 font-semibold text-slate-700">Top Priority</th>
                  <th className="px-4 py-3 font-semibold text-slate-700">Sentiment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {caseStudy.stakeholders.map((s) => (
                  <tr key={s.name}>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{s.name}</td>
                    <td className="px-4 py-3 text-slate-600">{s.role}</td>
                    <td className="px-4 py-3 text-slate-700">{s.priority}</td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{s.sentiment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* JD Skills Tested */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="text-xs font-semibold text-slate-500">Real Job Description Skills Tested</p>
          <p className="mt-1.5 text-sm text-slate-700">
            {caseStudy.jdSkillsTested.join('  ·  ')}
          </p>
        </div>
      </div>

      {/* Guiding questions + Personal Notebook */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="font-display text-lg font-semibold text-slate-900">
            Analysis Questions
          </h3>
          <ol className="space-y-3 pl-5 text-sm leading-relaxed text-slate-700 list-decimal marker:font-semibold marker:text-indigo-600">
            {caseStudy.questions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ol>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowIdeal((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Eye className="h-4 w-4" />
              {showIdeal ? 'Hide Senior CSM Approach' : 'Compare With Senior CSM Approach'}
              {showIdeal ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {showIdeal && (
              <div className="mt-4 space-y-2.5 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
                <p className="text-xs font-semibold text-emerald-900">Reference Playbook Approach</p>
                <ul className="space-y-2 pl-4 text-sm leading-relaxed text-slate-800 list-disc marker:text-emerald-600">
                  {caseStudy.idealApproach.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <NotebookPen className="h-4 w-4 text-indigo-600" />
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Your Case Analysis Notes
              </h3>
            </div>
            <span className="text-xs text-slate-400">Auto-saved</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Draft your diagnosis here — notes are included when you export your full Portfolio Hub.
          </p>
          <textarea
            value={notes}
            onChange={(e) => onSaveNotes(e.target.value)}
            rows={10}
            placeholder="Write your stakeholder strategy, root cause findings, and proposed actions..."
            className="mt-4 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
