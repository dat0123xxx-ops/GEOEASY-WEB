import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonDetailContent, PILOT_LESSON_GEO6_B01 } from './lessonData';

test('getLessonDetailContent returns pilot lesson for geo6-b01 with complete structures', () => {
  const lesson = getLessonDetailContent('geo6-b01');
  assert.ok(lesson);
  assert.equal(lesson.lessonId, 'geo6-b01');
  assert.equal(lesson.grade, 6);
  assert.equal(lesson.title, 'Hệ thống kinh, vĩ tuyến. Tọa độ địa lí');
  assert.equal(lesson.reviewStatus, 'in_review');

  // Verify objectives
  assert.ok(lesson.objectives.length >= 3);

  // Verify sections
  assert.equal(lesson.sections.length, 3);
  assert.equal(lesson.sections[0].id, 'sec-kinh-vi-tuyen');
  assert.ok(lesson.sections[0].concepts && lesson.sections[0].concepts.length >= 4);
  assert.equal(lesson.sections[1].id, 'sec-toa-do-dia-li');
  assert.equal(lesson.sections[2].id, 'sec-kham-pha-3d');
  assert.equal(lesson.sections[2].simulationId, 'trai-dat-3d');

  // Verify 3 learning activities
  assert.equal(lesson.activities.length, 3);
  const types = lesson.activities.map((a) => a.type);
  assert.ok(types.includes('multiple_choice'));
  assert.ok(types.includes('true_false'));
  assert.ok(types.includes('geo_identification'));

  for (const act of lesson.activities) {
    assert.ok(act.question.length > 0);
    assert.ok(act.explanation.length > 0);
    assert.ok(act.reviewStatus === 'in_review' || act.reviewStatus === 'published');
    assert.ok(act.verificationSource);
  }

  // Verify references
  assert.ok(lesson.references.length >= 2);
  assert.ok(lesson.sources.length >= 2);
});

test('getLessonDetailContent creates un-fabricated scaffold for other lessons with needs_source status', () => {
  const lesson10 = getLessonDetailContent('geo10-b01');
  assert.ok(lesson10);
  assert.equal(lesson10.lessonId, 'geo10-b01');
  assert.equal(lesson10.grade, 10);
  assert.equal(lesson10.title, 'Môn Địa lí với định hướng nghề nghiệp');
  assert.equal(lesson10.reviewStatus, 'needs_source');
  assert.ok(lesson10.sections[0].unverifiedNotice?.includes('biên soạn'));

  const lesson11 = getLessonDetailContent('geo11-b01');
  assert.ok(lesson11);
  assert.equal(lesson11.grade, 11);
  assert.equal(lesson11.reviewStatus, 'needs_source');

  const lesson12 = getLessonDetailContent('geo12-b01');
  assert.ok(lesson12);
  assert.equal(lesson12.grade, 12);
  assert.equal(lesson12.reviewStatus, 'needs_source');
});

test('getLessonDetailContent returns null for non-existent lessons', () => {
  assert.equal(getLessonDetailContent('non-existent-lesson'), null);
  assert.equal(getLessonDetailContent(undefined), null);
  assert.equal(getLessonDetailContent(''), null);
});
