import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  LayoutGrid,
  ShieldCheck,
  Smartphone,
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
    resource: 'Curriculum Weeks',
    count: `${ALL_WEEKS.length}`,
    details: 'Structured across 8 tracks from Foundations to Capstone',
  },
  {
    resource: 'Lessons',
    count: `${TOTAL_LESSONS}`,
    details: 'Practical readings with inline terminology explainers & side notes (no separate glossary chapter)',
  },
  {
    resource: 'YouTube Videos',
    count: `${TOTAL_VIDEOS}`,
    details: 'Curated, verified practical videos playable inline inside every week’s Videos tab',
  },
  {
    resource: 'Case Studies',
    count: `${TOTAL_CASE_STUDIES}`,
    details: 'Real-world scenarios inspired by PostHog, HubSpot, Camunda, Canonical, TestGorilla & Teramind',
  },
  {
    resource: 'Role Plays',
    count: `${TOTAL_ROLE_PLAYS}`,
    details: 'Interactive customer conversations (onboarding, de-escalation, handoffs, renewals, interviews & more)',
  },
  {
    resource: 'Portfolio Assignments',
    count: `${TOTAL_ASSIGNMENTS}`,
    details: 'Deliverables with rubrics and auto-saved drafts exportable as Markdown',
  },
  {
    resource: 'Interactive Labs',
    count: '4',
    details: 'Hands-on calculators and sandboxes for health scoring, GRR/NRR math, APIs/webhooks & equity',
  },
];

const MODULE_TABS_ROWS = [
  {
    step: '1',
    tab: 'Lessons',
    purpose: 'In-depth practical lessons with inline terminology explainers and side notes embedded right beside each concept. Mark each lesson complete as you go.',
  },
  {
    step: '2',
    tab: 'Videos',
    purpose: 'Curated YouTube videos matched directly to that week’s topics. Watch inline via a privacy-enhanced player, open directly on YouTube, and track watched videos.',
  },
  {
    step: '3',
    tab: 'Case Study',
    purpose: 'A realistic SaaS company scenario grounded in actual business models and real CS job descriptions, paired with auto-saving notes for your analysis.',
  },
  {
    step: '4',
    tab: 'Role Play',
    purpose: 'Interactive conversation practice (included in 9 weeks) for high-stakes calls like kickoffs, heated de-escalations, Sales-to-CS handoffs, QBR defense, and mock interviews.',
  },
  {
    step: '5',
    tab: 'Assignment',
    purpose: 'A portfolio-ready deliverable with clear instructions, an interactive checklist rubric, status tracking, and an auto-saved draft editor.',
  },
];

const LABS_ROWS = [
  {
    name: 'Health Score Modeler',
    description: 'Build and test weighted customer health scoring models and RAG thresholds.',
  },
  {
    name: 'GRR / NRR Calculator',
    description: 'Stress-test SaaS retention math across starting ARR, churn, contraction, and expansion.',
  },
  {
    name: 'API & Webhook Inspector',
    description: 'Inspect HTTP requests, status codes, headers, and JSON webhook payloads interactively.',
  },
  {
    name: 'Stock Options & Equity',
    description: 'Evaluate startup equity offers, vesting cliffs, dilution, strike price, and exercise risk.',
  },
];

const AUDIENCE_ITEMS = [
  {
    title: 'Aspiring CSMs & Career Switchers',
    detail: 'Breaking into SaaS Customer Success and looking for structured training plus real work samples instead of generic theory.',
  },
  {
    title: 'Current CSMs Moving Into Technical CS',
    detail: 'Transitioning into TCS, Solutions Consulting, or Technical Account Management (TAM) and building hands-on confidence with APIs, webhooks, Linux, PostgreSQL, SOC 2, and AI workflows.',
  },
  {
    title: 'Active Job Seekers',
    detail: 'Interviewing at product-led, enterprise, and technical SaaS companies and preparing concrete case-study answers, QBR artifacts, success plans, and mock-interview stories.',
  },
  {
    title: 'Self-Directed Learners',
    detail: 'Looking for an offline-capable app you can install on your phone and study anywhere without creating an account.',
  },
];

