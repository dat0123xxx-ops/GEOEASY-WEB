import assert from 'node:assert/strict';
import test from 'node:test';
import { getVisualLesson } from './visualLearning';
import { GRADE_LEARNING_CONTENT } from './learningContent';

const exercise = (id: string) => getVisualLesson(id)!.exercise!;
const number = (s: string) => Number(s.replace(',', '.'));

test('income-per-person converts billions and millions, while chain delivery remains separate from its plan', () => {
  const q = exercise('geo11-b01'), values = q.table!.rows.map(r => number(r[1]) / number(r[2]) * 1000);
  assert.deepEqual(values, [20000, 10000]);
  assert.match(q.options[q.answer], /20 000.*10 000/);
  const spec = getVisualLesson('geo11-b02')!, chain = spec.exercise!;
  assert.equal(spec.kind, 'production_chain');
  assert.match(spec.syntheticLabel!, /độc lập.*không thay số/s);
  const rows = chain.table!.rows;
  const delivered = rows.slice(0, 2).reduce((s, r) => s + number(r[2]), 0), need = number(rows[2][1]);
  assert.equal(delivered, 60); assert.equal(need - delivered, 40);
  assert.match(chain.options[chain.answer], /thiếu\s*40/);
});

test('Brazil, Latin America and USA GDP tables retain the tax adjustment instead of renormalizing three sectors', () => {
  for (const id of ['geo11-b07', 'geo11-b08', 'geo11-b19']) {
    const rows = exercise(id).table!.rows;
    assert.equal(rows.length, 4);
    assert.match(rows[3][0], /Thuế sản phẩm trừ trợ cấp/);
    for (let c = 1; c < rows[0].length; c++) assert.ok(Math.abs(rows.reduce((s, r) => s + number(r[c]), 0) - 100) < 1e-9, `${id}/${c}`);
  }
  const brazil = exercise('geo11-b08'), rows = brazil.table!.rows;
  assert.equal(rows.slice(0, 3).reduce((s, r) => s + number(r[1]), 0).toFixed(1), '86.4');
  assert.equal(number(rows[3][1]), 13.6);
  assert.match(brazil.options[brazil.answer], /86,4%.*13,6%.*100%/);
});

test('post-harvest loss reduction and regional trade do not change their denominators or scope', () => {
  const q = exercise('geo11-b12'), rows = q.table!.rows;
  assert.deepEqual(rows.map(r => number(r[1]) - number(r[2])), [85, 94]);
  assert.equal((number(rows[0][2]) - number(rows[1][2])) / number(rows[0][2]) * 100, 60);
  assert.match(q.options[q.answer], /94 tấn.*9 tấn.*60%/);
  const spec = getVisualLesson('geo11-b14')!, trade = spec.exercise!, row = trade.table!.rows.at(-1)!;
  assert.equal(row[0], '2020');
  assert.equal((number(row[1]) + number(row[2])).toFixed(1), '3202.9');
  assert.equal((number(row[1]) - number(row[2])).toFixed(1), '149.7');
  assert.match(spec.syntheticLabel!, /HÀNG HOÁ VÀ DỊCH VỤ/);
});

test('oil and gas export shares divide flows with matching units instead of adding tonnes and cubic metres', () => {
  const spec = getVisualLesson('geo11-b17')!, q = spec.exercise!, rows = q.table!.rows;
  const shares = rows.map(r => (number(r[2]) / number(r[1]) * 100).toFixed(1));
  assert.deepEqual(shares, ['67.4', '19.6']);
  assert.match(rows[0][0], /triệu tấn/); assert.match(rows[1][0], /tỉ m³/);
  assert.match(q.options[q.answer], /67,4%.*19,6%/);
  assert.match(spec.syntheticLabel!, /2020.*2022.*Trữ lượng/s);
});

test('fixed transport fees and quantities keep the existing true-false cost answers consistent', () => {
  const q = GRADE_LEARNING_CONTENT[11].caseStudies.find(q => q.id === 'geo11-case-mid2-2')!;
  const totals = q.table!.rows.map(r => Number(r[1]) * 10 + Number(r[2]));
  assert.deepEqual(totals, [70, 80]);
  assert.equal(q.statements[0].answer, true); assert.equal(q.statements[1].answer, false);
  assert.match(q.statements[1].explanation, /80/);
  const hdi = GRADE_LEARNING_CONTENT[11].caseStudies.find(q => q.id === 'geo11-case-mid1-1')!;
  assert.equal(hdi.statements[1].answer, false);
  assert.match(hdi.statements[1].explanation, /đi học kỳ vọng/);
});
