import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { GRADE_7_ASIA_VISUALS } from './grade7AsiaLearning';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';
import { getEarthModulesForLesson } from './earthSystems';
import { getLessonLink } from '../features/atlas/maps/G01/g01.lessonLink';
import { resolveG01Preset } from '../features/atlas/maps/G01/g01.presets';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(item => item.lessonId === id)!;
const numeric = (value: string) => Number(value.replaceAll(' ', '').replace(',', '.'));

test('Asia revisions keep textbook anchors and the Asia preset, referring lesson and monsoon target', () => {
  for (const id of ['geo7-b05', 'geo7-b06']) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.deepEqual(lesson.sections.map(section => section.id), [`${id}-sgk-1`, `${id}-sgk-2`, `${id}-application-sgk2`]);
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.equal(lesson.visualLearning, getVisualLesson(id));
    assert.ok(lesson.visualLearning!.sectionIds.every(sectionId => lesson.sections.some(section => section.id === sectionId)));
  }
  assert.equal(getLessonDetailContent('geo7-b05')!.sections[1].subsections!.length, 5);
  assert.equal(getLessonDetailContent('geo7-b06')!.sections[0].subsections!.length, 2);
  const link = getLessonLink('geo7-b05')!;
  assert.equal(link.regionId, 'asia');
  assert.equal(link.presetId, 'asia-physical');
  assert.equal(resolveG01Preset(null, 'geo7-b05', 'geo7-b05').lessonId, 'geo7-b05');
  assert.equal(resolveG01Preset('africa-physical', null, 'geo7-b05').id, 'africa-physical');
  assert.equal(link.lessonId, 'geo7-b05', 'changing map preset must retain the referring lesson metadata');
  const monsoon = getEarthModulesForLesson('geo7-b05').find(item => item.module === 'atmosphere')!;
  assert.equal(monsoon.focus, 'monsoon');
  assert.deepEqual(monsoon.sectionIds, ['geo7-b05-sgk-2']);
});

test('Asia climate case computes annual mean-month ranges including negative temperatures', () => {
  const example = bank.caseStudies.find(item => item.id === 'g7-case-02')!;
  const [a, b] = example.table!.rows;
  const rangeA = Number(a[3]) - Number(a[2]);
  const rangeB = Number(b[3]) - Number(b[2]);
  assert.equal(Number(a[1]) - Number(b[1]), 1350);
  assert.equal(rangeA, 11);
  assert.equal(rangeB, 32);
  assert.equal(example.statements[1].answer, rangeB < rangeA);
  assert.deepEqual(example.statements.map(statement => statement.answer), [true, false, true, false]);
  assert.match(example.passage, /trung bình tháng.*đủ 12 tháng/i);
  assert.match(example.statements[3].explanation, /không có dân số/i);
  assert.match(example.statements[3].explanation, /diện tích cùng phạm vi và năm/i);
});

test('new Asia exercises choose table-derived climate ranges and density rather than population size', () => {
  assert.equal(GRADE_7_ASIA_VISUALS.length, 2);
  for (const visual of GRADE_7_ASIA_VISUALS) {
    const exercise = visual.exercise!;
    assert.equal(new Set(exercise.options).size, 4);
    assert.ok(exercise.table!.rows.every(row => row.length === exercise.table!.columns.length));
    assert.match(visual.syntheticLabel!, /giả định/i);
    assert.equal(getVisualLesson(visual.lessonId)?.reviewStatus, 'in_review');
  }
  const climate = getVisualLesson('geo7-b05')!.exercise!;
  const [p, q] = climate.table!.rows.map(row => numeric(row[3]) - numeric(row[2]));
  assert.equal(p, 18); assert.equal(q, 36);
  const option = climate.options[climate.answer];
  assert.match(option, new RegExp(`Q có biên độ ${q} °C`));
  assert.match(option, new RegExp(`lớn hơn P là ${q - p} °C`));
  const population = getVisualLesson('geo7-b06')!.exercise!;
  const [first, second] = population.table!.rows;
  const densityP = numeric(first[1]) / numeric(first[2]);
  const densityQ = numeric(second[1]) / numeric(second[2]);
  assert.ok(numeric(first[1]) > numeric(second[1]) && densityP < densityQ);
  assert.equal(densityP, 600); assert.equal(densityQ, 2000);
  assert.match(population.options[population.answer], /Q có mật độ 2 000 người\/km².*600 người\/km² của P/i);
  assert.match(population.explanation, /P đông người hơn nhưng Q có mật độ cao hơn/i);
});

test('the main lesson preserves the year and Russian Federation exclusions instead of combining incompatible totals', () => {
  const lesson = authored('geo7-b06');
  const population = lesson.topics[0].subtopics![0];
  assert.match(population.body, /năm 2020.*4 641,1 triệu người.*7 794,8 triệu người/i);
  assert.match(population.body, /không tính dân số Liên bang Nga/i);
  assert.match(population.readingText, /năm 2020.*không tính dân số Liên bang Nga/i);
  const density = lesson.topics[1];
  assert.match(density.readingText, /năm 2020.*150 người\/km²/i);
  assert.match(density.readingText, /(?:không tính cả dân số và diện tích Liên bang Nga|cả dân số và diện tích.*không tính Liên bang Nga)/i);
  assert.match(density.readingText, /không ghép.*44,4 triệu km²/i);
  assert.match(density.readingText, /cùng phạm vi và năm/i);
  assert.match(density.readingText, /cùng (?:định nghĩa|cách thống kê)/i);
  assert.match(authored('geo7-b05').topics[1].subtopics![2].readingText, /mưa còn.*(?:tuỳ|phụ thuộc).*đường đi của gió.*địa hình/i);
  assert.match(authored('geo7-b05').topics[1].subtopics![2].readingText, /khối khí đủ ẩm.*nâng.*sườn đón gió.*mưa có thể/i);
  assert.match(lesson.topics[0].subtopics![1].readingText, /đa dạng.*trong mỗi nước.*cộng đồng và cá nhân/i);
});
