import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

test('grade8 terrain and climate keep existing section anchors and restore textbook branches', () => {
  const terrain = getLessonDetailContent('geo8-b02')!;
  assert.deepEqual(terrain.sections.slice(0, 3).map(s => s.id), ['geo8-b02-sgk-1', 'geo8-b02-sgk-2', 'geo8-b02-sgk-3']);
  assert.deepEqual(terrain.sections.slice(0, 3).map(s => s.subsections!.length), [4, 3, 2]);
  assert.deepEqual(terrain.sections[2].subsections!.map(s => s.title), ['a) Đối với phân hoá tự nhiên', 'b) Đối với khai thác kinh tế']);
  const climate = getLessonDetailContent('geo8-b04')!;
  assert.deepEqual(climate.sections[1].subsections!.map(s => s.title), ['a) Phân hoá theo chiều bắc – nam', 'b) Phân hoá theo chiều đông – tây', 'c) Phân hoá theo độ cao']);
  for (const lesson of [terrain, climate]) for (const section of lesson.sections) for (const part of section.subsections ?? []) {
    assert.ok(part.paragraphs.length && part.summaryPoints.length);
  }
});

test('terrain evidence cannot turn a height difference into slope or mineral reserves', () => {
  const q = getVisualLesson('geo8-b02')!.exercise!;
  const rows = q.table!.rows;
  const difference = Number(rows[0][1]) - Number(rows[1][1]);
  assert.match(q.options[q.answer], new RegExp(`${difference} m`));
  assert.match(q.options[q.answer], /thiếu khoảng cách ngang/);
  assert.match(q.explanation, /bằng chứng địa chất/);
  const bankCase = GRADE_LEARNING_CONTENT[8].caseStudies.find(q => q.id === 'g8-case-mid1-1')!;
  assert.equal(bankCase.statements[3].answer, false);
  assert.match(bankCase.statements[3].explanation, /thăm dò địa chất/);
});

test('recycling comparison conserves finished metal and does not equate it to ore', () => {
  const q = getVisualLesson('geo8-b03')!.exercise!;
  const [a, b] = q.table!.rows;
  for (const row of [a, b]) assert.equal(Number(row[1]) + Number(row[2]), Number(row[3]));
  assert.equal(Number(a[3]), Number(b[3]));
  const saved = Number(a[1]) - Number(b[1]);
  assert.match(q.options[q.answer], new RegExp(`${saved} đơn vị kim loại mới`));
  assert.match(q.explanation, /hàm lượng và hiệu suất/);
  assert.match(getVisualLesson('geo8-b03')!.syntheticLabel!, /thu hồi đã dùng được/);
});

test('climate case derives extrema and total from all months without treating synthetic data as a trend', () => {
  const q = GRADE_LEARNING_CONTENT[8].caseStudies.find(q => q.id === 'g8-case-mid1-2')!;
  const rows = q.table!.rows;
  const temps = rows.map(row => Number(row[1]));
  const rain = rows.map(row => Number(row[2]));
  assert.deepEqual(rows.map(row => Number(row[0])), Array.from({ length: 12 }, (_, i) => i + 1));
  assert.equal(Math.max(...temps) - Math.min(...temps), 10);
  assert.equal(rain.reduce((a, b) => a + b, 0), 1430);
  assert.equal(Number(rows[rain.indexOf(Math.max(...rain))][0]), 7);
  assert.deepEqual(q.statements.map(s => s.answer), [true, false, false, true]);
  assert.match(q.statements[3].explanation, /giả định.*chưa xác định.*xu thế/);
  const climate = GRADE_LEARNING_CONTENT[8].lessons.find(l => l.lessonId === 'geo8-b04')!;
  assert.match(climate.topics[0].subtopics![2].summary, /Tín phong.*khác khối khí/);
  assert.match(climate.topics[1].subtopics![1].summary, /không cố định đông luôn ẩm hơn tây/);
});

test('grade6 closing lessons keep averages, historical years and natural-zone limits in quick mode', () => {
  const bank = GRADE_LEARNING_CONTENT[6];
  const summaries = (id: string) => bank.lessons.find(l => l.lessonId === id)!.topics.map(t => t.summary).join(' ');
  assert.match(summaries('geo6-b22'), /theo thể tích.*không cố định/);
  assert.match(summaries('geo6-b25'), /không trùng mọi vĩ tuyến/);
  assert.match(summaries('geo6-b27'), /2018.*không phải hiện tại/);
  assert.match(summaries('geo6-b27'), /trung bình không mô tả từng ô/);
  assert.match(summaries('geo6-b29'), /mỗi đơn vị chưa chắc giảm tổng khai thác/);
  assert.match(getVisualLesson('geo6-b27')!.syntheticLabel!, /không đổi theo A\/B/);
});

test('territory quick mode distinguishes legal rights and keeps a dated administrative example', () => {
  const lesson = GRADE_LEARNING_CONTENT[8].lessons.find(l => l.lessonId === 'geo8-b01')!;
  const topic = lesson.topics[1];
  assert.match(topic.summary, /34 tỉnh\/thành.*2025/);
  assert.match(topic.summary, /Nội thuỷ\/lãnh hải: chủ quyền/);
  assert.match(topic.summary, /đặc quyền kinh tế\/thềm lục địa: quyền chủ quyền, tài phán/);
  assert.ok(topic.sourceIds.includes('sea-law'));
});
