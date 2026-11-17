import assert from 'node:assert/strict';
import test from 'node:test';
import { getVisualLesson } from './visualLearning';
import { GRADE_LEARNING_CONTENT } from './learningContent';

const number = (value: string) => Number(value.replace(',', '.'));

test('South Africa combines same-year totals and shares before concluding whether the child population falls', () => {
  const q = getVisualLesson('geo11-b30')!.exercise!, rows = q.table!.rows;
  const populations = [1, 2].map(column => number(rows[0][column]) * number(rows[1][column]) / 100);
  assert.deepEqual(populations.map(value => value.toFixed(4)), ['15.8048', '17.0191']);
  assert.ok(populations[1] > populations[0]);
  assert.equal((number(rows[1][1]) - number(rows[1][2])).toFixed(1), '6.5');
  assert.match(q.options[q.answer], /15,8.*17,0.*6,5 điểm phần trăm/);
});

test('South Africa GDP keeps net taxes and the earlier mining case keeps its conditional profit answer', () => {
  const q = getVisualLesson('geo11-b31')!.exercise!, rows = q.table!.rows;
  assert.equal(rows.length, 4);
  assert.match(rows[3][0], /Thuế sản phẩm trừ trợ cấp/);
  for (const column of [1, 2]) assert.ok(Math.abs(rows.reduce((sum, row) => sum + number(row[column]), 0) - 100) < 1e-9);
  assert.equal(rows.slice(0, 3).reduce((sum, row) => sum + number(row[2]), 0).toFixed(1), '90.5');
  assert.equal(number(rows[3][2]), 9.5);
  assert.match(q.options[q.answer], /64,6%.*90,5%.*9,5%/);
  const mining = GRADE_LEARNING_CONTENT[11].caseStudies.find(q => q.id === 'geo11-case-final2-2')!;
  assert.equal(mining.statements[1].answer, false);
  assert.match(mining.statements[1].explanation, /Thiếu giá bán, chi phí và nhu cầu/);
});
