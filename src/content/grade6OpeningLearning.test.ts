import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {getLessonDetailContent} from './lessonData';
import {getVisualLesson} from './visualLearning';
import {coordinateLabel} from '../utils/visualLearning';
import {mapDirection, groundDistanceKm} from './grade6MapSkills';

const bank = GRADE_LEARNING_CONTENT[6];
const authored = (id: string) => bank.lessons.find(l => l.lessonId === id)!;

test('opening and first three lessons keep textbook anchors and independent review gates', () => {
  for (const [id, count] of [['geo6-mo-dau', 3], ['geo6-b01', 2], ['geo6-b02', 3], ['geo6-b03', 2]] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.filter(s => !s.isApplication).map(s => s.id),
      Array.from({length: count}, (_, i) => `${id}-sgk-${i + 1}`));
    assert.ok(authored(id).topics.every(t => !t.subtopics?.length));
    const visual = getVisualLesson(id)!;
    assert.equal(visual.reviewStatus, 'in_review');
    assert.ok(visual.sectionIds.every(id => lesson.sections.some(s => s.id === id)));
    assert.ok(lesson.activities.every(a => a.reviewStatus === 'in_review'));
  }
});

test('opening evidence supports a limited observation and a sourced four-field notebook', () => {
  const spec = getVisualLesson('geo6-mo-dau')!;
  const e = spec.exercise!;
  assert.equal(e.table!.rows.length, 2);
  assert.match(e.options[e.answer], /07:00.*ngày thứ hai.*cần thêm dữ kiện/i);
  assert.match(e.explanation, /chưa biết nguyên nhân.*kiểm chứng/i);
  assert.match(spec.syntheticLabel!, /giả định.*không phải báo cáo ngập/i);
  assert.deepEqual(e.notebook!.fields.map(f => f.label), [
    'Nơi, thời điểm và nguồn', 'Dấu hiệu đã quan sát', 'Câu hỏi muốn giải thích', 'Bằng chứng cần tìm thêm',
  ]);
  assert.match(e.notebook!.fields[0].hint, /an toàn.*nguồn.*ngày chụp/i);
});

test('textbook coordinate notation and rotated-map explanation agree with existing practice functions', () => {
  assert.equal(coordinateLabel(105, 20), '(20°B, 105°Đ)');
  assert.equal(coordinateLabel(-30, -15), '(15°N, 30°T)');
  for (const text of [authored('geo6-b01').topics[1].body.replace(/\s+/g,' ')]) {
    assert.match(text, /vĩ độ.*kinh độ/i);
    assert.match(text, /180°\s*Đ.*T/i);
    assert.match(text, /cực.*kinh độ.*duy nhất/i);
  }
  assert.match(getVisualLesson('geo6-b01')!.syntheticLabel!, /không biểu diễn khoảng cách km/i);
  assert.equal(mapDirection([0, 1], [0, 0], 90), 'Tây');
  assert.equal(mapDirection([0, 0], [0, 1], 90), 'Đông');
  assert.match(authored('geo6-b02').application.text, /phía Tây.*hướng Đông/i);
});

test('shared route case keeps centimetre conversion, distance difference and limits on travel time', () => {
  const c = bank.caseStudies.find(c => c.id === 'g6-case-01')!;
  assert.deepEqual(c.lessonIds, ['geo6-b01', 'geo6-b02', 'geo6-b03', 'geo6-b04']);
  const lengths = c.table!.rows.map(r => groundDistanceKm(Number(r[1]), 50_000));
  assert.deepEqual(lengths, [3, 4]);
  assert.equal(lengths[1] - lengths[0], 1);
  assert.deepEqual(c.statements.map(s => s.answer), [true, true, false, false]);
  assert.match(c.statements[1].explanation, /300 000 cm = 3 km/i);
  assert.match(c.statements[2].explanation, /4 − 3 = 1 km/i);
  assert.match(c.statements[3].explanation, /không cho tốc độ.*thời gian chờ/i);
  for (const text of [authored('geo6-b03').topics[0].body.replace(/\s+/g,' ')]) {
    assert.match(text, /kích thước/i);
    assert.match(text, /tỉ lệ số cũ không còn dùng để đo trực tiếp bằng cm/i);
  }
  assert.match(getVisualLesson('geo6-b03')!.syntheticLabel!, /không đo cm trực tiếp/i);
});
