import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Users,
  Video,
} from 'lucide-react';
import {
  ALL_WEEKS,
  getWeekByNumber,
} from '../data/curriculum';
import { WEEK_VIDEOS } from '../data/videos';
import {
  AssignmentStatus,
  CourseProgressState,
} from '../types/course';
import { AssignmentPanel } from './AssignmentPanel';
import { CaseStudyPanel } from './CaseStudyPanel';
import { LessonReader } from './LessonReader';
import { RolePlayPanel } from './RolePlayPanel';
import { ActiveRoute } from './Sidebar';
import { VideosPanel } from './VideosPanel';
import { WeekIcon } from './WeekIcon';

type WeekTab = 'lessons' | 'videos' | 'case-study' | 'role-play' | 'assignment';

interface WeekViewProps {
  weekNumber: number;
  initialTab?: WeekTab;
  initialLessonId?: string;
  progress: CourseProgressState;
  onNavigate: (next: ActiveRoute) => void;
  onToggleLesson: (lessonId: string) => void;
  onToggleVideo: (videoId: string) => void;
  onToggleCaseStudy: (id: string) => void;
  onSaveCaseNotes: (id: string, notes: string) => void;
  onToggleRolePlay: (id: string) => void;
  onSaveRolePlayNotes: (id: string, notes: string) => void;
  onUpdateAssignment: (
    id: string,
    patch: Partial<{ status: AssignmentStatus; content: string; checkedRubric: number[] }>
  ) => void;
  onSetLastVisited: (week: number, lessonId?: string) => void;
}

