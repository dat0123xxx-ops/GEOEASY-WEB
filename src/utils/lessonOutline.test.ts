import test from 'node:test';
import assert from 'node:assert/strict';
import { getActiveReadingSection, getLessonOutline, getOutlineSectionId } from './lessonOutline';
import { getLessonDetailContent } from '../content/lessonData';
import { getAllLessons } from './curriculum';
import { getEarthModulesForLesson } from '../content/earthSystems';

const original = getLessonDetailContent('geo7-b01')!;

test('lesson outline follows reading order and inserts visual tools once with multiple application sections', () => {
  const main = original.sections.find(section => !section.isApplication)!;
  const application = original.sections.find(section => section.isApplication)!;
  const lesson = { ...original, sections: [application, main, { ...application, id: 'second-application' }], relatedSimulationIds: ['trai-dat-3d'] };
  const snapshot = JSON.stringify(lesson);
  const entries = getLessonOutline(lesson, true);
  assert.deepEqual(entries.map(entry => entry.id), [
    'section-objectives', `section-${main.id}`, 'section-visual-learning', 'section-earth-systems',
    `section-${application.id}`, 'section-second-application', 'section-takeaways',
    'section-simulation', 'section-self-check', 'section-activities', 'section-references',
  ]);
  assert.equal(JSON.stringify(lesson), snapshot);
});

test('outline has no absent tool or activity targets and still exposes visuals without an application', () => {
  const minimal = { ...original, sections: [], visualLearning: undefined, relatedSimulationIds: [], activities: [], keyTakeaways: [], studyGuide: undefined };
  assert.deepEqual(getLessonOutline(minimal, false).map(entry => entry.id), ['section-objectives', 'section-references']);
  const withVisual = getLessonOutline({ ...minimal, visualLearning: original.visualLearning }, true);
  assert.deepEqual(withVisual.map(entry => entry.id), ['section-objectives', 'section-visual-learning', 'section-earth-systems', 'section-references']);
});

test('all 196 lesson outlines preserve section IDs and have unique, conditional navigation targets', () => {
  const lessons = getAllLessons();
  assert.equal(lessons.length, 196);
  for (const item of lessons) {
    const lesson = getLessonDetailContent(item.id)!;
    const earth = getEarthModulesForLesson(item.id).length > 0;
    const entries = getLessonOutline(lesson, earth);
    const ids = entries.map(entry => entry.id);
    assert.equal(new Set(ids).size, ids.length, item.id);
    assert.deepEqual(new Set(entries.flatMap(entry => entry.sectionId ? [entry.sectionId] : [])), new Set(lesson.sections.map(section => section.id)), item.id);
    assert.equal(ids.includes('section-visual-learning'), !!lesson.visualLearning, item.id);
    assert.equal(ids.includes('section-earth-systems'), earth, item.id);
    assert.equal(ids.includes('section-activities'), lesson.activities.length > 0, item.id);
    assert.equal(ids.includes('section-takeaways'), !!lesson.keyTakeaways?.length, item.id);
    assert.equal(ids.includes('section-self-check'), !!lesson.studyGuide, item.id);
  }
});

test('reading position stays on the current long section until the next heading clears the sticky controls', () => {
  const positions = [{ id: 'goals', top: -1800 }, { id: 'long-section', top: -1600 }, { id: 'application', top: 700 }];
  assert.equal(getActiveReadingSection(positions, 160), 'long-section');
  assert.equal(getActiveReadingSection([{ id: 'first', top: 400 }, { id: 'second', top: 800 }], 160), 'first');
  assert.equal(getActiveReadingSection([{ id: 'first', top: -200 }, { id: 'second', top: 160 }], 160), 'second');
  assert.equal(getActiveReadingSection([{ id: 'first', top: 120 }, { id: 'second', top: 180 }], 108), 'first');
  assert.equal(getActiveReadingSection([], 160), null);
  assert.equal(getActiveReadingSection([{ id: 'missing', top: NaN }], 160), null);
});

test('deep links into the Earth model activate its parent without exposing unrelated or unavailable targets', () => {
  const entries = getLessonOutline(original, true);
  assert.equal(getOutlineSectionId('section-earth-model', entries), 'section-earth-systems');
  assert.equal(getOutlineSectionId(`section-${original.sections[0].id}`, entries), `section-${original.sections[0].id}`);
  assert.equal(getOutlineSectionId('section-earth-model', getLessonOutline(original, false)), null);
  assert.equal(getOutlineSectionId('section-unknown', entries), null);
  assert.equal(getOutlineSectionId('', entries), null);
});
