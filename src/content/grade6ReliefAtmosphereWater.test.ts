import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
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
  assert.match(c.statements[1].explanation, /chiều dài ngang.*20%.*10%.*20°/i);
  assert.match(getVisualLesson('geo6-b14')!.syntheticLabel!, /đỉnh 360 m.*cho thêm.*Không có thang ngang/si);
  const hill = authored('geo6-b13').topics[0].subtopics![1];
  assert.match(hill.body, /độ cao tương đối/i);
  assert.match(hill.readingText, /với (?:vùng đất )?xung quanh.*200 m/i);
});

test('air composition, pressure and directional limits survive the main lesson and practice', () => {
  const l = authored('geo6-b15');
  for (const text of [l.topics[0].body, l.topics[0].readingText]) {
    assert.match(text, /khô/i);
    assert.match(text, /hơi nước/i);
    assert.match(text, /không[^.;]*1%/i);
  }
  assert.match(l.topics[3].readingText, /1\s*mb\s*=\s*1\s*hPa/i);
  assert.match(l.topics[2].readingText, /Theo nhiệt độ.*Theo bề mặt.*vừa lạnh vừa ẩm/i);
  const e = getVisualLesson('geo6-b15')!.exercise!;
  const pressures = e.table!.rows.map(row => Number(row[1].replaceAll('.', '')));
  assert.deepEqual(pressures, [1020, 1004]);
  assert.equal(pressures[0] - pressures[1], 16);
  assert.equal(e.options[e.answer], 'Từ A về B');
  assert.match(getVisualLesson('geo6-b15')!.syntheticLabel!, /chưa có vị trí.*hướng la bàn.*tốc độ/si);
});

test('water percentages retain their denominators and cycle diagram is only one possible path', () => {
  const l = authored('geo6-b19');
  for (const text of [l.topics[0].body, l.topics[0].readingText]) {
    assert.match(text, /97,5%/i);
    assert.match(text, /2,5%/i);
    assert.match(text, /68,7%/i);
    assert.match(text, /30,1%/i);
    assert.match(text, /1,2%/i);
    assert.match(text, /tổng nước ngọt/i);
  }
  assert.match(l.topics[1].body, /hơi nước là khí không nhìn thấy/i);
  assert.match(l.topics[1].readingText, /Thấm.*chưa nhất thiết tới tầng chứa nước ngay/i);
  const spec = getVisualLesson('geo6-b19')!;
  assert.match(spec.syntheticLabel!, /không phải mọi giọt.*cùng thời gian/i);
  assert.match(spec.exercise!.options[spec.exercise!.answer], /Bốc hơi ở biển → ngưng tụ → mưa trên đất liền → nước về biển/i);
});
