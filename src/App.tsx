import { useState } from 'react';
import { Menu, TrendingUp } from 'lucide-react';
import { CertificateView } from './components/CertificateView';
import { CourseReadme } from './components/CourseReadme';
import { Dashboard } from './components/Dashboard';
import { LabsHub } from './components/InteractiveLabs';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PortfolioHub } from './components/PortfolioHub';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ActiveRoute, Sidebar } from './components/Sidebar';
import { WeekView } from './components/WeekView';
import { useCourseProgress } from './hooks/useCourseProgress';

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>({ view: 'readme' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    progress,
    completedAssignmentCount,
    startedAssignmentCount,
    toggleLessonComplete,
    toggleVideoWatched,
    toggleCaseStudyComplete,
    saveCaseStudyNotes,
    toggleRolePlayComplete,
    saveRolePlayNotes,
    updateAssignment,
    updateCertificate,
    setLastVisited,
    importProgressJson,
    resetProgress,
    buildPortfolioMarkdown,
  } = useCourseProgress();

  const handleNavigate = (next: ActiveRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        route={route}
        progress={progress}
        completedAssignmentCount={completedAssignmentCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-800 bg-[#0B1620] px-4 text-white lg:hidden">
          <button
            type="button"
            onClick={() => handleNavigate({ view: 'readme' })}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap">
              Digital Marketing Academy™
            </span>
          </button>
          <div className="flex items-center gap-2">
            <PWAInstallButton variant="compact" />
            <button
              type="button"
              aria-label="Open course menu"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </header>

        <main className="flex-1 min-w-0">
          {route.view === 'readme' && (
            <CourseReadme progress={progress} onNavigate={handleNavigate} />
          )}

          {route.view === 'dashboard' && (
            <Dashboard
              progress={progress}
              completedAssignmentCount={completedAssignmentCount}
              onNavigate={handleNavigate}
            />
          )}

          {route.view === 'week' && (
            <WeekView
              weekNumber={route.week}
              initialTab={route.tab}
              initialLessonId={route.lessonId}
              progress={progress}
              onNavigate={handleNavigate}
              onToggleLesson={toggleLessonComplete}
              onToggleVideo={toggleVideoWatched}
              onToggleCaseStudy={toggleCaseStudyComplete}
              onSaveCaseNotes={saveCaseStudyNotes}
              onToggleRolePlay={toggleRolePlayComplete}
              onSaveRolePlayNotes={saveRolePlayNotes}
              onUpdateAssignment={updateAssignment}
              onSetLastVisited={setLastVisited}
            />
          )}

          {route.view === 'portfolio' && (
            <PortfolioHub
              progress={progress}
              completedAssignmentCount={completedAssignmentCount}
              startedAssignmentCount={startedAssignmentCount}
              onNavigate={handleNavigate}
              onBuildPortfolioMarkdown={buildPortfolioMarkdown}
              onImportJson={importProgressJson}
              onResetAll={resetProgress}
            />
          )}

          {route.view === 'labs' && <LabsHub />}

          {route.view === 'certificate' && (
            <CertificateView
              progress={progress}
              completedAssignmentCount={completedAssignmentCount}
              onUpdateCertificate={updateCertificate}
            />
          )}
        </main>

        <footer className="no-print border-t border-slate-200 bg-white px-6 py-5 text-xs text-slate-500 lg:px-12">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
            <p className="font-medium text-slate-700">
              Digital Marketing Academy™ · Original Curriculum by RD Station™
            </p>
            <p>English Edition built by Kwame Sarpong™ · © 2026</p>
          </div>
        </footer>
      </div>
      <OfflineIndicator />
    </div>
  );
}
