import ids from './visualLearningIndex.json';
const visualIds=new Set(ids);
/** Lightweight availability for catalog badges; full scenes load with the lesson. */
export const hasVisualLesson=(lessonId:string)=>visualIds.has(lessonId);
