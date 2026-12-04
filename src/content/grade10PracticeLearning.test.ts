import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[10];
const raw = (id: string) => bank.lessons.find(l => l.lessonId === id)!;
const number = (s: string) => Number(s.replace(',', '.'));

test('three textbook practice task sets retain section IDs and the Vietnam research requirement', () => {
  for (const [id, count] of [['geo10-b08', 2], ['geo10-b13', 2], ['geo10-b27', 3]] as const) {
    const l = raw(id);
    assert.deepEqual(l.topics.map(t => t.id), Array.from({ length: count }, (_, i) => `${id}-sgk-${i + 1}`));
    assert.equal(l.textbookAlignment!.status, 'verified_outline');
    assert.match(l.textbookAlignment!.note, /biên soạn/);
    assert.equal(getLessonDetailContent(id)!.reviewStatus, 'in_review');
    assert.equal(getVisualLesson(id)!.exercise!.notebook!.fields.length, 4);
  }
  const application=raw('geo10-b08').application.text;
  for(const pattern of [/Việt Nam/,/28\/0?7\/2024/,/Kon Plông/,/M=5,0/,/Hòn Tro.*1923/])assert.match(application,pattern);
  assert.match(raw('geo10-b08').topics.map(t=>t.body).join(' '), /trùng vị trí.*nguyên nhân.*cơ chế/s);
});

test('Hanoi monthly flow yields the textbook threshold and the cross-year low-water season', () => {
  const spec = getVisualLesson('geo10-b13')!, q = spec.exercise!;
  const rows = q.table!.rows, values = rows.map(r => number(r[1]));
  assert.deepEqual(rows.map(r => number(r[0])), Array.from({ length: 12 }, (_, i) => i + 1));
  const sum = values.reduce((a, b) => a + b, 0), mean = sum / 12;
  assert.equal(sum, 39163);
  assert.ok(Math.abs(mean - 3263.5833333333) < 1e-8);
  assert.deepEqual(values.flatMap((v, i) => v > mean ? [i + 1] : []), [6, 7, 8, 9, 10]);
  assert.deepEqual(values.flatMap((v, i) => v < mean ? [i + 1] : []), [1, 2, 3, 4, 5, 11, 12]);
  assert.equal(values.indexOf(Math.max(...values)) + 1, 7);
  assert.equal(values.indexOf(Math.min(...values)) + 1, 3);
  assert.match(q.options[q.answer], /3 263,6 m³\/s.*6–10.*11.*5/);
  assert.match(spec.syntheticLabel!, /không ghi năm\/kỳ thống kê/);
  assert.match(q.explanation, /không phải.*thể tích nước năm/);
});

test('four crop categories close both totals and rounded shares; area and radius remain distinct', () => {
  const q = getVisualLesson('geo10-b27')!.exercise!, rows = q.table!.rows;
  assert.equal(rows.length, 5);
  assert.equal(rows[3][0], 'Cây lương thực khác');
  const categories = rows.slice(0, -1), totals = rows.at(-1)!;
  for (const column of [1, 2]) {
    const total = number(totals[column]);
    assert.ok(Math.abs(categories.reduce((s, r) => s + number(r[column]), 0) - total) < 1e-9);
    for (const r of categories) assert.equal(number(r[column + 2]), Number((number(r[column]) / total * 100).toFixed(1)));
    assert.ok(Math.abs(categories.reduce((s, r) => s + number(r[column + 2]), 0) - 100) < 1e-9);
  }
  const ratio = number(totals[2]) / number(totals[1]), radiusRatio = Math.sqrt(ratio);
  assert.ok(Math.abs(radiusRatio - 1.2223331041) < 1e-9);
  assert.ok(Math.abs(radiusRatio ** 2 - ratio) < 1e-12);
  assert.ok(categories.every(r => number(r[2]) > number(r[1])));
  assert.deepEqual(categories.filter(r => number(r[2]) / number(totals[2]) > number(r[1]) / number(totals[1])).map(r => r[0]), ['Ngô']);
  const corn = categories[2];
  assert.equal(Number(((number(corn[2]) / number(totals[2]) - number(corn[1]) / number(totals[1])) * 100).toFixed(1)), 8.6);
  assert.match(q.options[q.answer], /49,4%.*1,2223.*8,6 điểm phần trăm.*bốn nhóm/);
});

test('synthetic river case keeps its own threshold and high-water months separate from Hanoi', () => {
  const q = bank.caseStudies.find(q => q.id === 'geo10-final1-case1')!;
  const values = q.table!.rows.map(r => Number(r[1]));
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  assert.equal(mean.toFixed(1), '78.3');
  assert.deepEqual(values.flatMap((v, i) => v > mean ? [i + 1] : []), [6, 7, 8, 9]);
  assert.match(q.passage, /không phải số liệu quan trắc sông Hồng/);
  assert.equal(q.statements[1].answer, false);
  assert.match(q.statements[1].explanation, /khác kết quả VI–X/);
});
