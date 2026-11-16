import assert from 'node:assert/strict';
import test from 'node:test';
import { getVisualLesson } from './visualLearning';

test('urban population proportions can rank groups differently from their headcounts', () => {
  const q = getVisualLesson('geo9-chude-do-thi')!.exercise!;
  const [[urbanA, totalA], [urbanB, totalB]] = q.table!.rows.map(row => row.slice(1).map(Number));
  assert.equal(urbanA / totalA * 100, 80); assert.equal(urbanB / totalB * 100, 54);
  assert.ok(urbanA < urbanB); assert.ok(urbanA / totalA > urbanB / totalB);
  assert.match(q.options[q.answer], /80%.*54%.*nhiều dân thành thị hơn.*chưa xếp hạng/);
});

test('station temperature differences compare decadal means rather than every location or day', () => {
  const spec = getVisualLesson('geo9-chude-87')!, q = spec.exercise!;
  const differences = q.table!.rows.map(row => Number((Number(row[2].replace(',', '.')) - Number(row[1].replace(',', '.'))).toFixed(1)));
  assert.deepEqual(differences, [.8, 1.1]);
  assert.match(q.table!.columns[1], /1961–1970/); assert.match(q.table!.columns[2], /2011–2020/);
  assert.match(q.options[q.answer], /0,8°C.*1,1°C.*chưa đại diện mọi nơi/);
  assert.match(spec.syntheticLabel!, /hai mốc đầu\/cuối/);
});
