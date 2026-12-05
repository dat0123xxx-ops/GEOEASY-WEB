import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { GRADE_7_AFRICA_VISUALS } from './grade7AfricaLearning';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';
import { getLessonLink } from '../features/atlas/maps/G01/g01.lessonLink';
import { resolveG01Preset } from '../features/atlas/maps/G01/g01.presets';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(item => item.lessonId === id)!;
const number = (text: string) => Number(text.replaceAll(' ', '').replace(',', '.'));

test('Africa revisions keep student outline IDs and the referring lesson on the Africa map preset', () => {
  for (const [id, sections] of [['geo7-b09', 3], ['geo7-b10', 2]] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.map(s => s.id), [
      ...Array.from({ length: sections }, (_, i) => `${id}-sgk-${i + 1}`), `${id}-application-sgk2`,
    ]);
    assert.equal(lesson.visualLearning, getVisualLesson(id));
    assert.ok(lesson.visualLearning!.sectionIds.every(id => lesson.sections.some(s => s.id === id)));
  }
  assert.deepEqual(authored('geo7-b09').topics[1].subtopics!.map(s => s.title), [
    'a) Địa hình và khoáng sản', 'b) Khí hậu', 'c) Sông, hồ', 'd) Các môi trường tự nhiên',
  ]);
  assert.equal(authored('geo7-b10').topics[0].subtopics!.length, 3);
  const link = getLessonLink('geo7-b09')!;
  assert.equal(link.regionId, 'africa'); assert.equal(link.presetId, 'africa-physical');
  assert.equal(resolveG01Preset(null, 'geo7-b09', 'geo7-b09').id, 'africa-physical');
  assert.equal(resolveG01Preset('asia-physical', null, 'geo7-b09').id, 'asia-physical');
  assert.equal(link.lessonId, 'geo7-b09');
});

test('the main lesson retains climate versus environment, dryland limits and historical population scope', () => {
  const nine = authored('geo7-b09');
  assert.match(nine.topics[1].subtopics![1].readingText, /xích đạo.*cận xích đạo.*nhiệt đới.*cận nhiệt/i);
  assert.match(nine.topics[1].subtopics![3].readingText, /Nhiệt đới.*mùa mưa.*mùa khô.*xa van/i);
  assert.match(nine.topics[2].readingText, /vùng đất khô.*Hoang mạc tự nhiên khác (?:với )?hoang mạc hoá.*hạn hán.*chưa đủ/i);
  assert.match(nine.topics[2].readingText, /một đợt hạn hán chưa đủ/i);
  const population = authored('geo7-b10').topics[0].subtopics![0];
  assert.match(population.readingText, /2020.*1 340 triệu.*2015–2020.*2,54%.*1,09%/i);
  assert.match(population.readingText, /2015–2020.*2,54%.*1,09%/i);
  assert.match(population.readingText, /(?:số sinh trừ số chết|chênh lệch giữa số sinh và số chết).*chưa tính.*di cư/i);
  assert.match(population.readingText, /tỉ suất sinh.*tỉ suất tử.*cùng.*‰\/năm.*(?:lấy hiệu|trừ).*chia (?:cho )?10.*%/i);
  assert.match(authored('geo7-b10').topics[1].readingText, /Ai Cập.*mở rộng.*Mê-rô-ê/i);
});

test('Africa exercises use table-derived rainfall differences and per-mille to percent conversion', () => {
  assert.equal(GRADE_7_AFRICA_VISUALS.length, 2);
  for (const visual of GRADE_7_AFRICA_VISUALS) {
    assert.equal(new Set(visual.exercise!.options).size, 4);
    assert.ok(visual.exercise!.table!.rows.every(row => row.length === visual.exercise!.table!.columns.length));
    assert.equal(getVisualLesson(visual.lessonId)?.reviewStatus, 'in_review');
    assert.match(visual.syntheticLabel!, /giả định/i);
  }
  const rain = getVisualLesson('geo7-b09')!.exercise!;
  const [p, q] = rain.table!.rows;
  assert.equal(number(p[2]) - number(q[2]), 1680);
  assert.equal(number(q[3]), 0); assert.ok(number(q[2]) > 0);
  assert.match(rain.options[rain.answer], /1 680 mm.*chưa đủ/i);
  const population = getVisualLesson('geo7-b10')!.exercise!;
  const rates = population.table!.rows.map(row => (number(row[1]) - number(row[2])) / 10);
  assert.deepEqual(rates, [2.8, 1.5]);
  const answer = population.options[population.answer];
  assert.match(answer, /2,8%.*1,5%.*chưa tính di cư/i);
  assert.match(population.explanation, /10‰ bằng 1%/i);
  assert.match(population.explanation, /không tự chứng minh.*thiếu lương thực/i);
});

test('savanna model includes the exact100mm boundary and all12months without inferring herd capacity', () => {
  const example = bank.caseStudies.find(item => item.id === 'g7-case-03')!;
  assert.deepEqual(example.lessonIds, ['geo7-b09', 'geo7-b11']);
  const rain = example.table!.rows[0].slice(1).map(Number);
  assert.equal(rain.length, 12);
  assert.equal(rain.reduce((sum, v) => sum + v, 0), 1010);
  assert.deepEqual(rain.flatMap((v, i) => v >= 100 ? [i + 1] : []), [5, 6, 7, 8, 9]);
  assert.equal(rain.indexOf(Math.max(...rain)) + 1, 7);
  assert.deepEqual(example.statements.map(s => s.answer), [true, true, false, false]);
  assert.match(example.passage, /Quy ước riêng.*không phải ngưỡng phân loại khí hậu/i);
  assert.match(example.statements[0].explanation, /bằng đúng 100 mm vẫn được tính/i);
  assert.match(example.statements[3].explanation, /Chưa đủ dữ kiện.*đồng cỏ.*nhu cầu vật nuôi/i);
});
