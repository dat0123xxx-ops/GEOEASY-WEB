import type {GradeNumber} from './index';

/** External reference material with an explicit, source-reviewed teaching purpose. */
export interface LessonVideo {
  id: string;
  youtubeId: string;
  title: string;
  channelTitle: string;
  channelUrl: string;
  language: 'en';
  minGrade: GradeNumber;
  publishedAt?: string;
  startSeconds?: number;
  endSeconds?: number;
  reviewedAt: string;
  reviewStatus: 'in_review';
  reviewScope: string;
  summary: string[];
  observationQuestions: string[];
  contextNote: string;
  evidence: {title: string; url: string}[];
}