export function WeekView({
  weekNumber,
  initialTab = 'lessons',
  initialLessonId,
  progress,
  onNavigate,
  onToggleLesson,
  onToggleVideo,
  onToggleCaseStudy,
  onSaveCaseNotes,
  onToggleRolePlay,
  onSaveRolePlayNotes,
  onUpdateAssignment,
  onSetLastVisited,
}: WeekViewProps) {
  const week = getWeekByNumber(weekNumber) ?? ALL_WEEKS[0];
  const [tab, setTab] = useState<WeekTab>(
    initialTab === 'role-play' && !week.rolePlay ? 'lessons' : initialTab
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(
    initialLessonId && week.lessons.some((l) => l.id === initialLessonId)
      ? initialLessonId
      : week.lessons[0].id
  );

  useEffect(() => {
    setTab(initialTab === 'role-play' && !week.rolePlay ? 'lessons' : initialTab);
    if (initialLessonId && week.lessons.some((l) => l.id === initialLessonId)) {
      setActiveLessonId(initialLessonId);
    } else {
      setActiveLessonId(week.lessons[0].id);
    }
    onSetLastVisited(week.week, initialLessonId ?? week.lessons[0].id);
  }, [week.week, initialTab, initialLessonId, week.lessons, week.rolePlay, onSetLastVisited]);

  const weekVideos = WEEK_VIDEOS[week.week] ?? [];
  const watchedWeekVideos = weekVideos.filter((v) => progress.watchedVideos.includes(v.id)).length;
  const doneLessons = week.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
  const caseDone = progress.completedCaseStudies.includes(week.caseStudy.id);
  const rpDone = week.rolePlay ? progress.completedRolePlays.includes(week.rolePlay.id) : false;
  const assignSub = progress.assignments[week.assignment.id];
  const assignDone = assignSub?.status === 'completed';

  const prevWeek = ALL_WEEKS.find((w) => w.week === week.week - 1);
  const nextWeek = ALL_WEEKS.find((w) => w.week === week.week + 1);

  const tabs: { id: WeekTab; label: string; icon: typeof BookOpen; done?: boolean; meta: string }[] = [
    {
      id: 'lessons',
      label: 'Lessons',
      icon: BookOpen,
      done: doneLessons === week.lessons.length,
      meta: `${doneLessons}/${week.lessons.length}`,
    },
    ...(weekVideos.length > 0
      ? [
          {
            id: 'videos' as const,
            label: 'Videos',
            icon: Video,
            done: watchedWeekVideos === weekVideos.length,
            meta: `${watchedWeekVideos}/${weekVideos.length}`,
          },
        ]
      : []),
    {
      id: 'case-study',
      label: 'Case Study',
      icon: Briefcase,
      done: caseDone,
      meta: week.caseStudy.company,
    },
    ...(week.rolePlay
      ? [
          {
            id: 'role-play' as const,
            label: 'Role Play',
            icon: Users,
            done: rpDone,
            meta: rpDone ? 'Done' : 'Interactive',
          },
        ]
      : []),
    {
      id: 'assignment',
      label: 'Assignment',
      icon: ClipboardCheck,
      done: assignDone,
      meta: assignDone ? 'Saved' : 'Portfolio',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Week Header */}
      <header className={`border-b border-slate-200 border-t-[3px] ${week.accentColor} bg-white px-6 py-6 lg:px-10`}>
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'dashboard' })}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All 11 modules
            </button>

            <div className="flex items-center gap-2">
              {prevWeek && (
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'week', week: prevWeek.week, tab: 'lessons' })}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Module {prevWeek.week}
                </button>
              )}
              {nextWeek && (
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'week', week: nextWeek.week, tab: 'lessons' })}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Module {nextWeek.week}
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-start gap-4">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${week.iconBg} ${week.iconText}`}>
              <WeekIcon icon={week.icon} className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500 tabular-nums">
                Module {week.week} · {week.track} · Featuring {week.primaryCompany}
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl">
                {week.title}
              </h1>
              <p className="mt-1 text-sm text-slate-600">{week.subtitle}</p>
            </div>
          </div>

          {/* Tab Bar */}
          <div className="mt-6 flex flex-wrap gap-1.5" role="tablist">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {t.done ? (
                    <CheckCircle2 className={`h-4 w-4 ${active ? 'text-emerald-400' : 'text-emerald-600'}`} />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                  <span>{t.label}</span>
                  <span className={`text-xs font-normal tabular-nums ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                    {t.meta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Active tab body */}
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        {tab === 'lessons' && (
          <LessonReader
            lessons={week.lessons}
            activeLessonId={activeLessonId}
            completedLessons={progress.completedLessons}
            onSelectLesson={(lessonId) => {
              setActiveLessonId(lessonId);
              onSetLastVisited(week.week, lessonId);
            }}
            onToggleComplete={onToggleLesson}
            onGoToCaseStudy={() => setTab('case-study')}
          />
        )}

        {tab === 'videos' && weekVideos.length > 0 && (
          <VideosPanel
            weekNumber={week.week}
            weekTitle={week.title}
            videos={weekVideos}
            watchedVideos={progress.watchedVideos}
            onToggleWatched={onToggleVideo}
          />
        )}

        {tab === 'case-study' && (
          <CaseStudyPanel
            caseStudy={week.caseStudy}
            completed={caseDone}
            notes={progress.caseStudyNotes[week.caseStudy.id] ?? ''}
            onToggleComplete={() => onToggleCaseStudy(week.caseStudy.id)}
            onSaveNotes={(notes) => onSaveCaseNotes(week.caseStudy.id, notes)}
          />
        )}

        {tab === 'role-play' && week.rolePlay && (
          <RolePlayPanel
            rolePlay={week.rolePlay}
            completed={rpDone}
            reflection={progress.rolePlayNotes[week.rolePlay.id] ?? ''}
            onToggleComplete={() => onToggleRolePlay(week.rolePlay!.id)}
            onSaveReflection={(notes) => onSaveRolePlayNotes(week.rolePlay!.id, notes)}
          />
        )}

        {tab === 'assignment' && (
          <AssignmentPanel
            weekNumber={week.week}
            companyName={week.primaryCompany}
            assignment={week.assignment}
            submission={assignSub}
            onUpdate={(patch) => onUpdateAssignment(week.assignment.id, patch)}
          />
        )}
      </div>
    </div>
  );
}
