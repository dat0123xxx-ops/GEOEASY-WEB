import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[10];
const raw = (id: string) => bank.lessons.find(l => l.lessonId === id)!;
const exercise = (id: string) => getVisualLesson(id)!.exercise!;
const number = (s: string) => Number(s.replace(',', '.'));

test('reviewed grade10 lessons keep printed task hierarchy separate from editorial tectonic branches', () => {
  const ids = [...Array.from({ length: 23 }, (_, i) => `geo10-b${String(i + 1).padStart(2, '0')}`), 'geo10-b27'];
  for (const id of ids) assert.equal(getLessonDetailContent(id)!.reviewStatus, 'in_review');
  assert.match(raw('geo10-b06').textbookAlignment!.note, /không in ba nhánh/);
  assert.match(raw('geo10-b06').topics[1].subtopics![2].body, /mở rộng/);
  assert.equal(raw('geo10-b07').topics[1].subtopics![1].title, 'b) Tác động');
  assert.match(raw('geo10-b04').topics[0].body, /giả thuyết/);
  assert.match(raw('geo10-b22').topics[1].body, /thường trú/);
});

test('map-method practice has its own dot value and route times use the stated map scale', () => {
  const spec = getVisualLesson('geo10-b02')!, q = spec.exercise!;
  assert.equal(spec.kind, 'map_methods');
  const [dots, people] = q.table!.rows[3][0].match(/\d+/g)!.map(Number);
  assert.equal(dots * people, 10500);
  assert.match(q.options[q.answer], /10 500 người/);
  assert.match(spec.syntheticLabel!, /500 người.*100 người.*500 000 người/s);
  assert.match(spec.syntheticLabel!, /Đổi phương pháp.*không đổi bảng/s);
  const route = exercise('geo10-b03');
  const minutes = route.table!.rows.map(r => number(r[1]) * 50000 / 100000 / number(r[2]) * 60);
  assert.deepEqual(minutes, [18, 12]);
  assert.match(route.options[route.answer], /6 km.*18 phút.*8 km.*12 phút/);
});

test('fixed UTC offsets preserve the day rollover without applying the date-line rule twice', () => {
  const q = exercise('geo10-b05'), rows = q.table!.rows;
  assert.equal(rows[0][2], '23:30 ngày 30/6');
  const offsets = rows.slice(1).map(r => Number(r[1].replace(' giờ', '').replace('−', '-')));
  const origin = Date.UTC(2026, 5, 30, 23, 30);
  assert.deepEqual(offsets.map(h => new Date(origin + h * 3600000).toISOString().slice(0, 16)), ['2026-07-01T06:30', '2026-06-30T19:30']);
  assert.match(q.options[q.answer], /06:30 ngày 1\/7.*19:30 ngày 30\/6/);
  const time = raw('geo10-b05').topics[0].subtopics![1].body.replace(/\s+/g,' ');
  assert.match(time, /Đường chuyển ngày quốc tế[^.]*180°[^.]*tây sang đông[^.]*lùi một ngày[^.]*chiều ngược lại thêm một ngày/);
});

test('independent climate and runoff tables retain temperature, rainfall, depth and discharge units', () => {
  const q = exercise('geo10-b10'), rows = q.table!.rows;
  const temperatures = rows.map(r => number(r[1])), rain = rows.map(r => number(r[2]));
  assert.equal(Math.max(...temperatures) - Math.min(...temperatures), 13);
  assert.equal(rain.reduce((n, r) => n + r, 0), 1420);
  assert.deepEqual(rain.flatMap((r, i) => r >= 100 ? [i + 1] : []), [5, 6, 7, 8, 9]);
  assert.match(q.options[q.answer], /13°C.*1420 mm.*5–9/);
  const flow = exercise('geo10-b11'), values = flow.table!.rows.map(r => number(r[1]) * number(r[2]) / 100);
  assert.deepEqual(values, [18, 36]);
  assert.match(flow.options[flow.answer], /18 mm.*36 mm/);
  assert.match(flow.explanation, /không tự là lưu lượng/);
  const lapse = exercise('geo10-b09'), points = lapse.table!.rows;
  assert.equal(number(points[0][2]) - (number(points[1][1]) - number(points[0][1])) / 100 * 0.6, 22);
  assert.match(lapse.options[lapse.answer], /22°C/);
});

test('salinity and tidal-range exercise uses mass fraction and differences from the same datum', () => {
  const q = exercise('geo10-b12'), rows = q.table!.rows;
  assert.match(rows[0][1], /1 kg.*35 g/);
  assert.equal(35 / 1000 * 1000, 35);
  const ranges = rows.slice(1).map(r => {
    const [high, low] = r[1].match(/\d+,\d+/g)!.map(number);
    return Number((high - low).toFixed(1));
  });
  assert.deepEqual(ranges, [2, 1]);
  assert.match(q.options[q.answer], /35‰.*2,0 m.*1,0 m/);
  assert.match(q.explanation, /3,5%/);
});

test('soil comparison and Caucasus altitude intervals keep separate data sets and local limits', () => {
  const soil = exercise('geo10-b14'), rows = soil.table!.rows;
  assert.equal(number(rows[1][2]) / number(rows[0][2]), 3);
  assert.match(soil.options[soil.answer], /gấp 3 lần/);
  const spec = getVisualLesson('geo10-b16')!, q = spec.exercise!;
  const row = q.table!.rows.find(r => r[1] === 'Rừng lá kim')!;
  assert.match(row[0], /1 200–1 600/);
  assert.equal(row[2], 'Đất pốt dôn');
  assert.match(q.options[q.answer], /Cáp-ca.*núi khác/);
  assert.match(spec.syntheticLabel!, /không có thang ngang/);
});

test('population, urban share and resident income exercises use compatible denominators and signed flows', () => {
  const pop = exercise('geo10-b19'), rows = pop.table!.rows;
  const rates = rows.slice(0, 3).map(r => Number(r[1].replace('‰', '').replace('−', '-')));
  const total = rates[0] - rates[1] + rates[2], denominator = parseInt(rows[3][1], 10);
  assert.equal(total, 9); assert.equal(denominator * total / 1000, 900);
  assert.match(pop.options[pop.answer], /0,9%.*900 người/);
  const urban = exercise('geo10-b20'), urbanRow = urban.table!.rows[0];
  assert.equal(Number((number(urbanRow[2]) - number(urbanRow[1])).toFixed(1)), 26.6);
  assert.match(urban.options[urban.answer], /26,6 điểm phần trăm/);
  const gni = exercise('geo10-b22'), values = gni.table!.rows.map(r => number(r[1]));
  assert.equal(values[0] + values[1] - values[2], 515);
  assert.match(gni.options[gni.answer], /515.*lớn hơn GDP 15/);
  const mcq = bank.mcq.find(q => q.id === 'geo10-b22-q1')!;
  assert.equal(mcq.answer, 'C'); assert.match(mcq.options.find(o => o.id === mcq.answer)!.text, /195/);
});
