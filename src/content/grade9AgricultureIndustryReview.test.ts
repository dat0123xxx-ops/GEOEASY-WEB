import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getVisualLesson } from './visualLearning';

test('harvested area can outweigh lower crop yield without proving higher economic efficiency', () => {
  const q = getVisualLesson('geo9-b05')!.exercise!;
  const [a, b] = q.table!.rows.map(row => ({ area: Number(row[1]), yield: Number(row[2]) }));
  assert.ok(b.yield < a.yield);
  assert.equal(a.area * a.yield, 60);
  assert.equal(b.area * b.yield, 75);
  assert.ok(b.area * b.yield > a.area * a.yield);
  assert.match(q.options[q.answer], /60 tấn.*75 tấn.*chưa đủ.*hiệu quả kinh tế/);
  assert.match(getVisualLesson('geo9-b05')!.syntheticLabel!, /diện tích thu hoạch/i);
});

test('forest total growth does not imply natural forest growth or restored ecosystem functions', () => {
  const q = getVisualLesson('geo9-b06')!.exercise!;
  const [a, b] = q.table!.rows.map(row => ({ natural: Number(row[1]), planted: Number(row[2]) }));
  assert.equal((b.natural + b.planted) - (a.natural + a.planted), 2);
  assert.equal(b.natural - a.natural, -1);
  assert.equal(b.planted - a.planted, 3);
  assert.match(q.options[q.answer], /tự nhiên giảm.*chưa biết chất lượng/);
  assert.match(q.explanation, /nguồn gốc khác.*mục đích sử dụng/);
});

test('farm report uses the same case data and a baseline water saving rather than the remaining share', () => {
  const q = getVisualLesson('geo9-b07')!.exercise!;
  const rows = q.table!.rows;
  const sourceCase = GRADE_LEARNING_CONTENT[9].caseStudies.find(item => item.id === 'g9-case-mid1-2')!;
  assert.deepEqual(rows, sourceCase.table!.rows.map(row => row.map(String)));
  const [a, b] = rows.map(row => ({ surplus: Number(row[1]) - Number(row[2]), water: Number(row[3]) }));
  assert.equal(a.surplus, 200); assert.equal(b.surplus, 210);
  assert.equal((a.water - b.water) / a.water * 100, 25);
  assert.equal(b.water / a.water * 100, 75);
  assert.match(q.options[q.answer], /10 triệu đồng.*25%.*thêm dữ kiện/);
  assert.match(q.explanation, /chi phí đã xét/);
});

test('industrial electricity intensity can fall while total electricity use rises', () => {
  const spec = getVisualLesson('geo9-b08')!, q = spec.exercise!;
  const [a, b] = q.table!.rows.map(row => ({ output: Number(row[1]), intensity: Number(row[2]) }));
  const before = a.output * a.intensity, after = b.output * b.intensity;
  assert.equal((a.intensity - b.intensity) / a.intensity * 100, 20);
  assert.equal(before, 1000); assert.equal(after, 1200);
  assert.equal((after - before) / before * 100, 20);
  assert.match(q.options[q.answer], /giảm 20%.*tăng.*1000.*1200.*chưa tính được phát thải/);
  assert.match(spec.syntheticLabel!, /Chưa có cơ cấu nguồn điện/);
});
