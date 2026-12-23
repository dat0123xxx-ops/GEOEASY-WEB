import refinementReview from './contentRefinementV101.json';
import theoryReview from './lessonTheoryReview20261209.json';
import proseReview from './lessonProseReview20261209.json';
import revision from './mediaRevision.json';
import grade6Review from './grade6ReferenceReview20261219.json';
import edusReview from './edusStudentRevision20261221.json';
import questionRevision from './questionFeedbackRevision20261223.json';
/** The new illustration/video edit dates only the lessons actually affected by this release. */
export const expectedMediaDate=(lessonId:string)=>questionRevision.updatedLessonIds.includes(lessonId)?questionRevision.date:edusReview.updatedLessonIds.includes(lessonId)?edusReview.date:grade6Review.updatedLessonIds.includes(lessonId)?grade6Review.date:refinementReview.updatedLessonIds.includes(lessonId)?refinementReview.date:theoryReview.updatedLessonIds.includes(lessonId)?theoryReview.date:proseReview.updatedLessonIds.includes(lessonId)?proseReview.date:revision.updatedLessonIds.includes(lessonId)?revision.date:'2026-12-06';
