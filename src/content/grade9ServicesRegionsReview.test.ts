import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getVisualLesson } from './visualLearning';

const exercise = (n: number) => getVisualLesson(`geo9-b${String(n).padStart(2, '0')}`)!.exercise!;
const numbers = (n: number) => exercise(n).table!.rows.map(row => row.slice(1).map(cell => Number(cell.replace(',', '.'))));

test('transport work can rise while transported tonnes fall', () => {
  const [[ta, da], [tb, db]] = numbers(10);
  assert.ok(tb < ta);
  assert.equal(ta * da, 10000); assert.equal(tb * db, 16000);
  assert.ok(tb * db > ta * da);
  const q = exercise(10);
  assert.match(q.options[q.answer], /16000 tấn.km.*10000 tấn.km.*ít hơn/);
  assert.match(q.explanation, /không.*suy nhanh\/rẻ\/ít phát thải/i);
});

test('tourism goal attainment uses the target denominator and does not turn visits into people', () => {
  const rows = exercise(11).table!.rows;
  const goal = Number(rows[0][2]), actual = Number(rows[1][2]);
  assert.equal(actual / goal * 100, 80); assert.equal(goal - actual, 40);
  const q = exercise(11);
  assert.match(q.options[q.answer], /80%.*chưa xác định số người/);
});

test('a declining economic share can accompany growth of the sector value', () => {
  const [[totalA, shareA], [totalB, shareB]] = numbers(13);
  assert.equal(totalA * shareA / 100, 30);
  assert.equal(totalB * shareB / 100, 37.5);
  assert.equal(shareB - shareA, -5);
  const q = exercise(13); assert.match(q.options[q.answer], /tăng.*37,5.*giảm 5 điểm phần trăm/);
});

test('same rainfall need not imply equal exposure outcomes or a climate attribution', () => {
  const [[totalA, floodedA], [totalB, floodedB]] = numbers(15);
  assert.equal(totalA, totalB);
  assert.equal(floodedA / totalA * 100, 40); assert.equal(floodedB / totalB * 100, 10);
  const q = exercise(15);
  assert.match(q.explanation, /30 điểm phần trăm/);
  assert.match(q.explanation, /Một sự kiện chưa đủ.*quy kết nguyên nhân duy nhất/);
});

test('food-chain losses distinguish percentage points from baseline-relative reduction', () => {
  const q = exercise(16), [[before], [after]] = numbers(16);
  const source = GRADE_LEARNING_CONTENT[9].caseStudies.find(c => c.id === 'g9-case-final1-1')!;
  assert.deepEqual(q.table!.rows, source.table!.rows.map(row => row.map(String)));
  assert.equal(before - after, 5); assert.equal((before - after) / before * 100, 62.5);
  assert.match(q.options[q.answer], /62,5%.*chưa chứng minh đã thu hồi vốn/);
});

test('a city already included in a regional total must not be added a second time', () => {
  const [[region], [city]] = numbers(17);
  assert.equal(city / region * 100, 60); assert.equal(region - city, 200);
  const q = exercise(17);
  assert.match(q.options[q.answer], /60%.*200.*không cộng lại/);
  assert.match(q.explanation, /tính trùng/);
});

test('logistics cost and duration use their separate quantities and denominators', () => {
  const q = exercise(18), [[priceA, hoursA], [priceB, hoursB]] = numbers(18);
  const source = GRADE_LEARNING_CONTENT[9].caseStudies.find(c => c.id === 'g9-case-mid2-1')!;
  assert.deepEqual(q.table!.rows, source.table!.rows.map(row => row.map(String)));
  assert.equal(20 * priceA, 6000); assert.equal(20 * priceB, 4800);
  assert.equal(20 * (priceA - priceB) / 1000, 1.2);
  assert.equal((hoursA - hoursB) / hoursA * 100, 25);
  assert.match(q.options[q.answer], /1,2 triệu.*25%.*chưa biết phân bố lợi ích/);
});

test('not exceeding a fictional salinity threshold includes equality and is not universal crop advice', () => {
  const values = numbers(19).map(([v]) => v);
  const source = GRADE_LEARNING_CONTENT[9].caseStudies.find(c => c.id === 'g9-case-mid2-2')!;
  assert.deepEqual(values, source.table!.rows.map(row => Number(row[1])));
  assert.deepEqual(values.map(value => value <= 1), [true, true, false]);
  const q = exercise(19); assert.match(q.options[q.answer], /Tháng 1 và 2.*bằng 1 g\/l/);
  assert.match(getVisualLesson('geo9-b19')!.syntheticLabel!, /không phải khuyến cáo/);
});
