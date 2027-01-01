import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  Search,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  ALL_COMPANIES,
  ALL_TRACKS,
  ALL_WEEKS,
  getNextIncompleteLesson,
  TOTAL_ASSIGNMENTS,
  TOTAL_CASE_STUDIES,
  TOTAL_LESSONS,
  TOTAL_ROLE_PLAYS,
} from '../data/curriculum';
import { TOTAL_VIDEOS, WEEK_VIDEOS } from '../data/videos';
import { CompanyName, CourseProgressState, CourseTrack } from '../types/course';
import { ActiveRoute } from './Sidebar';
import { WeekIcon } from './WeekIcon';

interface DashboardProps {
  progress: CourseProgressState;
  completedAssignmentCount: number;
  onNavigate: (next: ActiveRoute) => void;
}

export function Dashboard({
  progress,
  completedAssignmentCount,
  onNavigate,
}: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<CourseTrack | 'All'>('All');
  const [selectedCompany, setSelectedCompany] = useState<CompanyName | 'All'>('All');

  const completedLessonsCount = progress.completedLessons.length;
  const completedRolePlaysCount = progress.completedRolePlays.length;
  const completionPct = TOTAL_LESSONS > 0 ? Math.round((completedLessonsCount / TOTAL_LESSONS) * 100) : 0;

  const nextStep = getNextIncompleteLesson(progress.completedLessons);

  const filteredWeeks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_WEEKS.filter((week) => {
      if (selectedTrack !== 'All' && week.track !== selectedTrack) return false;
      if (selectedCompany !== 'All' && week.primaryCompany !== selectedCompany && week.caseStudy.company !== selectedCompany) {
        return false;
      }
      if (!q) return true;
      const inWeek =
        week.title.toLowerCase().includes(q) ||
        week.subtitle.toLowerCase().includes(q) ||
        week.track.toLowerCase().includes(q) ||
        week.primaryCompany.toLowerCase().includes(q);
      const inLessons = week.lessons.some(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.terms.some((t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q))
      );
      const inCase = week.caseStudy.title.toLowerCase().includes(q);
      return inWeek || inLessons || inCase;
    });
  }, [searchQuery, selectedTrack, selectedCompany]);

  const hasFilters = searchQuery.trim() !== '' || selectedTrack !== 'All' || selectedCompany !== 'All';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Deep slate hero matching the reference aesthetic */}
      <section className="bg-gradient-to-br from-[#0F1322] via-[#171C33] to-[#1D2040] px-6 py-12 text-white lg:px-12 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-300">
            <GraduationCap className="h-4 w-4" />
            <span>17-Week Technical Customer Success Course</span>
          </div>

          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Master Technical & Non-Technical Customer Success
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            A comprehensive, portfolio-driven course built around real-world case studies from top SaaS companies. Learn the lifecycle, metrics, technical integrations, and AI tools that define modern Customer Success.
          </p>

          {/* Progress track */}
          <div className="mt-8 max-w-md">
            <div className="flex items-center justify-between text-xs tabular-nums">
              <span className="text-slate-300">Your progress</span>
              <span className="font-semibold text-indigo-300">{completionPct}% complete</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>

          {/* 4 KPI cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Lessons',
                value: `${completedLessonsCount}/${TOTAL_LESSONS}`,
                icon: BookOpen,
                action: () => onNavigate({ view: 'week', week: nextStep.week, tab: 'lessons', lessonId: nextStep.lessonId }),
              },
              {
                label: 'Case Studies',
                value: `${TOTAL_CASE_STUDIES}`,
                icon: Briefcase,
                action: () => onNavigate({ view: 'week', week: nextStep.week, tab: 'case-study' }),
              },
              {
                label: 'Role Plays',
                value: `${completedRolePlaysCount}/${TOTAL_ROLE_PLAYS}`,
                icon: Users,
                action: () => onNavigate({ view: 'week', week: 2, tab: 'role-play' }),
              },
              {
                label: 'Assignments',
                value: `${completedAssignmentCount}/${TOTAL_ASSIGNMENTS}`,
                icon: TrendingUp,
                action: () => onNavigate({ view: 'portfolio' }),
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <button
                  key={stat.label}
                  type="button"
                  onClick={stat.action}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-5 text-left transition-colors hover:bg-white/[0.08] cursor-pointer"
                >
                  <Icon className="h-4 w-4 text-slate-300" />
                  <p className="mt-3 font-display text-2xl font-bold tabular-nums text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {completedLessonsCount > 0 ? 'Continue Learning' : 'Start Week 1'}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'labs' })}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Interactive Labs
            </button>
          </div>
        </div>
      </section>

      {/* Real-world SaaS company filter strip */}
      <section className="border-b border-slate-200 bg-white px-6 py-5 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mr-2">
            <Building2 className="h-4 w-4" />
            <span>Real-world case studies from</span>
          </div>
          {ALL_COMPANIES.map((company) => {
            const active = selectedCompany === company.name;
            return (
              <button
                key={company.name}
                type="button"
                title={company.tagline}
                onClick={() =>
                  setSelectedCompany(active ? 'All' : company.name)
                }
                className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {company.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Curriculum Grid */}
      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Course Curriculum
            </h2>
            <p className="mt-1 text-sm text-slate-500 tabular-nums">
              {ALL_WEEKS.length} weeks · {TOTAL_LESSONS} lessons · {TOTAL_VIDEOS} videos · {TOTAL_CASE_STUDIES} case studies · {TOTAL_ROLE_PLAYS} role plays · {TOTAL_ASSIGNMENTS} assignments
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lessons, terms, APIs..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Track segmented filter bar */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          {(['All', ...ALL_TRACKS] as const).map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                onClick={() => setSelectedTrack(track)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {track}
              </button>
            );
          })}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedTrack('All');
                setSelectedCompany('All');
              }}
              className="ml-2 text-xs font-medium text-indigo-600 hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Cards grid */}
        {filteredWeeks.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-base font-semibold text-slate-800">No matching modules found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search or switching track/company filters.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWeeks.map((week) => {
              const done = week.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
              const weekPct = Math.round((done / week.lessons.length) * 100);
              const started = done > 0;

              return (
                <button
                  key={week.week}
                  type="button"
                  onClick={() => onNavigate({ view: 'week', week: week.week, tab: 'lessons' })}
                  className={`group flex h-full flex-col rounded-xl border border-slate-200 border-t-[3px] ${week.accentColor} bg-white p-5 text-left transition-all duration-150 hover:border-slate-300 hover:shadow-md cursor-pointer`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${week.iconBg} ${week.iconText}`}>
                      <WeekIcon icon={week.icon} className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      Week {week.week} · {week.primaryCompany}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {week.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {week.subtitle}
                  </p>

                  {/* Clean unboxed inline metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span>{week.lessons.length} lessons</span>
                    <span aria-hidden="true">·</span>
                    <span>{(WEEK_VIDEOS[week.week] ?? []).length} videos</span>
                    <span aria-hidden="true">·</span>
                    <span>Case study</span>
                    {week.rolePlay && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Role play</span>
                      </>
                    )}
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{ width: `${weekPct}%`, backgroundColor: week.accentHex }}
                        />
                      </div>
                      <span className="text-xs font-medium tabular-nums text-slate-500">
                        {done}/{week.lessons.length}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                      <span>{started ? (done === week.lessons.length ? 'Review week' : 'Continue') : 'Start learning'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
