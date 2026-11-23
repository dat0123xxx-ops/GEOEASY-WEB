import { GRADE_LEARNING_CONTENT } from './learningContent';
import { buildLessonDetailContent } from './lessonBuilder';
import { getLessonById } from '../utils/curriculum';

// Synchronous facade for offline audits/tests; browser routes use lessonLoader.
export function getLessonDetailContent(lessonId: string | undefined) {
  const item = lessonId ? getLessonById(lessonId.toLowerCase()) : null;
  return item ? buildLessonDetailContent(item.id, GRADE_LEARNING_CONTENT[item.grade]) : null;
}
export const PILOT_LESSON_GEO6_B01 = getLessonDetailContent('geo6-b01')!;
