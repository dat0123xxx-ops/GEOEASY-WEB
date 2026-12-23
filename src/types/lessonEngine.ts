import { GradeNumber } from './index';
import { TextbookAlignment, StudyGuide, InquiryQuestion, ReadingGroup, QuestionFeedback } from './learning';
import { VisualLessonSpec } from './visualLearning';
import type {LessonIllustration} from './lessonIllustration';
import type {LessonVideo} from './lessonVideo';

export type ContentReviewStatus = 'draft' | 'needs_source' | 'in_review' | 'published';
export type LessonReviewStatus = ContentReviewStatus | 'provisional';

export type SectionContentType = 
  | 'text'
  | 'objectives'
  | 'concept_list'
  | 'key_takeaways'
  | 'simulation_embed'
  | 'activity_group'
  | 'references';

export interface ConceptItem {
  term: string;
  definition: string;
  note?: string;
  keyCharacteristic?: string;
}

export interface DetailedSectionContent {
  paragraphs?: string[];
  readingGroups?: ReadingGroup[];
  concepts?: ConceptItem[];
  keyTakeaways?: string[];
}

export interface SummarySectionContent {
  summaryPoints?: string[];
  quickTable?: {
    headers: string[];
    rows: string[][];
  };
  coreRule?: string;
}

export interface LessonSection {
  id: string;
  order: number;
  title: string;
  contentType: SectionContentType;
  reviewStatus: LessonReviewStatus;
  curriculumSourceNote?: string;
  sourceReferences?: { title: string; url?: string }[];
  unverifiedNotice?: string;
  paragraphs?: string[];
  concepts?: ConceptItem[];
  keyTakeaways?: string[];
  simulationId?: string;
  detailedContent?: DetailedSectionContent;
  summaryContent?: SummarySectionContent;
  subsections?: LessonSubsection[];
  isApplication?: boolean;
  entryQuestion?: InquiryQuestion;
  example?: string;
  reportOutline?: {title:string;sourceIds:string[];pages:string;items:ReportOutlineItem[]};
  illustrations?: LessonIllustration[];
  videos?: LessonVideo[];
}

export interface ReportOutlineItem {title:string;children?:ReportOutlineItem[];}

export interface TextbookBranchHierarchy {
  bodySignature: string;
  sourceIds: string[];
  pages: string;
  parts: {title: string; pointIndices: number[]}[];
}

export interface LessonSubsection {
  title: string;
  paragraphs: string[];
  summaryPoints: string[];
  readingGroups?: ReadingGroup[];
  textbookHierarchy?: TextbookBranchHierarchy;
  outlineRole?: 'editorial';
  illustrations?: LessonIllustration[];
  videos?: LessonVideo[];
}

export type ActivityType = 'multiple_choice' | 'true_false' | 'geo_identification';

export interface ActivityOption {
  id: string;
  label: string;
  text: string;
}

export interface LearningActivity {
  id: string;
  type: ActivityType;
  question: string;
  options?: ActivityOption[];
  correctAnswer: string | boolean;
  explanation: string;
  reviewStatus: ContentReviewStatus;
  verificationSource?: string;
  hint?: string;
  feedback?: QuestionFeedback;
  sectionIds?: string[];
  unverifiedWarning?: string;
}

export interface LessonReference {
  title: string;
  authorOrPublisher: string;
  type: 'textbook' | 'curriculum_doc' | 'atlas' | 'official_standard' | 'learning_reference';
  year?: string;
  note?: string;
  url?: string;
}

export interface LessonDetailContent {
  lessonId: string;
  grade: GradeNumber;
  chapterId: string;
  chapterTitle: string;
  curriculumPath?: string[];
  lessonNumber?: number;
  title: string;
  subtitle?: string;
  objectives: string[];
  sections: LessonSection[];
  relatedSimulationIds?: string[];
  relatedAtlasIds?: string[];
  questionBankIds?: string[];
  activities: LearningActivity[];
  sources: string[];
  references: LessonReference[];
  reviewStatus: LessonReviewStatus;
  publishedAt?: string;
  estimatedMinutes?: number;
  contentUpdatedAt?: string;
  keyTakeaways?: string[];
  textbookAlignment?: TextbookAlignment;
  textbookLinks?: {title: string; url: string}[];
  visualLearning?: VisualLessonSpec;
  studyGuide?:StudyGuide;
  inquiryRevision?:string;
}

export interface StoredLearningProgress {
  version: number;
  openedLessons: Record<string, { lastOpenedAt: number; count: number }>;
  completedSections: Record<string, string[]>;
  quizResults: Record<string, {
    answeredAt: number;
    score: number;
    total: number;
    answers: Record<string, string | boolean>;
    checkedIds?: string[];
  }>;
}