const STEP_BY_STEP_GUIDE = [
  {
    number: '01',
    title: 'Start at Week 1 (or jump to a target skill)',
    detail: 'Open Course Dashboard and click Continue Learning, or pick any week from the sidebar or curriculum table below.',
  },
  {
    number: '02',
    title: 'Watch the Videos first for practical context',
    detail: 'Open the Videos tab inside the week and watch the short curated YouTube tutorials. Click Mark as watched after each one to track progress.',
  },
  {
    number: '03',
    title: 'Read the Lessons with inline explainers',
    detail: 'Switch to the Lessons tab and read each lesson alongside the inline terminology side notes so every SaaS term clicks in real context.',
  },
  {
    number: '04',
    title: 'Practice in the Interactive Labs',
    detail: 'Adjust sliders, formulas, and JSON payloads yourself in the embedded labs or anytime from Interactive Labs in the sidebar.',
  },
  {
    number: '05',
    title: 'Analyze the real-world Case Study',
    detail: 'Read the company scenario and write your diagnostic response and action plan in the auto-saving notes box.',
  },
  {
    number: '06',
    title: 'Run the Role Play',
    detail: 'On the 9 weeks that include role plays, practice answering customer conversations out loud before recording your reflection.',
  },
  {
    number: '07',
    title: 'Complete the Portfolio Assignment',
    detail: 'Draft your deliverable right inside the Assignment editor and tick off each rubric item to verify your work.',
  },
  {
    number: '08',
    title: 'Export & Back Up Your Portfolio',
    detail: 'Visit Portfolio Hub to export your finished work as Markdown (.md) or save a JSON backup to move progress between laptop and phone.',
  },
];

const INSTALL_ROWS = [
  {
    platform: 'Samsung / Android (Chrome)',
    steps: 'Open the app URL in Chrome, tap the Install button in the app (or tap ⋮ menu → Install app / Add to Home screen → Install).',
  },
  {
    platform: 'Samsung / Android (Samsung Internet)',
    steps: 'Open the app URL in Samsung Internet, tap the ≡ menu → Add page to → Home screen (or tap the install icon in the address bar).',
  },
  {
    platform: 'iPhone / iPad (Safari)',
    steps: 'Open the app URL in Safari, tap Share, scroll down, and select Add to Home Screen → Add.',
  },
  {
    platform: 'Desktop (Chrome / Edge)',
    steps: 'Open the app URL in Chrome or Edge and click the Install icon in the address bar, or click Install App in the sidebar.',
  },
];

const TECH_STACK_ROWS = [
  { layer: 'Frontend', stack: 'React 19, TypeScript, Vite 8' },
  { layer: 'Styling', stack: 'Tailwind CSS v4, Lucide Icons' },
  { layer: 'PWA & Offline', stack: 'vite-plugin-pwa (Workbox service worker, auto-update, maskable Android icons)' },
  { layer: 'Persistence', stack: 'Client-side localStorage with Markdown export & JSON backup/restore' },
];

