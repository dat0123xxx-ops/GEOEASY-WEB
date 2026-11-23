import type { GradeNumber } from '../types';
import type { GradeLearningContent } from '../types/learning';

const loaders = {
  6: () => import('./grades/grade6.json'),
  7: () => import('./grades/grade7.json'),
  8: () => import('./grades/grade8.json'),
  9: () => import('./grades/grade9.json'),
  10: () => import('./grades/grade10.json'),
  11: () => import('./grades/grade11.json'),
  12: () => import('./grades/grade12.json'),
};
const pending = new Map<GradeNumber, Promise<GradeLearningContent>>();

export function loadGradeLearningContent(grade: GradeNumber): Promise<GradeLearningContent> {
  if (!loaders[grade]) return Promise.reject(new Error('Khối lớp không hợp lệ.'));
  let request = pending.get(grade);
  if (!request) {
    request = loaders[grade]().then(module => module.default as GradeLearningContent).catch(error => {
      pending.delete(grade);
      throw error;
    });
    pending.set(grade, request);
  }
  return request;
}
