import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { GRADE_7_OCEANIA_ANTARCTICA_VISUALS } from './grade7OceaniaAntarcticaLearning';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(l => l.lessonId === id)!;

test('Oceania and Antarctica retain section anchors, textbook branches and review gates', () => {
  for (const id of ['geo7-b18', 'geo7-b19']) {
    const detail = getLessonDetailContent(id)!;
    assert.equal(detail.reviewStatus, 'in_review');
    assert.equal(detail.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(detail.sections.map(s => s.id), [
      ...Array.from({ length: 4 }, (_, i) => `${id}-sgk-${i + 1}`), `${id}-application-sgk2`,
    ]);
    assert.equal(detail.visualLearning, getVisualLesson(id));
    assert.ok(detail.visualLearning!.sectionIds.every(id => detail.sections.some(s => s.id === id)));
    const counts = authored(id).topics.map(t => t.subtopics?.length ?? 0);
    assert.deepEqual(counts, id === 'geo7-b18' ? [0, 3, 2, 0] : [0, 0, 2, 0]);
  }
});

test('water budget reserves all fixed needs before irrigation and keeps units', () => {
  const spec = getVisualLesson('geo7-b18')!;
  const e = spec.exercise!;
  const [supply, homes, environment, plan] = e.table!.rows.map(row => Number(row[1]));
  const remaining = supply - homes - environment;
  assert.equal(remaining, 40);
  assert.equal(plan - remaining, 10);
  assert.equal(homes + environment + plan, 110);
  assert.match(e.options[e.answer], /40 nghìn m³.*50 vượt 10 nghìn m³/i);
  assert.match(spec.syntheticLabel!, /Cùng một mùa.*không chồng lặp.*gộp tổn thất.*không có nguồn bổ sung/i);
  assert.match(e.explanation, /không tự chứng minh đủ nước.*nếu diện tích tăng/i);
});

test('sea-ice comparison matches months and never infers volume or a climate trend from two years', () => {
  const spec = getVisualLesson('geo7-b19')!;
  const e = spec.exercise!;
  const [a, b] = e.table!.rows;
  assert.equal(Number(a[2]) - Number(b[2]), 1);
  assert.equal(Number(a[2]) - Number(a[1]), 12);
  assert.equal(Number(b[2]) - Number(b[1]), 12);
  assert.match(e.options[e.answer], /Tháng 9.*cùng tháng.*1 triệu km².*chưa xác định xu thế khí hậu dài hạn/i);
  assert.match(spec.syntheticLabel!, /trung bình tháng.*cùng vùng và phương pháp.*không phải phạm vi có băng.*thể tích hay băng lục địa/i);
  assert.match(e.explanation, /không đo độ dày, thể tích, băng lục địa hoặc mực nước biển/i);
});

test('existing cases keep density and seasonal area calculations distinct from causal claims', () => {
  const density = bank.caseStudies.find(q => q.id === 'g7-case-07')!;
  assert.deepEqual(density.statements.map(s => s.answer), [true, false, true, false]);
  assert.match(density.statements[0].explanation, /600 000 ÷ 10 000 = 60 người\/km²/i);
  assert.match(density.statements[1].explanation, /50 000 ÷ 10 000 = 5 người\/km²/i);
  assert.match(density.statements[3].explanation, /không chứng minh lượng mưa là nguyên nhân duy nhất/i);
  const ice = bank.caseStudies.find(q => q.id === 'g7-case-08')!;
  const [feb, sep] = ice.table!.rows.map(row => Number(row[1]));
  assert.equal(sep / feb, 5);
  assert.equal(sep - feb, 12);
  assert.deepEqual(ice.statements.map(s => s.answer), [true, false, true, false]);
  assert.match(ice.statements[1].explanation, /không đo băng lục địa hoặc độ dày/i);
  assert.match(ice.statements[3].explanation, /chu kì mùa.*chưa xác định xu thế khí hậu dài hạn/i);
});

test('the main lessons preserve geographic scope, dated population, ice origins and conditional scenarios', () => {
  const oceania = authored('geo7-b18');
  assert.match(oceania.topics[0].readingText, /gồm lục địa.*vùng đảo.*không đại diện/i);
  assert.match(oceania.topics[2].subtopics![0].readingText, /Can-bê-ra.*nội địa.*2020.*25,5 triệu.*3 người\/km².*86%/i);
  assert.match(oceania.topics[2].subtopics![1].readingText, /các cộng đồng.*trước khi người châu Âu đến.*đa văn hoá/i);
  assert.match(oceania.topics[3].readingText, /cân đối nguồn nước.*sinh hoạt.*hệ sinh thái.*sản xuất/i);
  assert.match(oceania.topics[3].readingText, /(?:nguồn nước cùng kì|sản xuất trong cùng thời kì)/i);
  assert.match(oceania.topics[3].readingText, /tiết kiệm nước.*một ruộng.*chưa bảo đảm tổng (?:lượng )?nước lấy.*giảm.*nếu diện tích.*tăng/i);
  const antarctica = authored('geo7-b19');
  assert.match(antarctica.topics[0].readingText, /kí ngày 1\/12\/1959.*hiệu lực năm 1961/i);
  assert.match(antarctica.topics[2].subtopics![0].readingText, /băng lục địa.*tuyết.*nén/i);
  assert.match(antarctica.topics[2].subtopics![0].readingText, /băng biển hình thành.*nước biển đóng băng/i);
  assert.match(antarctica.topics[2].subtopics![1].readingText, /Điều 7.*cấm.*trừ nghiên cứu khoa học/i);
  assert.match(antarctica.topics[3].readingText, /kịch bản.*khả năng thay đổi.*điều kiện.*thời hạn.*các vùng.*khác nhau/i);
  assert.match(antarctica.topics[3].readingText, /xu thế.*dữ liệu nhiều năm.*cùng mùa, vùng, đại lượng và phương pháp/i);
  assert.ok(!antarctica.topics.some(t => t.sourceIds.includes('g7-asia-climate')));
  for (const spec of GRADE_7_OCEANIA_ANTARCTICA_VISUALS) {
    const e = spec.exercise!;
    assert.equal(new Set(e.options).size, 4);
    assert.ok(e.table!.rows.every(row => row.length === e.table!.columns.length));
    assert.equal(getVisualLesson(spec.lessonId)?.reviewStatus, 'in_review');
  }
});
