import test from 'node:test';
import assert from 'node:assert/strict';
import { ECONOMIC_CENTRES_2020, EUROPE_AGE_STRUCTURE, EUROPE_STUDY_SCENARIOS } from './grade7EuropeLearning';
import { getLessonDetailContent } from './lessonData';

test('Europe historical data preserves age totals, percentage-point change and GDP units', () => {
  for (const row of EUROPE_AGE_STRUCTURE) {
    assert.ok(Math.abs(row.young + row.workingAge + row.older - 100) < 1e-9);
  }
  const [before, after] = EUROPE_AGE_STRUCTURE;
  assert.deepEqual([before.year, after.year], [1990, 2020]);
  const change = after.older - before.older;
  assert.ok(Math.abs(change - 6.5) < 1e-9);
  assert.ok(after.young < before.young);
  const age = EUROPE_STUDY_SCENARIOS['geo7-b02'][0];
  assert.match(age.exercise.options[age.exercise.answer], /6,5 points|6,5 điểm phần trăm/i);
  assert.match(age.sourceNote, /1990.*2020.*%/i);
  const eu = ECONOMIC_CENTRES_2020.find(row => row.name === 'EU')!;
  const japan = ECONOMIC_CENTRES_2020.find(row => row.name === 'Nhật Bản')!;
  assert.ok(eu.gdp > japan.gdp);
  assert.ok(eu.perCapita < japan.perCapita);
  const economy = EUROPE_STUDY_SCENARIOS['geo7-b04'].find(item => item.id === 'eu-economy')!;
  assert.equal(economy.comparison?.unit, 'tỉ USD');
  assert.deepEqual(economy.comparison?.rows.map(row => row.value), ECONOMIC_CENTRES_2020.map(row => row.gdp));
  assert.match(economy.sourceNote, /2020/i);
  assert.match(economy.exercise.table!.columns[2], /USD\/năm/i);
});

test('all twelve Europe scenarios have evidence, unambiguous choices and connected lesson sections', () => {
  const ids = new Set<string>();
  for (const [lessonId, scenarios] of Object.entries(EUROPE_STUDY_SCENARIOS)) {
    const lesson = getLessonDetailContent(lessonId)!;
    assert.equal(lesson.grade, 7);
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.ok(lesson.visualLearning?.sectionIds.length);
    for (const scenario of scenarios) {
      assert.ok(!ids.has(scenario.id), scenario.id);
      ids.add(scenario.id);
      const { exercise, comparison } = scenario;
      assert.equal(new Set(exercise.options).size, 4, scenario.id);
      assert.ok(exercise.options[exercise.answer]?.trim(), scenario.id);
      assert.ok(exercise.explanation.length > 60, scenario.id);
      assert.ok(exercise.evidence?.length || exercise.table?.rows.length, scenario.id);
      assert.match(scenario.sourceNote, /Nguồn:/i);
      if (exercise.table) {
        assert.ok(exercise.table.rows.every(row => row.length === exercise.table!.columns.length));
      }
      if (comparison) {
        assert.ok(comparison.rows.every(row => Number.isFinite(row.value) && row.value >= 0));
        assert.ok(Math.max(...comparison.rows.map(row => row.value)) > 0);
      }
    }
  }
  assert.equal(ids.size, 12);
  assert.match(EUROPE_STUDY_SCENARIOS['geo7-b04'].find(item => item.id === 'eu-euro')!.sourceNote, /giả định/i);
});

test('Europe revisions keep textbook hierarchy, the main reading content and the Atlas link', () => {
  const expectedSections = [2, 3, 3, 2];
  for (let index = 1; index <= 4; index++) {
    const lesson = getLessonDetailContent(`geo7-b0${index}`)!;
    const core = lesson.sections.filter(section => !section.isApplication);
    assert.equal(core.length, expectedSections[index - 1]);
    assert.deepEqual(core.map(section => section.id), core.map((_, i) => `geo7-b0${index}-sgk-${i + 1}`));
    assert.equal(lesson.textbookAlignment?.checkedAt, '2026-11-13');
    for (const section of core) {
      assert.ok(section.detailedContent?.paragraphs?.length);
      assert.ok(section.summaryContent?.summaryPoints?.length);
    }
  }
  const nature = getLessonDetailContent('geo7-b01')!;
  assert.deepEqual(nature.relatedAtlasIds, ['G01']);
  assert.equal(nature.sections[1].subsections?.length, 4);
  assert.match(nature.sections[1].subsections![0].paragraphs.join(' '), /(?:phía bắc, trung tâm và )?đông/i);
});
