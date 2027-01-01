import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { FINAL_EXAM_QUESTIONS, PASSING_SCORE_PCT } from '../data/quiz';
import { TOTAL_LESSONS } from '../data/curriculum';
import { CertificateState, CourseProgressState } from '../types/course';

interface CertificateViewProps {
  progress: CourseProgressState;
  completedAssignmentCount: number;
  onUpdateCertificate: (patch: Partial<CertificateState>) => void;
}

export function CertificateView({
  progress,
  completedAssignmentCount,
  onUpdateCertificate,
}: CertificateViewProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalQ = FINAL_EXAM_QUESTIONS.length;
  const correctCount = FINAL_EXAM_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const scorePct = Math.round((correctCount / totalQ) * 100);
  const passedNow = submitted && scorePct >= PASSING_SCORE_PCT;

  const cert = progress.certificate;
  const isUnlocked = cert.passed;

  const handleSubmit = () => {
    setSubmitted(true);
    const nextBest = Math.max(cert.bestScore, scorePct);
    const passed = cert.passed || scorePct >= PASSING_SCORE_PCT;
    onUpdateCertificate({
      bestScore: nextBest,
      passed,
      completedAt: passed && !cert.completedAt ? new Date().toISOString() : cert.completedAt,
    });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const issueDate = cert.completedAt
    ? new Date(cert.completedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-8 lg:px-10">
      <div className="no-print border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold text-emerald-700">Module 11 · Certification Assessment</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
          Final Exam &amp; Certificate of Completion
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Score <strong className="font-semibold text-slate-900">{PASSING_SCORE_PCT}% or higher</strong> on this 12-question assessment covering Modules 1–10 to unlock your printable Digital Marketing Mastery certificate.
        </p>
      </div>

      {/* Printable Certificate */}
      {isUnlocked && (
        <section className="space-y-4">
          <div className="no-print flex flex-wrap items-end justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <label className="min-w-[240px] flex-1">
              <span className="text-xs font-semibold text-emerald-900">
                Your Full Name on the Certificate
              </span>
              <input
                type="text"
                value={cert.learnerName}
                onChange={(e) => onUpdateCertificate({ learnerName: e.target.value })}
                placeholder="Type your full name..."
                className="mt-1 w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
          </div>

          <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-br from-[#0B1620] via-[#0F1F2E] to-[#132B3A] p-8 text-center text-white shadow-sm sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600">
              <Award className="h-8 w-8 text-white" />
            </div>
            <p className="mt-5 text-xs font-semibold tracking-widest text-emerald-300 uppercase">
              Certificate of Completion
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Digital Marketing Mastery
            </h2>
            <p className="mt-5 text-sm text-slate-300">This certifies that</p>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-300 sm:text-4xl">
              {cert.learnerName.trim() || 'Your Name Here'}
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">
              has successfully completed the 11-module English Digital Marketing Mastery curriculum covering Inbound Marketing, SEO, Content, Conversion, Email &amp; WhatsApp Automation, Sales Alignment, GA4 Analytics, AI in Marketing, and Strategic Planning.
            </p>

            <div className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-4 border-y border-white/15 py-4 text-xs tabular-nums">
              <div>
                <p className="text-slate-400">Exam Score</p>
                <p className="mt-0.5 font-mono text-base font-bold text-white">{cert.bestScore}%</p>
              </div>
              <div>
                <p className="text-slate-400">Lessons Logged</p>
                <p className="mt-0.5 font-mono text-base font-bold text-white">
                  {progress.completedLessons.length}/{TOTAL_LESSONS}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Assignments</p>
                <p className="mt-0.5 font-mono text-base font-bold text-white">{completedAssignmentCount}/11</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-left text-xs text-slate-300">
              <div>
                <p className="font-semibold text-white">Issued {issueDate}</p>
                <p className="text-slate-400">Digital Marketing Academy™</p>
              </div>
              <div className="sm:text-right">
                <p className="font-semibold text-white">Original Curriculum: RD Station™</p>
                <p className="text-slate-400">English Edition built by Kwame Sarpong™</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quiz Form */}
      <section className="no-print space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Final Questionnaire ({answeredCount}/{totalQ} answered)
          </h2>
          {cert.bestScore > 0 && (
            <span className="font-mono text-xs font-semibold tabular-nums text-emerald-700">
              Best Score: {cert.bestScore}%
            </span>
          )}
        </div>

        {submitted && (
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-5 ${
              passedNow
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            <div className="flex items-start gap-3">
              {passedNow ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              )}
              <div>
                <p className="font-bold">
                  {passedNow
                    ? `Passed! You scored ${scorePct}% (${correctCount}/${totalQ}).`
                    : `You scored ${scorePct}% (${correctCount}/${totalQ}) — need ${PASSING_SCORE_PCT}% to pass.`}
                </p>
                <p className="mt-0.5 text-xs">
                  {passedNow
                    ? 'Your Certificate of Completion is unlocked above. Enter your full name and print or save as PDF.'
                    : 'Review the explanations below and retake the exam anytime.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-current/20 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Exam
            </button>
          </div>
        )}

        <div className="space-y-4">
          {FINAL_EXAM_QUESTIONS.map((q, qi) => {
            const chosen = answers[q.id];
            return (
              <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">
                  Question {qi + 1} · Module {q.module}
                </p>
                <h3 className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                  {q.question}
                </h3>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, oi) => {
                    const selected = chosen === oi;
                    const isCorrect = oi === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                    if (submitted) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
                      else if (selected && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                    } else if (selected) {
                      cls = 'border-slate-900 bg-slate-900 text-white';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                        className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    <strong className="font-semibold text-slate-900">Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              disabled={answeredCount < totalQ}
              onClick={handleSubmit}
              className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
            >
              {answeredCount < totalQ
                ? `Answer all ${totalQ} questions (${answeredCount}/${totalQ})`
                : 'Submit & Grade Final Exam'}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
