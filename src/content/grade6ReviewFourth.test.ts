import assert from 'node:assert/strict';
import test from 'node:test';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[6];

test('local fieldwork restores the five textbook method branches in order without losing existing anchors', () => {
  const shared = [
    'a) Thành lập nhóm và lựa chọn nội dung',
    'b) Phân công nhiệm vụ cho các thành viên trong nhóm',
    'c) Xác định thời gian và địa điểm tham quan ở địa phương',
    'd) Thu thập tài liệu và xử lí tài liệu',
  ];
  for (const id of ['geo6-b26', 'geo6-b30']) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.deepEqual(lesson.sections.map(section => section.id), [`${id}-sgk-1`, `${id}-sgk-2`, `${id}-application-sgk2`]);
    assert.deepEqual(lesson.sections[1].subsections!.map(part => part.title), [
      ...shared, id === 'geo6-b26' ? 'đ) Viết báo cáo' : 'đ) Viết báo cáo và trình bày',
    ]);
    const collection = lesson.sections[1].subsections![3];
    assert.match(collection.paragraphs.join(' '), /thiếu.*(?:khác 0|không tự thay bằng 0)/i);
    assert.match(lesson.sections[1].subsections![4].paragraphs.join(' '), /chưa.*khảo sát.*kế hoạch|kế hoạch.*chưa.*khảo sát/i);
  }
  assert.equal(getLessonDetailContent('geo6-b26')!.sections[0].subsections!.length, 5);
  assert.equal(getLessonDetailContent('geo6-b30')!.sections[0].subsections!.length, 4);
  const climate = bank.lessons.find(item => item.lessonId === 'geo6-b26')!.topics[0].subtopics![1];
  assert.match(climate.readingText, /nhiều năm/i);
  assert.match(climate.readingText, /một buổi.*thời tiết|vài ngày.*thời tiết/i);
});

test('school water case distinguishes the remaining percentage, reduction and totals from meter readings', () => {
  const example = bank.caseStudies.find(item => item.id === 'g6-case-08')!;
  const table = example.table!;
  const water = table.columns.findIndex(label => label.includes('Nước dùng'));
  const [before, after] = table.rows.map(row => Number(row[water]));
  const reduction = before - after;
  const remainingPercent = after / before * 100;
  const reducedPercent = reduction / before * 100;
  assert.ok(table.columns[water].includes('m³'));
  assert.equal(reduction, Number(example.statements[0].text.match(/(\d+) m³/)![1]));
  assert.equal(remainingPercent, Number(example.statements[1].text.match(/(\d+)%/)![1]));
  assert.equal(remainingPercent + reducedPercent, 100);
  assert.notEqual(remainingPercent, reducedPercent);
  assert.equal(example.statements[0].answer, true);
  assert.equal(example.statements[1].answer, true);
  assert.equal(example.statements[2].answer, false);
  assert.match(example.passage, /không phải số chỉ đồng hồ ở một thời điểm/i);
  assert.match(example.statements[2].explanation, /không tách riêng.*từng biện pháp/i);
  assert.match(example.statements[3].explanation, /chưa bảo đảm mọi điều kiện giống nhau/i);
});

test('litter exercise correct option follows every table row without inferring culprit or cause', () => {
  const visual = getVisualLesson('geo6-b30')!;
  const exercise = visual.exercise!;
  const rows = exercise.table!.rows;
  assert.equal(rows.length, 3);
  assert.ok(rows.every(row => Number(row[1]) > Number(row[2])));
  assert.match(exercise.options[exercise.answer], /Trong ba lần đếm.*gần cổng.*nhiều.*gần vườn/i);
  assert.match(exercise.explanation, /không gán nguyên nhân/i);
  assert.match(visual.syntheticLabel!, /giả định/i);
  const notebook = exercise.notebook!;
  assert.equal(notebook.fields.length, 4);
  assert.match(notebook.fields[1].hint, /giả định không là kết quả/i);
  assert.match(notebook.fields[2].hint, /tách.*nguyên nhân/i);
});
