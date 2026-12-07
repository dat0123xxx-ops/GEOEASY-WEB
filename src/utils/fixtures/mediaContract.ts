import revision from './mediaRevision.json';
/** The new illustration/video edit dates only the lessons actually affected by this release. */
export const expectedMediaDate=(lessonId:string)=>revision.updatedLessonIds.includes(lessonId)?revision.date:'2026-12-06';
