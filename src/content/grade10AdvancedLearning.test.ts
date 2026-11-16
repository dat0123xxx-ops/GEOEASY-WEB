import assert from 'node:assert/strict';
import test from 'node:test';
import { getVisualLesson } from './visualLearning';
import { GRADE_LEARNING_CONTENT } from './learningContent';

const exercise = (id: string) => getVisualLesson(id)!.exercise!;
const number = (s: string) => Number(s.replace(',', '.'));

test('crop output multiplies harvested area and yield instead of equating area loss with output loss', () => {
  const q = exercise('geo10-b24'), rows = q.table!.rows;
  const output = rows.map(r => number(r[1]) * number(r[2]));
  assert.deepEqual(output, [1000, 1080]);
  assert.equal((output[1] - output[0]) / output[0] * 100, 8);
  assert.match(q.options[q.answer], /8%.*10%.*chưa biết lợi nhuận/);
});

test('power, operating hours and electricity per product lead to distinct energy comparisons', () => {
  const q = exercise('geo10-b29'), rows = q.table!.rows;
  const energy = rows.map(r => number(r[1]) * number(r[2]));
  assert.deepEqual(energy, [20, 16]);
  assert.match(q.table!.columns[1], /MW/);
  assert.match(q.options[q.answer], /20 MWh.*16 MWh/);
  const scale = exercise('geo10-b31'), s = scale.table!.rows;
  assert.deepEqual(s.map(r => number(r[1]) * number(r[2])), [1000, 1200]);
  assert.match(scale.options[scale.answer], /giảm20%.*tăng.*20%/);
});

test('freight distance is weighted by tonnes and tourism intensity can fall while total water rises', () => {
  const q = exercise('geo10-b34'), rows = q.table!.rows;
  const weight = rows.reduce((s, r) => s + number(r[1]), 0);
  const tonneKm = rows.reduce((s, r) => s + number(r[1]) * number(r[2]), 0);
  assert.equal(weight, 50); assert.equal(tonneKm, 7600); assert.equal(tonneKm / weight, 152);
  assert.match(q.options[q.answer], /50 tấn.*7600 tấn.km.*152 km/);
  const water = exercise('geo10-b36'), w = water.table!.rows;
  const perVisit = w.map(r => number(r[2]) / number(r[1]));
  assert.deepEqual(perVisit, [0.05, 0.045]);
  assert.equal((number(w[1][2]) - number(w[0][2])) / number(w[0][2]) * 100, 35);
  assert.match(water.options[water.answer], /10%.*35%/);
});

test('trade balance, trade ratio and renewable stock use their own operations and units', () => {
  const q = exercise('geo10-b37'), [exports, imports] = q.table!.rows.map(r => number(r[1]));
  assert.equal(exports + imports, 320); assert.equal(exports - imports, 40);
  assert.equal((exports / imports * 100).toFixed(1), '128.6');
  assert.match(q.options[q.answer], /320.*40.*128,6%/);
  const stock = exercise('geo10-b39'), [start, addition, extraction] = stock.table!.rows.map(r => number(r[1]));
  assert.equal(start + addition - extraction, 980);
  assert.match(stock.options[stock.answer], /980.*khai thác vượt bổ sung/);
});

test('green-growth example distinguishes a 25 percent intensity cut from a 10 percent total cut', () => {
  const q = exercise('geo10-b40'), rows = q.table!.rows;
  const total = rows.map(r => number(r[1]) * number(r[2]));
  assert.deepEqual(total, [1600, 1440]);
  assert.equal((number(rows[0][2]) - number(rows[1][2])) / number(rows[0][2]) * 100, 25);
  assert.equal((total[0] - total[1]) / total[0] * 100, 10);
  assert.match(q.options[q.answer], /25%.*1600→1440.*10%/);
  const legacy = GRADE_LEARNING_CONTENT[10].mcq.find(q => q.id === 'geo10-b40-q1')!;
  assert.equal(legacy.answer, 'D');
  assert.match(legacy.options.find(o => o.id === legacy.answer)!.text, /1.000.*1.200/);
});
