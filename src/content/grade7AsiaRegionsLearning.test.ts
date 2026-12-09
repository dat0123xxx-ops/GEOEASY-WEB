import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { GRADE_7_ASIA_REGIONS_VISUALS } from './grade7AsiaRegionsLearning';
import { getLessonDetailContent } from './lessonData';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(item => item.lessonId === id)!;

test('Asia regional lessons retain student outline anchors and return revised text to review', () => {
  for (const [id, sectionCount] of [['geo7-b07', 2], ['geo7-b08', 3]] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.map(section => section.id), [
      ...Array.from({ length: sectionCount }, (_, index) => `${id}-sgk-${index + 1}`),
      `${id}-application-sgk2`,
    ]);
    assert.ok(lesson.visualLearning!.sectionIds.every(id => lesson.sections.some(section => section.id === id)));
    assert.equal(lesson.visualLearning!.reviewStatus, 'in_review');
  }
  assert.deepEqual(authored('geo7-b07').topics[1].subtopics!.map(part => part.title), [
    'a) Khu vực Bắc Á', 'b) Khu vực Trung Á', 'c) Khu vực Tây Á',
    'd) Khu vực Nam Á', 'e) Khu vực Đông Á', 'g) Khu vực Đông Nam Á',
  ]);
  assert.equal(authored('geo7-b08').topics[0].subtopics!.length, 3);
});

test('regional the main lesson retains scope and physical differences instead of universal climate claims', () => {
  const [map, regions] = authored('geo7-b07').topics;
  assert.match(map.readingText, /SGK.*Bắc Á.*Trung Á.*Tây Á.*Nam Á.*Đông Á.*Đông Nam Á/i);
  assert.match(map.readingText, /Xi-bia của Liên bang Nga.*I-ran thuộc Nam Á/i);
  const parts = regions.subtopics!;
  assert.match(parts[0].readingText, /đồng bằng.*cao nguyên.*núi.*sông/i);
  assert.match(parts[1].body, /lưu vực hồ A-ran.*khai thác nước.*lượng nước.*tới hồ A-ran/i);
  assert.match(parts[2].readingText, /Sông ngòi.*thưa.*quản lí nguồn nước.*Dầu mỏ.*khí tự nhiên.*phân bố không đều/i);
  assert.match(parts[3].readingText, /SGK.*I-ran/i);
  assert.match(parts[3].readingText, /mưa khác.*vị trí.*hướng sườn/i);
  assert.match(parts[3].readingText, /núi cao.*nhiệt độ giảm.*độ cao/i);
  assert.match(parts[4].readingText, /phía tây có núi.*phía đông.*gió mùa.*Phía tây.*khô/i);
  assert.match(parts[5].readingText, /lượng mưa.*bão khác nhau theo vị trí/i);
});

test('GDP practice computes growth over the full interval and does not infer annual growth or income distribution', () => {
  const visual = GRADE_7_ASIA_REGIONS_VISUALS.find(item => item.lessonId === 'geo7-b08')!;
  const exercise = visual.exercise!;
  const [first, last] = exercise.table!.rows.map(row => Number(row[1]));
  const increase = (last - first) / first * 100;
  assert.equal(increase, 20);
  assert.equal(last / first, 1.2);
  assert.match(exercise.options[exercise.answer], new RegExp(`tăng ${increase}% trong cả khoảng 5 năm`));
  assert.match(exercise.explanation, /không cho biết.*từng năm.*nguyên nhân.*GDP\/người.*phân phối thu nhập/i);
  assert.match(visual.syntheticLabel!, /giả định.*giá so sánh.*không phải.*quốc gia thật/i);
  assert.equal(exercise.notebook!.fields.length, 4);
  for (const item of GRADE_7_ASIA_REGIONS_VISUALS) {
    assert.equal(new Set(item.exercise!.options).size, 4);
    assert.ok(item.exercise!.table!.rows.every(row => row.length === item.exercise!.table!.columns.length));
  }
  const quick = authored('geo7-b08').topics[0].subtopics![2].readingText;
  assert.match(quick, /tăng 20%, bằng 1,2 lần.*cả khoảng.*không phải mỗi năm/i);
  assert.match(quick, /Giá hiện hành.*biến động giá/i);
});

test('GDP case converts billions per million correctly while separating total size from per capita', () => {
  const example = bank.caseStudies.find(item => item.id === 'g7-case-04')!;
  const [m, n] = example.table!.rows;
  const perCapita = (row: (string | number)[]) => Number(row[1]) / Number(row[2]) * 1000;
  assert.equal(Number(m[1]) / Number(n[1]), 2);
  assert.equal(perCapita(m), 10_000);
  assert.equal(perCapita(n), 30_000);
  assert.ok(Number(m[1]) > Number(n[1]) && perCapita(m) < perCapita(n));
  assert.deepEqual(example.statements.map(item => item.answer), [true, true, false, false]);
  assert.match(example.passage, /giá hiện hành.*cùng một năm.*dân số thuộc cùng năm, cùng phạm vi/i);
  assert.match(example.statements[3].explanation, /không phải thu nhập từng người thực nhận/i);
  const sources = authored('geo7-b08').topics[0].subtopics![1];
  assert.match(sources.readingText, /số liệu.*chỉ tiêu.*năm.*phạm vi.*đơn vị.*cơ sở giá/i);
  assert.match(sources.readingText, /(?:không ghép GDP theo tỉ giá.*PPP|GDP theo tỉ giá.*GDP theo PPP.*phân biệt|phân biệt GDP theo tỉ giá.*GDP theo sức mua tương đương \(PPP\))/i);
});
