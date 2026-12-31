import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { RolePlay, RolePlayChoice } from '../types/course';

interface RolePlayPanelProps {
  rolePlay: RolePlay;
  completed: boolean;
  reflection: string;
  onToggleComplete: () => void;
  onSaveReflection: (text: string) => void;
}

export function RolePlayPanel({
  rolePlay,
  completed,
  reflection,
  onToggleComplete,
  onSaveReflection,
}: RolePlayPanelProps) {
  const [selections, setSelections] = useState<Record<string, RolePlayChoice>>({});

  const answeredCount = Object.keys(selections).length;
  const strongCount = Object.values(selections).filter((c) => c.quality === 'strong').length;
  const allAnswered = answeredCount === rolePlay.steps.length;

  const qualityStyle = (q: RolePlayChoice['quality']) => {
    if (q === 'strong') {
      return {
        label: 'Strong Executive Response',
        box: 'border-emerald-200 bg-emerald-50/70',
        text: 'text-emerald-800',
        icon: CheckCircle2,
      };
    }
    if (q === 'acceptable') {
      return {
        label: 'Acceptable — Room to Sharpen',
        box: 'border-amber-200 bg-amber-50/70',
        text: 'text-amber-800',
        icon: AlertTriangle,
      };
    }
    return {
      label: 'Risky — Triggers Friction',
      box: 'border-rose-200 bg-rose-50/70',
      text: 'text-rose-800',
      icon: XCircle,
    };
  };

  return (
    <div className="space-y-6">
      {/* Intro brief */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-xs font-medium text-indigo-600">
              Interactive Role Play · {rolePlay.company} · {rolePlay.persona}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              {rolePlay.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              <strong className="font-semibold text-slate-900">Objective: </strong>
              {rolePlay.objective}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{rolePlay.brief}</p>
          </div>
          <div className="flex items-center gap-2">
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setSelections({})}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restart
              </button>
            )}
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
              {completed ? 'Role play completed' : 'Mark practiced'}
            </button>
          </div>
        </div>

        {/* Turn-by-turn steps */}
        <div className="mt-6 space-y-8">
          {rolePlay.steps.map((step, sIdx) => {
            const picked = selections[step.id];
            const prevStepDone = sIdx === 0 || Boolean(selections[rolePlay.steps[sIdx - 1].id]);
            if (!prevStepDone && !picked) return null;

            return (
              <div key={step.id} className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <MessageSquare className="h-4 w-4 text-indigo-600" />
                    <span>
                      Turn {sIdx + 1} · {step.speaker} ({step.role})
                    </span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-900 italic">
                    “{step.message}”
                  </p>
                  <p className="mt-2.5 text-xs text-slate-500">
                    <strong className="font-medium text-slate-700">Coaching cue:</strong> {step.contextHint}
                  </p>
                </div>

                <div className="grid gap-3">
                  {step.choices.map((choice) => {
                    const isPicked = picked?.label === choice.label;
                    return (
                      <button
                        key={choice.label}
                        type="button"
                        onClick={() =>
                          setSelections((prev) => ({
                            ...prev,
                            [step.id]: choice,
                          }))
                        }
                        className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                          isPicked
                            ? 'border-indigo-600 bg-indigo-50/70'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                        }`}
                      >
                        <p className="font-display text-sm font-semibold text-slate-900">
                          {choice.label}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          “{choice.responsePreview}”
                        </p>
                      </button>
                    );
                  })}
                </div>

                {picked && (() => {
                  const meta = qualityStyle(picked.quality);
                  const Icon = meta.icon;
                  return (
                    <div className={`space-y-2.5 rounded-xl border p-4 ${meta.box}`}>
                      <div className={`flex items-center gap-2 text-xs font-semibold ${meta.text}`}>
                        <Icon className="h-4 w-4" />
                        <span>{meta.label}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-800">
                        <strong className="font-semibold">Why: </strong>
                        {picked.feedback}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-700 italic">
                        <strong className="font-semibold not-italic">{step.speaker} replies: </strong>
                        “{picked.customerReaction}”
                      </p>
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>

        {/* Debrief after completing all turns */}
        {allAnswered && (
          <div className="mt-8 rounded-xl border border-indigo-200 bg-indigo-50/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-base font-semibold text-slate-900">
                Debrief Summary · {strongCount}/{rolePlay.steps.length} Strong Responses
              </p>
              {!completed && (
                <button
                  type="button"
                  onClick={onToggleComplete}
                  className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer"
                >
                  Save as Practiced
                </button>
              )}
            </div>
            <ul className="mt-3 space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 list-disc marker:text-indigo-600">
              {rolePlay.debriefPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Personal voice / phrasing reflection */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Practice Writing Your Own Out-Loud Version
          </h3>
          <span className="text-xs text-slate-400">Auto-saved</span>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Re-phrase the strongest move in your own natural voice so you can deliver it smoothly in live interviews.
        </p>
        <textarea
          value={reflection}
          onChange={(e) => onSaveReflection(e.target.value)}
          rows={4}
          placeholder="Draft how you would say it verbatim on Zoom..."
          className="mt-3 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
        />
      </div>
    </div>
  );
}
