import { CompanyName, CourseTrack, WeekModule } from '../types/course';
import { weeksPart1 } from './weeksPart1';
import { weeksPart2 } from './weeksPart2';
import { weeksPart3 } from './weeksPart3';

export const ALL_WEEKS: WeekModule[] = [...weeksPart1, ...weeksPart2, ...weeksPart3];

export const ALL_TRACKS: CourseTrack[] = [
  'Foundations',
  'Attraction',
  'Conversion',
  'Relationship',
  'Revenue',
  'Analytics',
  'AI & Future',
  'Strategy',
  'Tools & Stack',
  'Certification',
];

export const ALL_COMPANIES: { name: CompanyName; tagline: string }[] = [
  { name: 'RD Station', tagline: 'Original Curriculum Curator · Marketing & CRM' },
  { name: 'HubSpot', tagline: 'Inbound Content & Marketing Hub' },
  { name: 'Semrush', tagline: 'SEO, Backlinks & Channel Research' },
  { name: 'Unbounce', tagline: 'Landing Pages & CRO' },
  { name: 'ActiveCampaign', tagline: 'Email & Multi-Channel Automation' },
  { name: 'Google Analytics', tagline: 'GA4 Attribution & Funnel KPIs' },
  { name: 'Meta & AI Stack', tagline: 'Paid Social, WhatsApp & AI Agents' },
];

export const TOTAL_LESSONS = ALL_WEEKS.reduce((sum, w) => sum + w.lessons.length, 0);
export const TOTAL_CASE_STUDIES = ALL_WEEKS.length;
export const TOTAL_ROLE_PLAYS = ALL_WEEKS.filter((w) => Boolean(w.rolePlay)).length;
export const TOTAL_ASSIGNMENTS = ALL_WEEKS.length;

export function getWeekByNumber(weekNum: number): WeekModule | undefined {
  return ALL_WEEKS.find((w) => w.week === weekNum);
}

export function getNextIncompleteLesson(completedLessons: string[]): {
  week: number;
  lessonId: string;
} {
  for (const week of ALL_WEEKS) {
    for (const lesson of week.lessons) {
      if (!completedLessons.includes(lesson.id)) {
        return { week: week.week, lessonId: lesson.id };
      }
    }
  }
  return { week: ALL_WEEKS[0].week, lessonId: ALL_WEEKS[0].lessons[0].id };
}
