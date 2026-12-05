import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { GRADE_7_SOUTH_AMERICA_VISUALS } from './grade7SouthAmericaLearning';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(item => item.lessonId === id)!;

test('South America revisions keep section anchors and the five climate branches', () => {
  for (const [id, count] of [['geo7-b16', 3], ['geo7-b17', 2]] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.map(s => s.id), [
      ...Array.from({ length: count }, (_, i) => `${id}-sgk-${i + 1}`), `${id}-application-sgk2`,
    ]);
    assert.equal(lesson.visualLearning, getVisualLesson(id));
    assert.ok(lesson.visualLearning!.sectionIds.every(id => lesson.sections.some(s => s.id === id)));
  }
  assert.deepEqual(authored('geo7-b16').topics[0].subtopics!.map(s => s.title), ['xích đạo', 'cận xích đạo', 'nhiệt đới', 'cận nhiệt', 'ôn đới'].map(name => `Đới khí hậu ${name}`));
  assert.deepEqual(authored('geo7-b17').topics.map(s => s.subtopics!.length), [3, 2]);
});

test('Andes evidence compares height and temperature without inventing universal vegetation thresholds', () => {
  const spec = getVisualLesson('geo7-b16')!;
  const e = spec.exercise!;
  const [p, , r] = e.table!.rows;
  assert.equal(Number(r[1]) - Number(p[1]), 3000);
  assert.equal(Number(p[2]) - Number(r[2]), 18);
  assert.ok(e.table!.rows.every((row, i, rows) => i === 0 || Number(row[1]) > Number(rows[i - 1][1]) && Number(row[2]) < Number(rows[i - 1][2])));
  assert.match(e.options[e.answer], /tăng 3 000 m.*giảm 18°C.*chưa đủ.*đai thực vật/i);
  assert.match(spec.syntheticLabel!, /giả định.*Không phải.*hình sườn đông Pê-ru.*không phải quy tắc/i);
  const quick = authored('geo7-b16').topics[2].readingText;
  assert.match(quick, /sườn đông.*Pê-ru.*rừng nhiệt đới.*rừng lá rộng.*rừng lá kim.*đồng cỏ.*đồng cỏ núi cao.*băng tuyết/i);
  assert.match(quick, /không đại diện.*toàn.*An-đét/i);
});

test('paired land-cover evidence conserves area and distinguishes gross transitions from net change', () => {
  const spec = getVisualLesson('geo7-b17')!;
  const e = spec.exercise!;
  const cells = e.table!.rows.map(row => row.slice(1).map(Number));
  const beforeForest = cells[0][0] + cells[0][1];
  const afterForest = cells[0][0] + cells[1][0];
  assert.equal(cells.flat().reduce((a, b) => a + b), 1000);
  assert.equal(beforeForest, 800);
  assert.equal(afterForest, 750);
  assert.equal(cells[0][1], 100);
  assert.equal(cells[1][0], 50);
  assert.equal(beforeForest - afterForest, cells[0][1] - cells[1][0]);
  assert.match(e.options[e.answer], /100 ha.*50 ha.*giảm chung 50 ha.*chưa biết nguyên nhân hay chất lượng/i);
  assert.match(spec.syntheticLabel!, /mỗi khoảnh được theo dõi.*không phải định nghĩa kiểm kê chính thức.*chưa có nguyên nhân/i);
  assert.match(e.explanation, /chưa cho tác nhân.*không thể.*phục hồi đủ chất lượng/i);
});

test('forest case separates regional share, percentage points and relative loss without an annual rate', () => {
  const item = bank.caseStudies.find(item => item.id === 'g7-case-06')!;
  const rows = item.table!.rows;
  const before = rows.reduce((n, row) => n + Number(row[1]), 0);
  const after = rows.reduce((n, row) => n + Number(row[2]), 0);
  assert.equal(before, 10000);
  assert.equal(after, before);
  assert.equal(Number(rows[0][2]) / after * 100, 74);
  const loss = Number(rows[0][1]) - Number(rows[0][2]);
  assert.equal(loss / before * 100, 6);
  assert.equal(loss / Number(rows[0][1]) * 100, 7.5);
  assert.deepEqual(item.statements.map(s => s.answer), [true, true, false, false]);
  assert.match(item.statements[2].explanation, /6 điểm phần trăm.*7,5%.*không cho số năm/i);
  assert.match(item.statements[3].explanation, /chưa xác định đường chuyển đổi từng khoảnh hay tác nhân/i);
});

test('the main lesson retains dated textbook scope and original culture, water and restoration limits', () => {
  const l = authored('geo7-b17');
  assert.match(l.topics[0].subtopics![0].readingText, /cưỡng bức.*làm nô lệ/i);
  assert.match(l.topics[0].subtopics![1].readingText, /2020.*80%.*Trung và Nam Mỹ.*màu nền.*điểm.*chưa cho biết tốc độ/i);
  assert.match(l.topics[0].subtopics![2].readingText, /ngôn ngữ bản địa.*nhiều ngôn ngữ khác.*Bahia/i);
  const forest = l.topics[1].subtopics!;
  assert.match(forest[0].readingText, /thoát hơi nước.*tuần hoàn nước/i);
  assert.match(forest[0].readingText, /lượng mưa.*hoàn lưu(?: khí quyển)?, biển và địa hình/i);
  assert.match(forest[1].readingText, /Bra-xin.*1970.*2019.*610 000 km²/i);
  assert.match(forest[1].readingText, /(?:số liệu này chỉ phần ở Bra-xin|không phải.*diện tích toàn A-ma-dôn)/i);
  assert.match(forest[1].readingText, /không phải.*giảm mỗi năm/i);
  assert.equal(Math.round((4 - 3.39) * 1000000), 610000);
  assert.match(forest[1].readingText, /tái sinh.*trồng loài phù hợp.*theo dõi đất, nước, (?:các )?loài.*người bản địa.*cộng đồng/i);
  assert.match(authored('geo7-b16').topics[0].subtopics![2].readingText, /An-đét cản ẩm và dòng biển lạnh/i);
  for (const spec of GRADE_7_SOUTH_AMERICA_VISUALS) {
    const e = spec.exercise!;
    assert.equal(new Set(e.options).size, 4);
    assert.ok(e.table!.rows.every(row => row.length === e.table!.columns.length));
    assert.equal(getVisualLesson(spec.lessonId)?.reviewStatus, 'in_review');
  }
});
