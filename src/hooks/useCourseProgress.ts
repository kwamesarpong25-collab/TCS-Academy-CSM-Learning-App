import { useCallback, useEffect, useState } from 'react';
import {
  AssignmentStatus,
  AssignmentSubmission,
  CourseProgressState,
} from '../types/course';
import { ALL_WEEKS } from '../data/curriculum';

const STORAGE_KEY = 'tcs_academy_progress_v1';

const DEFAULT_STATE: CourseProgressState = {
  completedLessons: [],
  watchedVideos: [],
  completedCaseStudies: [],
  caseStudyNotes: {},
  completedRolePlays: [],
  rolePlayNotes: {},
  assignments: {},
  lastVisitedWeek: 1,
  lastVisitedLessonId: 'w1-l1',
};

function loadInitialState(): CourseProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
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
      lastVisitedWeek: typeof parsed.lastVisitedWeek === 'number' ? parsed.lastVisitedWeek : 1,
      lastVisitedLessonId: typeof parsed.lastVisitedLessonId === 'string' ? parsed.lastVisitedLessonId : 'w1-l1',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useCourseProgress() {
  const [state, setState] = useState<CourseProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => {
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
    setState((prev) => ({
      ...prev,
      caseStudyNotes: { ...prev.caseStudyNotes, [caseStudyId]: notes },
    }));
  }, []);

  const toggleRolePlayComplete = useCallback((rolePlayId: string) => {
    setState((prev) => {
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
    setState((prev) => ({
      ...prev,
      rolePlayNotes: { ...prev.rolePlayNotes, [rolePlayId]: notes },
    }));
  }, []);

  const updateAssignment = useCallback(
    (
      assignmentId: string,
      patch: Partial<{
        status: AssignmentStatus;
        content: string;
        checkedRubric: number[];
      }>
    ) => {
      setState((prev) => {
        const existing: AssignmentSubmission = prev.assignments[assignmentId] ?? {
          status: 'not_started',
          content: '',
          checkedRubric: [],
          updatedAt: new Date().toISOString(),
        };
        const nextContent = patch.content ?? existing.content;
        let nextStatus = patch.status ?? existing.status;
        if (patch.content !== undefined && !patch.status && nextStatus === 'not_started' && nextContent.trim().length > 0) {
          nextStatus = 'in_progress';
        }
        return {
          ...prev,
          assignments: {
            ...prev.assignments,
            [assignmentId]: {
              status: nextStatus,
              content: nextContent,
              checkedRubric: patch.checkedRubric ?? existing.checkedRubric,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    []
  );

  const setLastVisited = useCallback((week: number, lessonId?: string) => {
    setState((prev) => ({
      ...prev,
      lastVisitedWeek: week,
      lastVisitedLessonId: lessonId ?? prev.lastVisitedLessonId,
    }));
  }, []);

  const importProgressJson = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<CourseProgressState>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'File does not contain valid backup data.' };
      }
      setState({
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        watchedVideos: Array.isArray(parsed.watchedVideos) ? parsed.watchedVideos : [],
        completedCaseStudies: Array.isArray(parsed.completedCaseStudies) ? parsed.completedCaseStudies : [],
        caseStudyNotes: parsed.caseStudyNotes && typeof parsed.caseStudyNotes === 'object' ? parsed.caseStudyNotes : {},
        completedRolePlays: Array.isArray(parsed.completedRolePlays) ? parsed.completedRolePlays : [],
        rolePlayNotes: parsed.rolePlayNotes && typeof parsed.rolePlayNotes === 'object' ? parsed.rolePlayNotes : {},
        assignments: parsed.assignments && typeof parsed.assignments === 'object' ? parsed.assignments : {},
        lastVisitedWeek: typeof parsed.lastVisitedWeek === 'number' ? parsed.lastVisitedWeek : 1,
        lastVisitedLessonId: typeof parsed.lastVisitedLessonId === 'string' ? parsed.lastVisitedLessonId : 'w1-l1',
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const buildPortfolioMarkdown = useCallback(() => {
    const lines: string[] = [
      '# Technical Customer Success Portfolio',
      '',
      `Exported from TCS Academy on ${new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })}`,
      '',
      '---',
      '',
    ];

    let includedCount = 0;
    for (const week of ALL_WEEKS) {
      const sub = state.assignments[week.assignment.id];
      const caseNote = state.caseStudyNotes[week.caseStudy.id];
      const hasContent = (sub?.content?.trim().length ?? 0) > 0 || (caseNote?.trim().length ?? 0) > 0;
      if (!hasContent && sub?.status !== 'completed') continue;

      includedCount += 1;
      lines.push(`## Week ${week.week}: ${week.title} (${week.primaryCompany})`);
      lines.push(`**Deliverable:** ${week.assignment.title} — *${week.assignment.deliverableType}*`);
      lines.push(`**Status:** ${sub?.status === 'completed' ? 'Completed' : 'In Progress'}`);
      lines.push('');

      if (sub?.content?.trim()) {
        lines.push(sub.content.trim());
        lines.push('');
      }

      if (caseNote?.trim()) {
        lines.push(`### Case Study Notes (${week.caseStudy.company})`);
        lines.push(caseNote.trim());
        lines.push('');
      }

      lines.push('---', '');
    }

    if (includedCount === 0) {
      lines.push(
        'No saved assignments yet. Open any week in TCS Academy, complete an assignment or case study note, and re-export your portfolio!'
      );
    }

    return lines.join('\n');
  }, [state]);

  const completedAssignmentCount = Object.values(state.assignments).filter(
    (a) => a.status === 'completed'
  ).length;
  const startedAssignmentCount = Object.values(state.assignments).filter(
    (a) => a.status === 'in_progress' || a.status === 'completed' || a.content.trim().length > 0
  ).length;

  return {
    progress: state,
    completedAssignmentCount,
    startedAssignmentCount,
    toggleLessonComplete,
    toggleVideoWatched,
    toggleCaseStudyComplete,
    saveCaseStudyNotes,
    toggleRolePlayComplete,
    saveRolePlayNotes,
    updateAssignment,
    setLastVisited,
    importProgressJson,
    resetProgress,
    buildPortfolioMarkdown,
  };
}