export function CourseReadme({ progress, onNavigate }: CourseReadmeProps) {
  const completedLessonsCount = progress.completedLessons.length;
  const nextStep = getNextIncompleteLesson(progress.completedLessons);

  const jumpLinks = [
    { label: 'At a Glance', href: '#at-a-glance' },
    { label: 'Who It’s For', href: '#who-its-for' },
    { label: 'Inside the App', href: '#inside-the-app' },
    { label: '17-Week Curriculum', href: '#curriculum-table' },
    { label: 'How to Use', href: '#how-to-use' },
    { label: 'Install Guide', href: '#install-guide' },
    { label: 'Privacy', href: '#privacy' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Opening Hero */}
      <section className="bg-gradient-to-br from-[#0F1322] via-[#171C33] to-[#1D2040] px-6 py-12 text-white lg:px-12 lg:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-indigo-300">
            <GraduationCap className="h-4 w-4 shrink-0" />
            <span>Course Overview &amp; README Guide</span>
            <span aria-hidden="true" className="text-indigo-400/60">·</span>
            <span className="text-slate-300">Created by Kwame Sarpong™</span>
          </div>

          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-[40px] lg:leading-[1.12]">
            TCS Academy — Technical Customer Success Mastery
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            A self-paced, portfolio-driven <strong className="font-semibold text-white">17-week Technical Customer Success (CS &amp; TCS) learning platform</strong> and installable Progressive Web App. Built around real-world scenarios from leading SaaS companies, it bridges both the commercial and technical sides of Customer Success so you can learn practically, test concepts in interactive labs, and graduate with a tangible portfolio for interviews.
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
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {completedLessonsCount > 0 ? 'Continue Learning' : 'Start Week 1'}
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ view: 'dashboard' })}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4" />
              Open Course Dashboard
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ view: 'labs' })}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlaskConical className="h-4 w-4" />
              Interactive Labs
            </button>
          </div>
        </div>
      </section>

      {/* Clean section quick-jump strip */}
      <nav
        aria-label="README sections"
        className="border-b border-slate-200 bg-white px-6 py-3.5 lg:px-12"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
          {jumpLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-indigo-600 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* GitHub-style README document surface */}
      <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-12 lg:py-10">
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {/* At a Glance */}
          <section id="at-a-glance" className="scroll-mt-6 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              At a Glance
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Everything bundled inside TCS Academy — ready to study right in your browser or installed on your phone.
            </p>

            <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3">Resource</th>
                    <th className="px-4 py-3 text-center">Count</th>
                    <th className="px-4 py-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {AT_A_GLANCE_ROWS.map((row) => (
                    <tr key={row.resource} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                        {row.resource}
                      </td>
                      <td className="px-4 py-3 text-center font-mono text-sm font-semibold tabular-nums text-indigo-700">
                        {row.count}
                      </td>
                      <td className="px-4 py-3 text-slate-600 leading-relaxed">
                        {row.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Who This App Is For */}
          <section id="who-its-for" className="scroll-mt-6 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Who This App Is For
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {AUDIENCE_ITEMS.map((item) => (
                <div key={item.title} className="border-t border-slate-200 pt-4">
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Everything Inside the App */}
          <section id="inside-the-app" className="scroll-mt-6 space-y-8 p-6 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Everything You Will Find Inside the App
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Every week module follows the same repeatable learning structure so you always know what to watch, read, practice, and build.
              </p>
            </div>

            {/* 5 Tabs Table */}
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Five Tabs Inside Every Week Module
              </h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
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
                        <td className="px-4 py-3 text-center font-mono text-xs tabular-nums text-slate-500">
                          {row.step}
                        </td>
                        <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                          {row.tab}
                        </td>
                        <td className="px-4 py-3 text-slate-600 leading-relaxed">
                          {row.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Companies & Labs side by side on desktop */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Real-World SaaS Companies Featured
                </h3>
                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                        <th className="px-4 py-2.5">Company</th>
                        <th className="px-4 py-2.5">Business Model &amp; Focus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {ALL_COMPANIES.map((company) => (
                        <tr key={company.name} className="hover:bg-slate-50/70">
                          <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                            {company.name}
                          </td>
                          <td className="px-4 py-2.5 text-slate-600">
                            {company.tagline}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    Interactive TCS Labs (4 Tools)
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'labs' })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Labs
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                        <th className="px-4 py-2.5">Lab Tool</th>
                        <th className="px-4 py-2.5">What You Practice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {LABS_ROWS.map((lab) => (
                        <tr key={lab.name} className="hover:bg-slate-50/70">
                          <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                            {lab.name}
                          </td>
                          <td className="px-4 py-2.5 text-slate-600">
                            {lab.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Portfolio Hub */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-t border-slate-200 pt-6">
              <div className="max-w-2xl">
                <h3 className="text-base font-bold text-slate-900">
                  Portfolio Hub &amp; Data Portability
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Every lesson check, watched video, case study note, role-play reflection, and assignment draft auto-saves in your browser. From <strong className="font-semibold text-slate-900">Portfolio Hub</strong>, filter assignments by status, export your finished work as Markdown (<code className="font-mono text-xs text-slate-800">.md</code>), print to PDF, or download/restore full JSON backups between devices.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'portfolio' })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Briefcase className="h-3.5 w-3.5" />
                Open Portfolio Hub
              </button>
            </div>
          </section>

          {/* Complete 17-Week Curriculum Table */}
          <section id="curriculum-table" className="scroll-mt-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Complete 17-Week Curriculum
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Click any week row to jump straight into its lessons, videos, case study, and assignment.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'dashboard' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                View as filterable cards
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3 text-center w-16">Week</th>
                    <th className="px-4 py-3">Module Title</th>
                    <th className="px-4 py-3">Track</th>
                    <th className="px-4 py-3">Featured Company</th>
                    <th className="px-4 py-3 text-center">Lessons</th>
                    <th className="px-4 py-3 text-center">Videos</th>
                    <th className="px-4 py-3 text-center">Role Play</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {ALL_WEEKS.map((week) => {
                    const videoCount = (WEEK_VIDEOS[week.week] ?? []).length;
                    return (
                      <tr
                        key={week.week}
                        onClick={() =>
                          onNavigate({ view: 'week', week: week.week, tab: 'lessons' })
                        }
                        className="cursor-pointer transition-colors hover:bg-indigo-50/50"
                      >
                        <td className="px-4 py-3 text-center font-mono text-xs font-semibold tabular-nums text-slate-700">
                          {week.week}
                        </td>
                        <td className="px-4 py-3 font-semibold text-indigo-700 hover:underline">
                          {week.title}
                        </td>
                        <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                          {week.track}
                        </td>
                        <td className="px-4 py-3 font-medium text-slate-800 whitespace-nowrap">
                          {week.primaryCompany}
                        </td>
                        <td className="px-4 py-3 text-center font-mono text-xs tabular-nums text-slate-700">
                          {week.lessons.length}
                        </td>
                        <td className="px-4 py-3 text-center font-mono text-xs tabular-nums text-slate-700">
                          {videoCount}
                        </td>
                        <td className="px-4 py-3 text-center text-xs font-medium text-slate-700">
                          {week.rolePlay ? 'Yes' : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">Topics covered:</strong> Customer Lifecycle, Onboarding &amp; Kickoff Calls, Setting Expectations, Time-to-First-Value (TTFV), Proactive Engagement, QBRs &amp; EBRs, Health Scoring, Churn Analysis, At-Risk Intervention, De-escalation &amp; Difficult Conversations, Renewals &amp; Expansion, Sales-to-CS Alignment, Storytelling, Executive &amp; Board Communication, CS Metrics &amp; KPIs (NRR, GRR, Churn cohorts), REST APIs &amp; Webhooks, CS Tech Stack (HubSpot, Salesforce, Zendesk, Gainsight), AI Tools &amp; Prompt Engineering workflows, Linux &amp; PostgreSQL troubleshooting, IT Security &amp; SOC 2, Mental Health in Tech, Stock Options &amp; Equity Education, Career Pathing, and Mock Interviews.
            </p>
          </section>

          {/* Step-by-Step Guide */}
          <section id="how-to-use" className="scroll-mt-6 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Step-by-Step Guide: How to Use TCS Academy
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Follow this 8-step workflow on every module to turn theory into practical interview-ready portfolio proof.
            </p>

            <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3 text-center w-16">Step</th>
                    <th className="px-4 py-3 w-64">Action</th>
                    <th className="px-4 py-3">How to Do It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {STEP_BY_STEP_GUIDE.map((step) => (
                    <tr key={step.number} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 text-center font-mono text-xs font-semibold tabular-nums text-indigo-700">
                        {step.number}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        {step.title}
                      </td>
                      <td className="px-4 py-3 text-slate-600 leading-relaxed">
                        {step.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Install Guide */}
          <section id="install-guide" className="scroll-mt-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-slate-900">
                  <Smartphone className="h-5 w-5 text-indigo-600" />
                  <span>How to Install the App</span>
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                  TCS Academy is an installable Progressive Web App (PWA) with custom icons and offline asset caching. Install it once on your Samsung phone, iPhone, or desktop and launch it like a native app.
                </p>
              </div>
              <div className="shrink-0">
                <PWAInstallButton variant="compact" />
              </div>
            </div>

            <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3 w-64">Device &amp; Browser</th>
                    <th className="px-4 py-3">Installation Steps</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {INSTALL_ROWS.map((row) => (
                    <tr key={row.platform} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                        {row.platform}
                      </td>
                      <td className="px-4 py-3 text-slate-600 leading-relaxed">
                        {row.steps}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">Offline note:</strong> All lessons, case studies, role plays, interactive labs, assignments, and saved progress work offline once cached on your device. YouTube videos require an internet connection to stream.
            </p>
          </section>

          {/* Tech Stack & Privacy */}
          <section id="privacy" className="scroll-mt-6 space-y-6 p-6 sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-slate-900">
                Tech Stack
              </h2>
              <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                      <th className="px-4 py-2.5 w-44">Layer</th>
                      <th className="px-4 py-2.5">Technology</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {TECH_STACK_ROWS.map((row) => (
                      <tr key={row.layer}>
                        <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                          {row.layer}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">
                          {row.stack}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4 border-t border-slate-200 pt-6">
              <div className="max-w-2xl">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span>Privacy &amp; Data Storage</span>
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  All learning progress, watched video checkboxes, case study notes, role-play reflections, and assignment drafts are stored <strong className="font-semibold text-slate-900">100% locally on your device</strong> in browser <code className="font-mono text-xs text-slate-800">localStorage</code>. Nothing is sent to an external server. Back up periodically via <strong className="font-semibold text-slate-900">Portfolio Hub → Backup JSON</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'week', week: 1, tab: 'lessons' })}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Begin Week 1
              </button>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Author &amp; Trademark
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                <strong className="font-semibold text-slate-900">TCS Academy™</strong> was designed and built by <strong className="font-semibold text-slate-900">Kwame Sarpong</strong>. © 2026 <strong className="font-semibold text-slate-900">Kwame Sarpong™</strong>. All rights reserved. Please credit Kwame Sarpong when referencing or sharing this project.
              </p>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
