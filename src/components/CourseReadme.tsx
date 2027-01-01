import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  FlaskConical,
  LayoutGrid,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import {
  ALL_COMPANIES,
  ALL_WEEKS,
  getNextIncompleteLesson,
  TOTAL_ASSIGNMENTS,
  TOTAL_CASE_STUDIES,
  TOTAL_LESSONS,
  TOTAL_ROLE_PLAYS,
} from '../data/curriculum';
import { TOTAL_VIDEOS, WEEK_VIDEOS } from '../data/videos';
import { CourseProgressState } from '../types/course';
import { PWAInstallButton } from './PWAInstallButton';
import { ActiveRoute } from './Sidebar';

interface CourseReadmeProps {
  progress: CourseProgressState;
  onNavigate: (next: ActiveRoute) => void;
}

const AT_A_GLANCE_ROWS = [
  {
    resource: 'Course Modules',
    count: `${ALL_WEEKS.length}`,
    details: 'Faithfully adapted in English from RD Station’s complete 01–11 Digital Marketing study plan',
  },
  {
    resource: 'English Lessons',
    count: `${TOTAL_LESSONS}`,
    details: 'Structured readings with inline terminology explainers & side notes (no separate glossary)',
  },
  {
    resource: 'English YouTube Videos',
    count: `${TOTAL_VIDEOS}`,
    details: 'Curated, verified English tutorials replacing the original Portuguese videos inside every module',
  },
  {
    resource: 'Case Studies',
    count: `${TOTAL_CASE_STUDIES}`,
    details: 'Hands-on marketing scenarios spanning RD Station, HubSpot, Semrush, Unbounce, ActiveCampaign, GA4 & AI',
  },
  {
    resource: 'Interactive Role Plays',
    count: `${TOTAL_ROLE_PLAYS}`,
    details: 'Stakeholder conversations on CRO forms, email unsubscribes, Sales SLAs, AI QA, budget & interviews',
  },
  {
    resource: 'Portfolio Assignments',
    count: `${TOTAL_ASSIGNMENTS}`,
    details: 'Deliverables with rubrics and auto-saved drafts exportable as Markdown (.md)',
  },
  {
    resource: 'Interactive Marketing Labs',
    count: '4',
    details: 'Funnel & ROI Simulator, Lead Scoring Builder, Channel Prioritizer (ICE Matrix) & UTM Link Builder',
  },
  {
    resource: 'Final Exam & Certificate',
    count: '1',
    details: 'Graded 12-question assessment (75%+ to pass) unlocking a printable Certificate of Completion',
  },
];

const MODULE_TABS_ROWS = [
  { step: '1', tab: 'Lessons', purpose: 'Comprehensive English lessons with inline terminology explainers and field side notes right beside each concept.' },
  { step: '2', tab: 'Videos', purpose: '3 verified English YouTube videos per module playable inline, with direct YouTube links and watch tracking.' },
  { step: '3', tab: 'Case Study', purpose: 'Realistic Digital Marketing problem statement, metrics, stakeholders, and auto-saved analysis notes.' },
  { step: '4', tab: 'Role Play', purpose: 'Interactive decision-tree practice on real marketing stakeholder pushback (included in 6 modules).' },
  { step: '5', tab: 'Assignment', purpose: 'Portfolio-ready templates with checklist rubrics and auto-saved drafts ready to export as Markdown.' },
];

const LABS_ROWS = [
  { name: 'Funnel & ROI Simulator', description: 'Model ad spend, CPC, landing page CVR, close rate, CPL, CAC, ROAS, and Net ROI live.' },
  { name: 'Lead Scoring Builder', description: 'Toggle Fit & Behavior signals with negative penalties to test MQL routing thresholds.' },
  { name: 'Channel Prioritizer (ICE)', description: 'Score channels on Impact, Confidence, and Ease (1–10) to rank your top 2 acquisition bets.' },
  { name: 'UTM Link Builder', description: 'Generate clean lowercase GA4-ready tracking URLs for LinkedIn, Email, Ads, and WhatsApp.' },
];

