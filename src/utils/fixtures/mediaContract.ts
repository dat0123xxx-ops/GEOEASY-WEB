import refinementReview from './contentRefinementV101.json';
import theoryReview from './lessonTheoryReview20261209.json';
import proseReview from './lessonProseReview20261209.json';
import revision from './mediaRevision.json';
/** The new illustration/video edit dates only the lessons actually affected by this release. */
export const expectedMediaDate=(lessonId:string)=>refinementReview.updatedLessonIds.includes(lessonId)?refinementReview.date:theoryReview.updatedLessonIds.includes(lessonId)?theoryReview.date:proseReview.updatedLessonIds.includes(lessonId)?proseReview.date:revision.updatedLessonIds.includes(lessonId)?revision.date:'2026-12-06';
