import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {getLessonDetailContent} from './lessonData';
import {getVisualLesson} from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[6];
const authored = (id: string) => bank.lessons.find(l => l.lessonId === id)!;

test('relief, atmosphere and water lessons retain textbook main anchors and landform branches', () => {
  for (const [id, branches] of [
    ['geo6-b13', [['a) Núi', 'b) Đồi', 'c) Cao nguyên', 'd) Đồng bằng'], []]],
    ['geo6-b14', [[], []]], ['geo6-b15', [[], [], [], [], []]], ['geo6-b19', [[], []]],
  ] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.filter(s => !s.isApplication).map(s => s.id), branches.map((_, i) => `${id}-sgk-${i + 1}`));
    assert.deepEqual(lesson.sections.filter(s => !s.isApplication).map(s => s.subsections?.map(p => p.title) ?? []), branches);
    assert.equal(lesson.visualLearning!.reviewStatus, 'in_review');
    assert.ok(lesson.visualLearning!.sectionIds.every(id => lesson.sections.some(s => s.id === id)));
  }
});

test('relief case uses horizontal distance for percent slope, not an angle or path length', () => {
  const c = bank.caseStudies.find(q => q.id === 'g6-case-03')!;
  const slopes = c.table!.rows.map(row => (Number(row[2]) - Number(row[1])) / Number(row[3]) * 100);
  assert.deepEqual(slopes, [20, 10]);
  assert.deepEqual(c.statements.map(s => s.answer), [true, true, false, false]);
  assert.match(c.statements[1].explanation, /chiều dài ngang.*20%.*10%.*20°/);
  assert.match(getVisualLesson('geo6-b14')!.syntheticLabel!, /đỉnh 360 m.*cho thêm.*Không có thang ngang/s);
  const hill = authored('geo6-b13').topics[0].subtopics![1];
  assert.match(hill.body, /độ cao tương đối/);
  assert.match(hill.summary, /với xung quanh.*200 m/);
});

test('air composition, pressure and directional limits survive quick mode and practice', () => {
  const l = authored('geo6-b15');
  for (const text of [l.topics[0].body, l.topics[0].summary]) {
    assert.match(text, /khô/);
    assert.match(text, /hơi nước/);
    assert.match(text, /không[^.;]*1%/);
  }
  assert.match(l.topics[3].summary, /1mb=1hPa/);
  assert.match(l.topics[2].summary, /Hai tiêu chí kết hợp/);
  const e = getVisualLesson('geo6-b15')!.exercise!;
  const pressures = e.table!.rows.map(row => Number(row[1].replaceAll('.', '')));
  assert.deepEqual(pressures, [1020, 1004]);
  assert.equal(pressures[0] - pressures[1], 16);
  assert.equal(e.options[e.answer], 'Từ A về B');
  assert.match(getVisualLesson('geo6-b15')!.syntheticLabel!, /chưa có vị trí.*hướng la bàn.*tốc độ/s);
});

test('water percentages retain their denominators and cycle diagram is only one possible path', () => {
  const l = authored('geo6-b19');
  for (const text of [l.topics[0].body, l.topics[0].summary]) {
    assert.match(text, /97,5%/);
    assert.match(text, /2,5%/);
    assert.match(text, /68,7%/);
    assert.match(text, /30,1%/);
    assert.match(text, /1,2%/);
    assert.match(text, /tổng nước ngọt/);
  }
  assert.match(l.topics[1].body, /hơi nước là khí không nhìn thấy/i);
  assert.match(l.topics[1].summary, /thấm chưa đồng nghĩa nạp ngay nước ngầm/);
  const spec = getVisualLesson('geo6-b19')!;
  assert.match(spec.syntheticLabel!, /không phải mọi giọt.*cùng thời gian/);
  assert.match(spec.exercise!.options[spec.exercise!.answer], /Bốc hơi ở biển → ngưng tụ → mưa trên đất liền → nước về biển/);
});
