import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Lightbulb,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { InlineTerm, Lesson, SideNote } from '../types/course';
import { EmbeddedLab } from './InteractiveLabs';

interface LessonReaderProps {
  lessons: Lesson[];
  activeLessonId: string;
  completedLessons: string[];
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onGoToCaseStudy: () => void;
}

function CopyableBlock({ label, language, content }: { label: string; language: string; content: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs">
        <span className="font-medium text-slate-300">
          {label} <span className="text-slate-500">· {language}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
        {content}
      </pre>
    </div>
  );
}

function sideNoteMeta(kind: SideNote['kind']) {
  switch (kind) {
    case 'jd-insight':
      return { label: 'Hiring JD Insight', cls: 'border-indigo-200 bg-indigo-50/70 text-indigo-900', icon: Sparkles };
    case 'field-tip':
      return { label: 'Field Tip', cls: 'border-emerald-200 bg-emerald-50/70 text-emerald-900', icon: Lightbulb };
    case 'warning':
      return { label: 'Watch Out', cls: 'border-amber-200 bg-amber-50/70 text-amber-900', icon: AlertCircle };
    case 'playbook':
      return { label: 'Playbook Move', cls: 'border-sky-200 bg-sky-50/70 text-sky-900', icon: Wrench };
  }
}

