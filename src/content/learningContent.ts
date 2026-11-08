import grade6 from './grades/grade6.json';
import grade7 from './grades/grade7.json';
import grade8 from './grades/grade8.json';
import grade9 from './grades/grade9.json';
import grade10 from './grades/grade10.json';
import grade11 from './grades/grade11.json';
import grade12 from './grades/grade12.json';
import { GradeNumber } from '../types';
import { GradeLearningContent } from '../types/learning';
export { CONTENT_UPDATED_AT } from './contentIndex';
export const GRADE_LEARNING_CONTENT: Record<GradeNumber, GradeLearningContent> = {
  6: grade6 as GradeLearningContent, 7: grade7 as GradeLearningContent, 8: grade8 as GradeLearningContent,
  9: grade9 as GradeLearningContent, 10: grade10 as GradeLearningContent, 11: grade11 as GradeLearningContent, 12: grade12 as GradeLearningContent,
};
export function getAuthoredLesson(lessonId: string) {
  for (const bank of Object.values(GRADE_LEARNING_CONTENT)) {
    const lesson = bank.lessons.find(item => item.lessonId === lessonId);
    if (lesson) return { lesson, bank };
  }
  return null;
}
