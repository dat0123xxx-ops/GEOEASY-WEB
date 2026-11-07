export type EducationLevel = 'thcs' | 'thpt';

export type GradeNumber = 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type ReviewStatus = 'draft' | 'pending_review' | 'verified';
export type PublicationStatus = 'draft' | 'in_review' | 'published';
export type ContentStatus = 'draft' | 'review' | 'published';
export type ContentType = 'standard' | 'intro' | 'general_topic';

export interface LessonItem {
  id: string;
  grade: GradeNumber;
  group: string;
  lessonNumber: number | null; // null for intro ("-") and general topics
  title: string;
  source: string;
  reviewStatus: ReviewStatus;
  publicationStatus: PublicationStatus;
  contentStatus: ContentStatus;
  contentType: ContentType;
  simulationId?: string; // leave empty if none verified
  curriculumNote?: string;
  catalogRole?: 'textbook' | 'supplement';
  sourceUrl?: string;
}

export interface ChapterGroup {
  id: string;
  order: number;
  title: string;
  isNeutralGroup?: boolean; // true for Grade 10 neutral lesson list
  isGeneralTopic?: boolean; // true for Grade 7-9 general topics
  lessons: LessonItem[];
}

export interface GradeNoticeConfig {
  shortLabel: string;
  title: string;
  content: string;
}

export interface LessonSummary {
  id: string;
  order: number;
  title: string;
  durationMinutes?: number;
  status: ContentStatus;
  has3DModel?: boolean;
  hasInteractiveMap?: boolean;
}

export interface ChapterSummary {
  id: string;
  order: number;
  title: string;
  description?: string;
  lessons: LessonSummary[];
  status: ContentStatus;
}

export interface GradeCurriculum {
  grade: GradeNumber;
  level: EducationLevel;
  levelTitle: string;
  bookSeries: 'Kết nối tri thức với cuộc sống';
  title: string;
  subtitle: string;
  description: string;
  subjectDomain: string;
  statusNotice: string;
  chapters: ChapterSummary[]; // Kept for backward compatibility
  groups: ChapterGroup[];
  totalLessons: number;
  upcomingHighlights: string[];
}

export type ThemeMode = 'light' | 'dark';
