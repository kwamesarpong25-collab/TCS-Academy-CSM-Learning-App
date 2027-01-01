import { useCallback, useEffect, useState } from 'react';
import { ALL_WEEKS } from '../data/curriculum';
import { AssignmentStatus, CertificateState, CourseProgressState } from '../types/course';

const STORAGE_KEY = 'dm-academy-progress-v1';

const DEFAULT_CERT: CertificateState = {
  learnerName: '',
  bestScore: 0,
  passed: false,
};

const DEFAULT_STATE: CourseProgressState = {
  completedLessons: [],
  watchedVideos: [],
  completedCaseStudies: [],
  caseStudyNotes: {},
  completedRolePlays: [],
  rolePlayNotes: {},
  assignments: {},
  certificate: DEFAULT_CERT,
  lastVisitedWeek: 1,
  lastVisitedLessonId: 'm1-l1',
};

function loadInitialState(): CourseProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      watchedVideos: Array.isArray(parsed.watchedVideos) ? parsed.watchedVideos : [],
      completedCaseStudies: Array.isArray(parsed.completedCaseStudies) ? parsed.completedCaseStudies : [],
      caseStudyNotes: parsed.caseStudyNotes && typeof parsed.caseStudyNotes === 'object' ? parsed.caseStudyNotes : {},
      completedRolePlays: Array.isArray(parsed.completedRolePlays) ? parsed.completedRolePlays : [],
      rolePlayNotes: parsed.rolePlayNotes && typeof parsed.rolePlayNotes === 'object' ? parsed.rolePlayNotes : {},
      assignments: parsed.assignments && typeof parsed.assignments === 'object' ? parsed.assignments : {},
      certificate:
        parsed.certificate && typeof parsed.certificate === 'object'
          ? {
              learnerName: String(parsed.certificate.learnerName ?? ''),
              bestScore: Number(parsed.certificate.bestScore ?? 0),
              passed: Boolean(parsed.certificate.passed),
              completedAt: parsed.certificate.completedAt,
            }
          : DEFAULT_CERT,
      lastVisitedWeek: typeof parsed.lastVisitedWeek === 'number' ? parsed.lastVisitedWeek : 1,
      lastVisitedLessonId: parsed.lastVisitedLessonId,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const toggleVideoWatched = useCallback((videoId: string) => {
    setProgress((prev) => {
      const exists = prev.watchedVideos.includes(videoId);
      return {
        ...prev,
        watchedVideos: exists
          ? prev.watchedVideos.filter((id) => id !== videoId)
          : [...prev.watchedVideos, videoId],
      };
    });
  }, []);

  const toggleCaseStudyComplete = useCallback((caseStudyId: string) => {
    setProgress((prev) => {
      const exists = prev.completedCaseStudies.includes(caseStudyId);
      return {
        ...prev,
        completedCaseStudies: exists
          ? prev.completedCaseStudies.filter((id) => id !== caseStudyId)
          : [...prev.completedCaseStudies, caseStudyId],
      };
    });
  }, []);

  const saveCaseStudyNotes = useCallback((caseStudyId: string, notes: string) => {
    setProgress((prev) => ({
      ...prev,
      caseStudyNotes: { ...prev.caseStudyNotes, [caseStudyId]: notes },
    }));
  }, []);

  const toggleRolePlayComplete = useCallback((rolePlayId: string) => {
    setProgress((prev) => {
      const exists = prev.completedRolePlays.includes(rolePlayId);
      return {
        ...prev,
        completedRolePlays: exists
          ? prev.completedRolePlays.filter((id) => id !== rolePlayId)
          : [...prev.completedRolePlays, rolePlayId],
      };
    });
  }, []);

  const saveRolePlayNotes = useCallback((rolePlayId: string, notes: string) => {
    setProgress((prev) => ({
      ...prev,
      rolePlayNotes: { ...prev.rolePlayNotes, [rolePlayId]: notes },
    }));
  }, []);

  const updateAssignment = useCallback(
    (
      assignmentId: string,
      patch: Partial<{ status: AssignmentStatus; content: string; checkedRubric: number[] }>
    ) => {
      setProgress((prev) => {
        const current = prev.assignments[assignmentId] ?? {
          status: 'not_started' as AssignmentStatus,
          content: '',
          checkedRubric: [],
          updatedAt: new Date().toISOString(),
        };
        const nextStatus: AssignmentStatus =
          patch.status ??
          (patch.content && patch.content.trim().length > 0 && current.status === 'not_started'
            ? 'in_progress'
            : current.status);
        return {
          ...prev,
          assignments: {
            ...prev.assignments,
            [assignmentId]: {
              ...current,
              ...patch,
              status: nextStatus,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    []
  );

  const updateCertificate = useCallback((patch: Partial<CertificateState>) => {
    setProgress((prev) => ({
      ...prev,
      certificate: {
        ...prev.certificate,
        ...patch,
      },
    }));
  }, []);

  const setLastVisited = useCallback((week: number, lessonId?: string) => {
    setProgress((prev) => ({
      ...prev,
      lastVisitedWeek: week,
      lastVisitedLessonId: lessonId ?? prev.lastVisitedLessonId,
    }));
  }, []);

  const importProgressJson = useCallback((raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Invalid backup file format.' };
      }
      setProgress({
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        watchedVideos: Array.isArray(parsed.watchedVideos) ? parsed.watchedVideos : [],
        completedCaseStudies: Array.isArray(parsed.completedCaseStudies) ? parsed.completedCaseStudies : [],
        caseStudyNotes: parsed.caseStudyNotes && typeof parsed.caseStudyNotes === 'object' ? parsed.caseStudyNotes : {},
        completedRolePlays: Array.isArray(parsed.completedRolePlays) ? parsed.completedRolePlays : [],
        rolePlayNotes: parsed.rolePlayNotes && typeof parsed.rolePlayNotes === 'object' ? parsed.rolePlayNotes : {},
        assignments: parsed.assignments && typeof parsed.assignments === 'object' ? parsed.assignments : {},
        certificate:
          parsed.certificate && typeof parsed.certificate === 'object'
            ? {
                learnerName: String(parsed.certificate.learnerName ?? ''),
                bestScore: Number(parsed.certificate.bestScore ?? 0),
                passed: Boolean(parsed.certificate.passed),
                completedAt: parsed.certificate.completedAt,
              }
            : DEFAULT_CERT,
        lastVisitedWeek: typeof parsed.lastVisitedWeek === 'number' ? parsed.lastVisitedWeek : 1,
        lastVisitedLessonId: parsed.lastVisitedLessonId,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON backup file.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
  }, []);

  const buildPortfolioMarkdown = useCallback(() => {
    const lines: string[] = [
      '# Digital Marketing Mastery Portfolio',
      '',
      `Exported: ${new Date().toLocaleDateString()}`,
      `Completed Lessons: ${progress.completedLessons.length}`,
      `Original Curriculum: RD Station™ · English Edition built by Kwame Sarpong™`,
      '',
      '---',
      '',
    ];

    ALL_WEEKS.forEach((week) => {
      const sub = progress.assignments[week.assignment.id];
      const caseNote = progress.caseStudyNotes[week.caseStudy.id];
      if (!sub?.content?.trim() && !caseNote?.trim()) return;

      lines.push(`## Module ${week.week}: ${week.title} (${week.primaryCompany})`);
      lines.push('');
      if (sub?.content?.trim()) {
        lines.push(`### Assignment: ${week.assignment.title}`);
        lines.push(`Status: ${sub.status.replace('_', ' ')}`);
        lines.push('');
        lines.push(sub.content.trim());
        lines.push('');
      }
      if (caseNote?.trim()) {
        lines.push(`### Case Study Notes: ${week.caseStudy.title}`);
        lines.push('');
        lines.push(caseNote.trim());
        lines.push('');
      }
      lines.push('---');
      lines.push('');
    });

    return lines.join('\n');
  }, [progress]);

  const completedAssignmentCount = ALL_WEEKS.filter(
    (w) => progress.assignments[w.assignment.id]?.status === 'completed'
  ).length;

  const startedAssignmentCount = ALL_WEEKS.filter((w) => {
    const sub = progress.assignments[w.assignment.id];
    return sub && (sub.status === 'in_progress' || sub.status === 'completed' || sub.content.trim().length > 0);
  }).length;

  return {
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
  };
}
