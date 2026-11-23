import { getLessonById } from '../utils/curriculum';
import { loadGradeLearningContent } from './gradeContentLoader';
import { buildLessonDetailContent } from './lessonBuilder';

export async function loadLessonDetailContent(lessonId: string | undefined) {
  const item = lessonId ? getLessonById(lessonId.toLowerCase()) : null;
  if (!item) return null;
  return buildLessonDetailContent(item.id, await loadGradeLearningContent(item.grade));
}
