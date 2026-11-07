import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getStoredProgress,
  saveStoredProgress,
  markLessonOpened,
  toggleSectionCompleted,
  isSectionCompleted,
  getCompletedSectionsForLesson,
  calculateLessonProgressPercentage,
  saveQuizResult,
  getSavedQuizResult,
  resetLessonProgress
} from './learningProgress';

test('learningProgress starts with default empty structure', () => {
  const p = getStoredProgress();
  assert.equal(p.version, 1);
  assert.ok(typeof p.openedLessons === 'object');
  assert.ok(typeof p.completedSections === 'object');
  assert.ok(typeof p.quizResults === 'object');
});

test('markLessonOpened increments counter and records timestamp', () => {
  markLessonOpened('geo6-b01');
  const p1 = getStoredProgress();
  assert.ok(p1.openedLessons['geo6-b01']);
  assert.equal(p1.openedLessons['geo6-b01'].count, 1);
  assert.ok(p1.openedLessons['geo6-b01'].lastOpenedAt > 0);

  markLessonOpened('geo6-b01');
  const p2 = getStoredProgress();
  assert.equal(p2.openedLessons['geo6-b01'].count, 2);
});

test('toggleSectionCompleted marks and unmarks sections accurately', () => {
  const lessonId = 'geo6-b01';
  const sec1 = 'sec-kinh-vi-tuyen';
  const sec2 = 'sec-toa-do-dia-li';

  assert.equal(isSectionCompleted(lessonId, sec1), false);
  
  // Mark sec1 completed
  const nowCompleted = toggleSectionCompleted(lessonId, sec1);
  assert.equal(nowCompleted, true);
  assert.equal(isSectionCompleted(lessonId, sec1), true);
  assert.deepEqual(getCompletedSectionsForLesson(lessonId), [sec1]);

  // Mark sec2 completed
  toggleSectionCompleted(lessonId, sec2);
  assert.equal(isSectionCompleted(lessonId, sec2), true);
  assert.equal(calculateLessonProgressPercentage(lessonId, 2), 100);
  assert.equal(calculateLessonProgressPercentage(lessonId, 4), 50);

  // Toggle sec1 off
  const toggledOff = toggleSectionCompleted(lessonId, sec1);
  assert.equal(toggledOff, false);
  assert.equal(isSectionCompleted(lessonId, sec1), false);
  assert.equal(isSectionCompleted(lessonId, sec2), true);
});

test('saveQuizResult persists answers and score', () => {
  const lessonId = 'geo6-b01';
  saveQuizResult(lessonId, 3, 3, { q1: 'A', q2: false, q3: 'B' });

  const result = getSavedQuizResult(lessonId);
  assert.ok(result);
  assert.equal(result.score, 3);
  assert.equal(result.total, 3);
  assert.equal(result.answers['q1'], 'A');
  assert.equal(result.answers['q2'], false);
});

test('resetLessonProgress cleans up completed sections and quiz results', () => {
  const lessonId = 'geo6-b01';
  resetLessonProgress(lessonId);

  assert.equal(getCompletedSectionsForLesson(lessonId).length, 0);
  assert.equal(getSavedQuizResult(lessonId), undefined);
});

test('tentative answers are restored separately from checked questions and resets persist', () => {
  saveQuizResult('draft-test', 1, 2, {q1:'A',q2:'B'}, ['q1']);
  assert.deepEqual(getSavedQuizResult('draft-test')?.checkedIds,['q1']);
  saveQuizResult('draft-test',0,2,{q2:'B'},[]);
  assert.deepEqual(getSavedQuizResult('draft-test')?.checkedIds,[]);
  assert.equal(getSavedQuizResult('draft-test')?.answers.q1,undefined);
});
