import baseline from './lessonApprovalBaseline.json';
import type { AuthoredLesson } from '../types/learning';

export const LESSON_APPROVAL_DATE = baseline.date;
const approvedRevisions: Readonly<Record<string, string>> = baseline.revisions;

// The snapshot covers lesson text and its source references, apart from quizzes and visuals.
export function lessonRevision(lesson: AuthoredLesson): string {
  const content = JSON.stringify(lesson);
  let hash = 2166136261;
  for (let index = 0; index < content.length; index++) {
    hash = Math.imul(hash ^ content.charCodeAt(index), 16777619);
  }
  return `${content.length}:${(hash >>> 0).toString(16).padStart(8, '0')}`;
}

export function getLessonReviewStatus(lesson: AuthoredLesson): 'provisional' | 'in_review' {
  return approvedRevisions[lesson.lessonId] === lessonRevision(lesson) ? 'provisional' : 'in_review';
}