const INSTALL_ROWS = [
  { platform: 'Samsung / Android (Chrome)', steps: 'Open the published URL in Chrome, tap Install in the app (or ⋮ menu → Install app / Add to Home screen).' },
  { platform: 'Samsung / Android (Samsung Internet)', steps: 'Tap ≡ menu → Add page to → Home screen (or tap the install icon in the address bar).' },
  { platform: 'iPhone / iPad (Safari)', steps: 'Tap Share → Add to Home Screen → Add.' },
  { platform: 'Desktop (Chrome / Edge)', steps: 'Click the Install icon in the address bar or click Install App in the sidebar.' },
];

export function CourseReadme({ progress, onNavigate }: CourseReadmeProps) {
  const completedLessonsCount = progress.completedLessons.length;
  const nextStep = getNextIncompleteLesson(progress.completedLessons);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0B1620] via-[#0F1F2E] to-[#132B3A] px-6 py-12 text-white lg:px-12 lg:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-emerald-300">
            <TrendingUp className="h-4 w-4 shrink-0" />
            <span>Course Guide &amp; README</span>
            <span aria-hidden="true" className="text-emerald-400/60">·</span>
            <span className="text-slate-300">Original Course: RD Station™</span>
            <span aria-hidden="true" className="text-emerald-400/60">·</span>
            <span className="text-slate-300">English App by Kwame Sarpong™</span>
          </div>

          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-[40px] lg:leading-[1.12]">
            Digital Marketing Academy™ — Complete English Edition
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            Inspired by <strong className="font-semibold text-white">RD Station’s</strong> celebrated Brazilian Portuguese Digital Marketing course (<code className="font-mono text-xs text-emerald-300">university.rdstation.com</code>), rebuilt comprehensively <strong className="font-semibold text-white">in English</strong> for aspiring marketers worldwide. Every module pairs practical lessons, verified English YouTube videos, case studies, interactive labs, portfolio assignments, and a printable Certificate of Completion.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  view: 'week',
                  week: nextStep.week,
                  tab: 'lessons',
                  lessonId: nextStep.lessonId,
                })
              }
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {completedLessonsCount > 0 ? 'Continue Learning' : 'Start Module 1'}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'dashboard' })}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4" />
              Open Dashboard
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'certificate' })}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Award className="h-4 w-4" />
              Exam &amp; Certificate
            </button>
          </div>
        </div>
      </section>

      {/* Jump links */}
      <nav aria-label="Course guide sections" className="border-b border-slate-200 bg-white px-6 py-3.5 lg:px-12">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
          {[
            { label: 'At a Glance', href: '#at-a-glance' },
            { label: 'Inside Each Module', href: '#inside' },
            { label: 'All 11 Modules', href: '#curriculum' },
            { label: 'Interactive Labs', href: '#labs' },
            { label: 'Install on Phone', href: '#install' },
            { label: 'Credits & Trademark', href: '#credits' },
          ].map((link) => (
            <a key={link.href} href={link.href} className="hover:text-emerald-700 whitespace-nowrap shrink-0">
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Document body */}
      <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-12 lg:py-10">
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {/* At a Glance */}
          <section id="at-a-glance" className="scroll-mt-6 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">At a Glance</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Everything inside Digital Marketing Academy™ — free, offline-ready, and zero login required.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3">Resource</th>
                    <th className="px-4 py-3 text-center w-20">Count</th>
                    <th className="px-4 py-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {AT_A_GLANCE_ROWS.map((row) => (
                    <tr key={row.resource} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">{row.resource}</td>
                      <td className="px-4 py-3 text-center font-mono font-semibold tabular-nums text-emerald-700">{row.count}</td>
                      <td className="px-4 py-3 text-slate-600">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5 Tabs Inside Each Module */}
          <section id="inside" className="scroll-mt-6 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Five Tabs Inside Every Module
            </h2>
            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3 text-center w-16">Order</th>
                    <th className="px-4 py-3 w-36">Tab</th>
                    <th className="px-4 py-3">What You Do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {MODULE_TABS_ROWS.map((row) => (
                    <tr key={row.tab} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 text-center font-mono text-xs tabular-nums text-slate-500">{row.step}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">{row.tab}</td>
                      <td className="px-4 py-3 text-slate-600">{row.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Complete 11-Module Curriculum Table */}
          <section id="curriculum" className="scroll-mt-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Complete 11-Module Study Plan (RD Station™ English Edition)
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Click any module row below to jump straight into its lessons, English videos, case study, and assignment.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'dashboard' })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Filterable card view
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3 text-center w-16">Mod</th>
                    <th className="px-4 py-3">Module Title</th>
                    <th className="px-4 py-3">Track</th>
                    <th className="px-4 py-3">Case Study</th>
                    <th className="px-4 py-3 text-center">Lessons</th>
                    <th className="px-4 py-3 text-center">Videos</th>
                    <th className="px-4 py-3 text-center">Role Play</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {ALL_WEEKS.map((week) => (
                    <tr
                      key={week.week}
                      onClick={() => onNavigate({ view: 'week', week: week.week, tab: 'lessons' })}
                      className="cursor-pointer transition-colors hover:bg-emerald-50/50"
                    >
                      <td className="px-4 py-3 text-center font-mono text-xs font-semibold tabular-nums text-slate-700">
                        {String(week.week).padStart(2, '0')}
                      </td>
                      <td className="px-4 py-3 font-semibold text-emerald-800 hover:underline">{week.title}</td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{week.track}</td>
                      <td className="px-4 py-3 font-medium text-slate-800 whitespace-nowrap">{week.primaryCompany}</td>
                      <td className="px-4 py-3 text-center font-mono text-xs tabular-nums text-slate-700">{week.lessons.length}</td>
                      <td className="px-4 py-3 text-center font-mono text-xs tabular-nums text-slate-700">{(WEEK_VIDEOS[week.week] ?? []).length}</td>
                      <td className="px-4 py-3 text-center text-xs font-medium text-slate-700">{week.rolePlay ? 'Yes' : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Interactive Labs & Platforms */}
          <section id="labs" className="scroll-mt-6 grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900">4 Interactive Labs</h2>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'labs' })}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                >
                  Open Labs <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <tbody className="divide-y divide-slate-200">
                    {LABS_ROWS.map((lab) => (
                      <tr key={lab.name}>
                        <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{lab.name}</td>
                        <td className="px-4 py-2.5 text-slate-600 text-xs leading-relaxed">{lab.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Platforms Featured</h2>
              <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <tbody className="divide-y divide-slate-200">
                    {ALL_COMPANIES.map((c) => (
                      <tr key={c.name}>
                        <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{c.name}</td>
                        <td className="px-4 py-2.5 text-slate-600 text-xs">{c.tagline}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Install Guide */}
          <section id="install" className="scroll-mt-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
                  <Smartphone className="h-5 w-5 text-emerald-600" />
                  <span>Install on Your Phone or Desktop</span>
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Works offline after loading once—progress saves locally in your browser with JSON backup/restore in Portfolio Hub.
                </p>
              </div>
              <PWAInstallButton variant="compact" />
            </div>

            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-2.5 w-64">Device &amp; Browser</th>
                    <th className="px-4 py-2.5">Steps</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {INSTALL_ROWS.map((row) => (
                    <tr key={row.platform}>
                      <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{row.platform}</td>
                      <td className="px-4 py-2.5 text-slate-600">{row.steps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Credits, Privacy & CTA */}
          <section id="credits" className="scroll-mt-6 space-y-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span>Original Curriculum Credit &amp; Trademark</span>
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  The original Digital Marketing study plan (<em>Curso de Marketing Digital Gratuito</em>) is curated and trademarked by <strong className="font-semibold text-slate-900">RD Station™</strong> (<a href="https://university.rdstation.com/course/curso-de-marketing-digital-gratuito" target="_blank" rel="noreferrer" className="text-emerald-700 underline">university.rdstation.com</a>). This comprehensive <strong className="font-semibold text-slate-900">English Edition</strong>—including all English lessons, verified English YouTube video curation, case studies, interactive labs, certification quiz, and installable web app—was designed and built by <strong className="font-semibold text-slate-900">Kwame Sarpong™</strong>.
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  All progress, drafts, and certificate details are stored 100% locally on your device. Use Portfolio Hub to export Markdown (.md) or JSON backups.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'portfolio' })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  Portfolio Hub
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'week', week: 1, tab: 'lessons' })}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Start Module 1
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'labs' })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  Labs
                </button>
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
