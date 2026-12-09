import assert from 'node:assert/strict';
import test from 'node:test';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[9];

test('lower positive population growth still increases the population and is not a demographic structure', () => {
  const spec = getVisualLesson('geo9-b01')!, q = spec.exercise!, rows = q.table!.rows;
  const previous = Number(rows[1][1]), next = Number(rows[2][1]);
  assert.equal(next - previous, 505);
  assert.equal((next - previous) / previous * 100, .5);
  assert.match(q.options[q.answer], /1%.*0,5%.*tăng 505/);
  const text = bank.lessons.find(l => l.lessonId === 'geo9-b01')!.topics[1].subtopics![1].readingText;
  assert.match(text, /96,4.*1999.*99,6.*2024/);
  assert.match(text, /khác.*tỉ số giới tính khi sinh/);
});

test('unemployment exercise excludes outside-labour-force respondents from the denominator', () => {
  const spec = getVisualLesson('geo9-b03')!, q = spec.exercise!, rows = q.table!.rows;
  const employed = Number(rows[0][1]), unemployed = Number(rows[1][1]), outside = Number(rows[2][1]);
  assert.equal(employed + unemployed + outside, 1200);
  assert.equal(unemployed / (employed + unemployed) * 100, 5);
  assert.notEqual(unemployed / (employed + unemployed + outside) * 100, 5);
  assert.match(spec.syntheticLabel!, /tìm việc và sẵn sàng/);
  assert.match(q.options[q.answer], /1000.*5%/);
});

test('income practice separates difference, ratio, per-person mean and purchasing power', () => {
  const q = getVisualLesson('geo9-b04')!.exercise!, rows = q.table!.rows;
  const a = Number(rows[0][1]), b = Number(rows[1][1]);
  assert.equal(a - b, 2); assert.equal(a / b, 1.5);
  assert.match(q.options[q.answer], /2 triệu.*1,5 lần.*chưa biết thu nhập từng người/);
  assert.match(q.explanation, /sức mua.*giá/);
  assert.equal(q.notebook!.fields.length, 4);
  assert.match(bank.lessons.find(l => l.lessonId === 'geo9-b04')!.topics[1].readingText, /2024.*(?:theo địa giới|sử dụng địa giới).*không tự ghép.*địa giới mới/);
  assert.equal(getLessonDetailContent('geo9-b04')!.sections[2].subsections!.length, 2);
});
