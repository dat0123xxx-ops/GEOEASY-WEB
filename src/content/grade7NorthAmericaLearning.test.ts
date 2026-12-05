import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { GRADE_7_NORTH_AMERICA_VISUALS } from './grade7NorthAmericaLearning';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(item => item.lessonId === id)!;

test('North America revisions preserve section anchors and restore the four textbook resource branches', () => {
  for (const [id, count] of [['geo7-b13', 2], ['geo7-b14', 4], ['geo7-b15', 3]] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.map(s => s.id), [
      ...Array.from({ length: count }, (_, i) => `${id}-sgk-${i + 1}`), `${id}-application-sgk2`,
    ]);
    assert.equal(lesson.visualLearning, getVisualLesson(id));
    assert.ok(lesson.visualLearning!.sectionIds.every(id => lesson.sections.some(s => s.id === id)));
  }
  const parts = authored('geo7-b15').topics[2].subtopics!;
  assert.deepEqual(parts.map(s => s.title), ['đất', 'nước', 'rừng', 'khoáng sản'].map(name => `Phương thức khai thác bền vững tài nguyên ${name}`));
  assert.equal(authored('geo7-b15').topics[0].subtopics!.length, 2);
});

test('opposite-hemisphere latitude span uses addition and does not erase pre1492 communities', () => {
  const spec = getVisualLesson('geo7-b13')!;
  const rows = spec.exercise!.table!.rows;
  const signed = (value: string) => parseFloat(value) * (value.endsWith('B') ? 1 : -1);
  const span = signed(rows[0][1]) - signed(rows[1][1]);
  assert.equal(span, 126);
  assert.match(spec.exercise!.options[spec.exercise!.answer], /126° vĩ độ.*Đại Tây Dương.*đã có cư dân/i);
  assert.match(spec.syntheticLabel!, /không phải điểm giả định.*không tính các đảo/i);
  const quick = authored('geo7-b13').topics[1].readingText;
  assert.match(quick, /đã có cư dân.*bản địa.*không phải người châu Âu đầu tiên/i);
  assert.ok(authored('geo7-b13').topics[1].sourceIds.includes('g7-norse-site'));
});

test('mountain rainfall comparison holds elevation constant and keeps wind and inference limits', () => {
  const spec = getVisualLesson('geo7-b14')!;
  const e = spec.exercise!;
  const [p, q] = e.table!.rows;
  assert.equal(Number(p[2]), Number(q[2]));
  assert.equal(Number(p[3]) - Number(q[3]), 1400);
  assert.match(spec.syntheticLabel!, /giả định.*cùng vĩ độ.*tây sang đông.*một năm mô hình/i);
  assert.match(e.options[e.answer], /1 400 mm.*chưa đủ.*kiểu rừng/i);
  assert.match(e.explanation, /hướng gió đổi.*đón\/khuất gió.*xét lại/i);
});

test('urban share distinguishes denominator, absolute population and unavailable time change', () => {
  const spec = getVisualLesson('geo7-b15')!;
  const e = spec.exercise!;
  const number = (value: string) => Number(value.replace(',', '.'));
  const rows = e.table!.rows;
  const rates = rows.map(row => number(row[2]) / number(row[1]) * 100);
  assert.deepEqual(rates, [80, 80]);
  assert.ok(number(rows[0][2]) > number(rows[1][2]));
  assert.match(e.options[e.answer], /80%.*số dân đô thị lớn hơn.*chưa biết tốc độ/i);
  assert.match(e.explanation, /thêm mốc thời gian.*định nghĩa và phạm vi nhất quán/i);
  assert.match(spec.syntheticLabel!, /giả định.*Không phải.*SGK năm 2020/i);
});

test('the main lesson retains tropical climate, tundra distinction, dated urban data and resource conditions', () => {
  const nature = authored('geo7-b14').topics;
  assert.match(nature[1].readingText, /nhiệt đới ở phần phía nam.*khí đủ ẩm.*hướng gió/i);
  assert.match(nature[3].readingText, /Đới lạnh.*đài nguyên.*đới ôn hoà có rừng lá kim/i);
  const population = authored('geo7-b15').topics[0].subtopics!;
  assert.match(population[0].readingText, /cưỡng bức.*làm nô lệ/i);
  assert.match(population[1].readingText, /2020.*82,6%.*Tỉ lệ.*tổng dân số/i);
  const resources = authored('geo7-b15').topics[2].subtopics!;
  assert.match(resources[0].readingText, /phù hợp.*lợi nhuận.*giá bán và chi phí/i);
  assert.match(resources[1].readingText, /hệ sinh thái.*Ngũ Hồ.*theo dõi.*chất lượng/i);
  assert.match(resources[2].readingText, /rừng non cần thời gian.*chức năng và đa dạng sinh học/i);
  assert.match(resources[3].readingText, /có thể tác động (?:tới )?đất, nước.*cả vòng đời.*xử lí chất thải/i);
});

test('existing farm evidence compares reductions against B without inventing profit data', () => {
  const item = bank.caseStudies.find(item => item.id === 'g7-case-05')!;
  const [a, b] = item.table!.rows;
  assert.equal((Number(b[2]) - Number(a[2])) / Number(b[2]) * 100, 75);
  assert.equal((Number(b[3]) - Number(a[3])) / Number(b[3]) * 100, 20);
  assert.deepEqual(item.statements.map(item => item.answer), [true, false, true, false]);
  assert.match(item.statements[0].explanation, /75%.*so với.*B.*không phải.*bảo đảm/i);
  assert.match(item.statements[1].explanation, /ít hơn.*200 m³.*20%.*so với B/i);
  assert.match(item.statements[3].explanation, /doanh thu và chi phí/i);
  for (const spec of GRADE_7_NORTH_AMERICA_VISUALS) {
    const e = spec.exercise!;
    assert.equal(new Set(e.options).size, 4);
    assert.ok(e.table!.rows.every(row => row.length === e.table!.columns.length));
    assert.equal(getVisualLesson(spec.lessonId)?.reviewStatus, 'in_review');
  }
});
