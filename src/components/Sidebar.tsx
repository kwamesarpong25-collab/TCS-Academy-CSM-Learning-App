import {
  Award,
  Briefcase,
  FileText,
  FlaskConical,
  LayoutGrid,
  TrendingUp,
  X,
} from 'lucide-react';
import { ALL_WEEKS, TOTAL_LESSONS } from '../data/curriculum';
import { CourseProgressState } from '../types/course';
import { PWAInstallButton } from './PWAInstallButton';
import { WeekIcon } from './WeekIcon';

export type ActiveRoute =
  | { view: 'readme' }
  | { view: 'dashboard' }
  | { view: 'week'; week: number; tab?: 'lessons' | 'videos' | 'case-study' | 'role-play' | 'assignment'; lessonId?: string }
  | { view: 'portfolio' }
  | { view: 'labs' }
  | { view: 'certificate' };

interface SidebarProps {
  route: ActiveRoute;
  progress: CourseProgressState;
  completedAssignmentCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (next: ActiveRoute) => void;
}

export function Sidebar({
  route,
  progress,
  completedAssignmentCount,
  mobileOpen,
  onCloseMobile,
  onNavigate,
}: SidebarProps) {
  const completedCount = progress.completedLessons.length;
  const pct = TOTAL_LESSONS > 0 ? Math.round((completedCount / TOTAL_LESSONS) * 100) : 0;

  const handleSelect = (next: ActiveRoute) => {
    onNavigate(next);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B1620] text-slate-200">
      {/* Brand header */}
      <div className="flex items-center justify-between px-5 py-5">
        <button
          type="button"
          onClick={() => handleSelect({ view: 'readme' })}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold tracking-tight text-white">
              Digital Marketing Academy™
            </p>
            <p className="truncate text-[11px] text-emerald-300/90">RD Station English Edition</p>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Progress block */}
      <div className="border-y border-slate-800/80 px-5 py-4">
        <div className="flex items-center justify-between text-xs tabular-nums">
          <span className="font-medium text-slate-300">Course Progress</span>
          <span className="font-semibold text-emerald-400">{pct}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-400 tabular-nums">
          {completedCount} of {TOTAL_LESSONS} lessons completed
        </p>
      </div>

      {/* Primary utility navigation */}
      <div className="space-y-1 px-3 py-3 border-b border-slate-800/80">
        {[
          {
            label: 'Course Guide',
            icon: FileText,
            active: route.view === 'readme',
            meta: 'README',
            onClick: () => handleSelect({ view: 'readme' }),
          },
          {
            label: 'Course Dashboard',
            icon: LayoutGrid,
            active: route.view === 'dashboard',
            onClick: () => handleSelect({ view: 'dashboard' }),
          },
          {
            label: 'Portfolio Hub',
            icon: Briefcase,
            active: route.view === 'portfolio',
            meta: `${completedAssignmentCount}/${ALL_WEEKS.length}`,
            onClick: () => handleSelect({ view: 'portfolio' }),
          },
          {
            label: 'Interactive Labs',
            icon: FlaskConical,
            active: route.view === 'labs',
            meta: '4 tools',
            onClick: () => handleSelect({ view: 'labs' }),
          },
          {
            label: 'Exam & Certificate',
            icon: Award,
            active: route.view === 'certificate',
            meta: progress.certificate.passed ? 'Earned' : 'Quiz',
            onClick: () => handleSelect({ view: 'certificate' }),
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                item.active
                  ? 'bg-emerald-500/20 text-white'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className={`h-4 w-4 shrink-0 ${item.active ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </span>
              {item.meta && (
                <span className="text-xs font-normal tabular-nums text-slate-400 whitespace-nowrap">
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}
        <div className="pt-1.5">
          <PWAInstallButton variant="sidebar" />
        </div>
      </div>

      {/* 11-Module list */}
      <nav className="sidebar-scroll flex-1 space-y-0.5 overflow-y-auto px-3 py-3" aria-label="Course modules">
        {ALL_WEEKS.map((week) => {
          const weekDone = week.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
          const isActive = route.view === 'week' && route.week === week.week;
          const allDone = weekDone === week.lessons.length;

          return (
            <button
              key={week.week}
              type="button"
              onClick={() => handleSelect({ view: 'week', week: week.week, tab: 'lessons' })}
              className={`group flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : allDone
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-slate-800/90 text-slate-300 group-hover:bg-slate-700'
                }`}
              >
                <WeekIcon icon={week.icon} className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className={`truncate text-sm font-semibold ${isActive ? 'text-white' : 'text-slate-100'}`}>
                  {week.week}. {week.shortTitle}
                </p>
                <p className="truncate text-xs text-slate-400 tabular-nums">
                  {weekDone}/{week.lessons.length} · {week.track}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Trademark & Creator attribution */}
      <div className="border-t border-slate-800/80 px-5 py-3 text-[11px] leading-snug text-slate-400">
        <p className="font-medium text-slate-200">Original Course: RD Station™</p>
        <p className="mt-0.5">English App by Kwame Sarpong™</p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden h-screen w-[285px] shrink-0 border-r border-slate-800 lg:sticky lg:top-0 lg:block">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative h-full w-[290px] max-w-[85vw] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