export function LessonReader({
  lessons,
  activeLessonId,
  completedLessons,
  onSelectLesson,
  onToggleComplete,
  onGoToCaseStudy,
}: LessonReaderProps) {
  const [focusedTerm, setFocusedTerm] = useState<string | null>(null);
  const currentIdx = Math.max(0, lessons.findIndex((l) => l.id === activeLessonId));
  const lesson = lessons[currentIdx] ?? lessons[0];
  const isDone = completedLessons.includes(lesson.id);

  // Highlight matching inline terms inside prose paragraphs
  const renderProseWithInlineTerms = (text: string, terms: InlineTerm[]) => {
    if (!terms.length) return text;
    const escaped = terms
      .map((t) => t.term.split('(')[0].trim())
      .filter((t) => t.length >= 3)
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!escaped.length) return text;

    const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'g');
    const parts = text.split(regex);
    return parts.map((part, i) => {
      const matched = terms.find(
        (t) => t.term.split('(')[0].trim().toLowerCase() === part.toLowerCase()
      );
      if (!matched) return part;
      const isFocused = focusedTerm === matched.term;
      return (
        <button
          key={`${part}-${i}`}
          type="button"
          onClick={() => setFocusedTerm(isFocused ? null : matched.term)}
          title={matched.definition}
          className={`inline border-b border-dashed font-medium transition-colors cursor-pointer ${
            isFocused
              ? 'border-indigo-600 bg-indigo-100 text-indigo-900 px-0.5 rounded'
              : 'border-indigo-400 text-indigo-800 hover:bg-indigo-50'
          }`}
        >
          {part}
        </button>
      );
    });
  };

  const prevLesson = currentIdx > 0 ? lessons[currentIdx - 1] : undefined;
  const nextLesson = currentIdx < lessons.length - 1 ? lessons[currentIdx + 1] : undefined;

  return (
    <div className="space-y-6">
      {/* Lesson selector strip */}
      <div className="flex flex-wrap gap-2">
        {lessons.map((item, idx) => {
          const active = item.id === lesson.id;
          const done = completedLessons.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectLesson(item.id);
                setFocusedTerm(null);
              }}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {done ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              ) : (
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">{idx + 1}.</span>
              )}
              <span className="max-w-[200px] truncate">{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main 2-column reading canvas + inline terms / side notes rail */}
      <div className="grid gap-8 xl:grid-cols-12">
        <article className="space-y-7 rounded-xl border border-slate-200 bg-white p-6 lg:p-8 xl:col-span-8">
          <div className="border-b border-slate-100 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-500 tabular-nums">
                Lesson {currentIdx + 1} of {lessons.length} · {lesson.readTime} read · {lesson.terms.length} inline terms explained
              </p>
              <button
                type="button"
                onClick={() => onToggleComplete(lesson.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isDone
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isDone ? 'Completed' : 'Mark lesson complete'}
              </button>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 lg:text-[28px]">
              {lesson.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{lesson.summary}</p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {lesson.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[15px] leading-[1.7] text-slate-700">
                    {renderProseWithInlineTerms(p, lesson.terms)}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-5 text-[15px] leading-relaxed text-slate-700 list-disc marker:text-indigo-500">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{renderProseWithInlineTerms(b, lesson.terms)}</li>
                    ))}
                  </ul>
                )}

                {section.steps && (
                  <div className="space-y-3 pt-1">
                    {section.steps.map((step) => (
                      <div key={step.title} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                        <p className="font-display text-sm font-semibold text-slate-900">{step.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-700">
                          {renderProseWithInlineTerms(step.detail, lesson.terms)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50">
                        <tr>
                          {section.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-semibold text-slate-700 whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50/60">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top leading-relaxed ${
                                  cIdx === 0 ? 'font-medium text-slate-900' : 'text-slate-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.codeBlock && (
                  <CopyableBlock
                    label={section.codeBlock.label}
                    language={section.codeBlock.language}
                    content={section.codeBlock.content}
                  />
                )}
              </section>
            ))}
          </div>

          {/* Embedded interactive lab right inside relevant lessons */}
          {lesson.embeddedLab && (
            <div className="pt-2">
              <EmbeddedLab labId={lesson.embeddedLab} />
            </div>
          )}

          {/* Key takeaways */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h4 className="font-display text-sm font-semibold text-slate-900">Key Takeaways</h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 list-disc pl-5 marker:text-emerald-600">
              {lesson.keyTakeaways.map((kt, idx) => (
                <li key={idx}>{kt}</li>
              ))}
            </ul>
          </div>

          {/* Prev / Next lesson footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => {
                  onSelectLesson(prevLesson.id);
                  setFocusedTerm(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous lesson
              </button>
            ) : (
              <span />
            )}

            {nextLesson ? (
              <button
                type="button"
                onClick={() => {
                  if (!isDone) onToggleComplete(lesson.id);
                  onSelectLesson(nextLesson.id);
                  setFocusedTerm(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 cursor-pointer"
              >
                Next lesson
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (!isDone) onToggleComplete(lesson.id);
                  onGoToCaseStudy();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 cursor-pointer"
              >
                Open Module Case Study
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </article>

        {/* Right sticky rail: Chapter-specific inline terminology & side notes */}
        <aside className="space-y-5 xl:col-span-4">
          <div className="xl:sticky xl:top-6 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <BookOpen className="h-4 w-4 text-indigo-600" />
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Terms Explained in This Chapter
                </h3>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                All key terminology lives inline alongside this lesson — click dashed words in the text to highlight.
              </p>

              <div className="mt-4 space-y-3">
                {lesson.terms.map((term) => {
                  const highlighted = focusedTerm === term.term;
                  return (
                    <div
                      key={term.term}
                      onClick={() => setFocusedTerm(highlighted ? null : term.term)}
                      className={`rounded-lg border p-3.5 transition-colors cursor-pointer ${
                        highlighted
                          ? 'border-indigo-500 bg-indigo-50/80'
                          : 'border-slate-100 bg-slate-50/70 hover:border-slate-200'
                      }`}
                    >
                      <p className="font-display text-sm font-semibold text-slate-900">{term.term}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{term.definition}</p>
                      {term.formula && (
                        <p className="mt-2 rounded bg-white px-2.5 py-1.5 font-mono text-[11px] text-indigo-800 border border-slate-200">
                          {term.formula}
                        </p>
                      )}
                      <p className="mt-2 text-xs leading-relaxed text-slate-500">
                        <strong className="font-medium text-slate-700">Example:</strong> {term.example}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Side notes */}
            {lesson.sideNotes.map((note) => {
              const meta = sideNoteMeta(note.kind);
              const Icon = meta.icon;
              return (
                <div key={note.title} className={`rounded-xl border p-4 ${meta.cls}`}>
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{meta.label}</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-semibold">{note.title}</p>
                  <p className="mt-1 text-xs leading-relaxed opacity-90">{note.body}</p>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
