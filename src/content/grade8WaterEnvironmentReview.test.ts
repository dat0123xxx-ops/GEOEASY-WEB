import assert from 'node:assert/strict';
import test from 'node:test';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[8];
const raw = (id: string) => bank.lessons.find(l => l.lessonId === id)!;

test('climate practice keeps independent chart samples and a complete synthetic K table with units', () => {
  const spec = getVisualLesson('geo8-b05')!, q = spec.exercise!, rows = q.table!.rows;
  assert.equal(spec.kind, 'climate');
  assert.match(spec.syntheticLabel!, /Đổi mẫu biểu đồ không đổi bảng K/i);
  const temps = rows.map(r => Number(r[1])), rain = rows.map(r => Number(r[2]));
  assert.deepEqual(rows.map(r => Number(r[0])), Array.from({ length: 12 }, (_, i) => i + 1));
  assert.equal(Math.max(...temps) - Math.min(...temps), 10);
  assert.equal(rain.reduce((a, b) => a + b, 0), 1430);
  assert.equal(rain.indexOf(Math.max(...rain)) + 1, 7);
  assert.match(q.options[q.answer], /10°C.*1 430\s*mm.*7.*250\s*mm/i);
});

test('basin allocation adds only independent needs and distinguishes inflow from storage', () => {
  const spec = getVisualLesson('geo8-b07')!, q = spec.exercise!;
  const demand = q.table!.rows.reduce((n, r) => n + Number(r[1]), 0);
  assert.equal(demand, 90);
  assert.match(q.options[q.answer], /90.*thiếu\s*10/i);
  assert.match(spec.syntheticLabel!, /không trùng nhau.*nước dùng nối tiếp/i);
  const inflow = bank.caseStudies.find(q => q.id === 'g8-case-final1-1')!;
  assert.equal(inflow.statements[1].answer, false);
  assert.match(inflow.statements[1].explanation, /trữ đầu mùa.*dòng vào\/ra/i);
  assert.match(raw('geo8-b06').topics[1].readingText, /nước vào hồ trong một kì.*lượng nước trữ.*thời điểm/i);
});

test('sea and common-topic textbook branches are restored without creating extra top-level sections', () => {
  const counts = (id: string) => getLessonDetailContent(id)!.sections.filter(s => !s.isApplication).map(s => s.subsections?.length ?? 0);
  assert.deepEqual(counts('geo8-b11'), [0, 0, 3]);
  assert.deepEqual(counts('geo8-b12'), [2, 0]);
  assert.deepEqual(counts('geo8-chude-64'), [2, 2, 2]);
  assert.deepEqual(counts('geo8-chude-65'), [0, 2, 4]);
  const history = raw('geo8-chude-65');
  assert.equal(history.textbookAlignment!.status, 'verified_outline');
  assert.equal(getLessonDetailContent(history.lessonId)!.reviewStatus, 'in_review');
  const last = history.topics[2].subtopics![3];
  assert.match(last.body, /1884–1945.*1945/si);
  assert.match(last.readingText, /hiện trạng.*pháp lí/i);
});

test('marine litter result is collection reduction and species counts do not measure genes or a sole cause', () => {
  const q = getVisualLesson('geo8-b12')!.exercise!, rows = q.table!.rows;
  const reduction = (Number(rows[0][1]) - Number(rows[1][1])) / Number(rows[0][1]) * 100;
  assert.equal(reduction, 30);
  assert.match(q.options[q.answer], /thu gom giảm 30 kg.*30%.*chưa biết rác phát sinh/i);
  const species = getVisualLesson('geo8-b10')!.exercise!;
  assert.equal(Number(species.table!.rows[0][1]) - Number(species.table!.rows[1][1]), 7);
  assert.match(species.options[species.answer], /7 loài.*chưa đo đủ đa dạng gen.*chứng minh đường gây/si);
  assert.match(species.explanation, /kiểm chứng nguyên nhân/i);
});

test('legal sea exercise keeps baseline, overlap assumption and sovereignty distinction', () => {
  const spec = getVisualLesson('geo8-b11')!, q = spec.exercise!;
  assert.match(spec.syntheticLabel!, /không có chồng lấn.*đường cơ sở/i);
  assert.match(q.explanation, /8 < 12.*40 > 12/i);
  assert.match(q.explanation, /chủ quyền.*quyền chủ quyền.*tài phán/i);
  assert.match(raw('geo8-b11').topics[2].subtopics![2].readingText, /32–33‰.*‰ là phần nghìn.*khác với % là phần trăm/i);
});
