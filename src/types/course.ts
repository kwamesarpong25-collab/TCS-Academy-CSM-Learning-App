export type CourseTrack =
  | 'Foundations'
  | 'Attraction'
  | 'Conversion'
  | 'Relationship'
  | 'Revenue'
  | 'Analytics'
  | 'AI & Future'
  | 'Strategy'
  | 'Tools & Stack'
  | 'Certification';

export type CompanyName =
  | 'RD Station'
  | 'HubSpot'
  | 'Semrush'
  | 'Unbounce'
  | 'ActiveCampaign'
  | 'Google Analytics'
  | 'Meta & AI Stack';

export type LabId = 'funnel-roi' | 'lead-scoring' | 'channel-matrix' | 'utm-builder';

export interface InlineTerm {
  term: string;
  definition: string;
  example: string;
  formula?: string;
}

export interface SideNote {
  title: string;
  body: string;
  kind: 'jd-insight' | 'field-tip' | 'warning' | 'playbook';
}

export interface CodeOrPromptBlock {
  label: string;
  language: 'bash' | 'json' | 'sql' | 'http' | 'prompt' | 'yaml' | 'text';
  content: string;
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  codeBlock?: CodeOrPromptBlock;
  steps?: {
    title: string;
    detail: string;
  }[];
}

export interface Lesson {
  id: string;
  title: string;
  readTime: string;
  summary: string;
  sections: LessonSection[];
  keyTakeaways: string[];
  terms: InlineTerm[];
  sideNotes: SideNote[];
  embeddedLab?: LabId;
}

export interface CaseStudy {
  id: string;
  company: CompanyName;
  roleTitle: string;
  title: string;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced' | 'Executive';
  businessModel: string;
  scenario: string[];
  metrics: { label: string; value: string; note?: string }[];
  stakeholders: { name: string; role: string; priority: string; sentiment: string }[];
  jdSkillsTested: string[];
  questions: string[];
  idealApproach: string[];
}

export interface RolePlayChoice {
  label: string;
  quality: 'strong' | 'acceptable' | 'weak';
  responsePreview: string;
  feedback: string;
  customerReaction: string;
}

export interface RolePlayStep {
  id: string;
  speaker: string;
  role: string;
  message: string;
  contextHint: string;
  choices: RolePlayChoice[];
}

export interface RolePlay {
  id: string;
  title: string;
  company: CompanyName;
  persona: string;
  objective: string;
  brief: string;
  steps: RolePlayStep[];
  debriefPoints: string[];
}

export interface Assignment {
  id: string;
  title: string;
  deliverableType: string;
  estimatedTime: string;
  brief: string;
  requirements: string[];
  rubric: string[];
  template: string;
  portfolioTip: string;
}

export type IconKey =
  | 'compass'
  | 'megaphone'
  | 'pen'
  | 'target'
  | 'mail'
  | 'handshake'
  | 'chart'
  | 'bot'
  | 'map'
  | 'layers'
  | 'award';

export interface WeekModule {
  week: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  track: CourseTrack;
  icon: IconKey;
  accentColor: string;
  iconBg: string;
  iconText: string;
  accentHex: string;
  primaryCompany: CompanyName;
  lessons: Lesson[];
  caseStudy: CaseStudy;
  rolePlay?: RolePlay;
  assignment: Assignment;
}

export type AssignmentStatus = 'not_started' | 'in_progress' | 'completed';

export interface AssignmentSubmission {
  status: AssignmentStatus;
  content: string;
  checkedRubric: number[];
  updatedAt: string;
}

export interface CertificateState {
  learnerName: string;
  bestScore: number;
  passed: boolean;
  completedAt?: string;
}

export interface CourseProgressState {
  completedLessons: string[];
  watchedVideos: string[];
  completedCaseStudies: string[];
  caseStudyNotes: Record<string, string>;
  completedRolePlays: string[];
  rolePlayNotes: Record<string, string>;
  assignments: Record<string, AssignmentSubmission>;
  certificate: CertificateState;
  lastVisitedWeek: number;
  lastVisitedLessonId?: string;
}
