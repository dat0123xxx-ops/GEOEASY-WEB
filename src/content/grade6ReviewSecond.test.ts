import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[6];
const authored = (id: string) => bank.lessons.find(lesson => lesson.lessonId === id)!;

test('second grade 6 review preserves topic/application anchors, textbook branches and pending approval', () => {
  for (const [id, count] of [['geo6-b12', 2], ['geo6-b16', 2], ['geo6-b17', 3], ['geo6-b18', 2]] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.deepEqual(lesson.sections.map(section => section.id), [
      ...Array.from({ length: count }, (_, index) => `${id}-sgk-${index + 1}`), `${id}-application-sgk2`,
    ]);
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.sections.at(-1)?.isApplication, true);
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.textbookAlignment?.sourceIds, ['g6-reader-h26']);
  }
  assert.deepEqual(authored('geo6-b16').topics.map(topic => topic.subtopics?.length), [2, 2]);
  assert.equal(authored('geo6-b17').topics[2].subtopics?.length, 2);
});

test('thermometer averages, three-day rainfall and the negative-temperature example have correct independent arithmetic', () => {
  const exercise = getVisualLesson('geo6-b16')!.exercise!;
  const table = exercise.table!;
  const column = table.columns.findIndex(label => label.includes('Nhiệt độ'));
  const temperatures = table.rows.map(row => Number(row[column]));
  const mean = temperatures.reduce((sum, value) => sum + value, 0) / temperatures.length;
  assert.equal(Number(exercise.options[exercise.answer].match(/\d+/)![0]), mean);
  assert.equal(mean, 25);
  assert.ok(table.columns.some(label => label.includes('(%)')));

  const question = bank.mcq.find(item => item.id === 'g6-mcq-030')!;
  const values = question.question.match(/(\d+), (\d+) và (\d+) mm/)!.slice(1).map(Number);
  const correct = Number(question.options.find(option => option.id === question.answer)!.text.match(/\d+/)![0]);
  assert.equal(values.reduce((sum, value) => sum + value, 0), correct);
  assert.equal(correct, 35);

  const lesson = authored('geo6-b18');
  const highest = Number(lesson.application.text.match(/cao nhất trong năm là (\d+) °C/)![1]);
  const lowest = -Number(lesson.application.text.match(/thấp nhất là −(\d+) °C/)![1]);
  const worked = lesson.topics[0].body.match(/14 − \(−8\) = (\d+) °C/)!;
  assert.equal(highest - lowest, Number(worked[1]));
  assert.equal(highest - lowest, 22);
});

test('partial-year case distinguishes confirmed annual temperature extremes from incomplete rainfall and climate trends', () => {
  const scenario = bank.caseStudies.find(item => item.id === 'g6-case-04')!;
  const rows = scenario.table!.rows;
  const temperatures = rows.map(row => Number(row[1]));
  const rain = rows.reduce((sum, row) => sum + Number(row[2]), 0);
  const amplitude = Math.max(...temperatures) - Math.min(...temperatures);
  assert.equal(amplitude, Number(scenario.statements[0].text.match(/(\d+)°C/)![1]));
  assert.equal(rain, Number(scenario.statements[1].text.match(/(\d+) mm/)![1]));
  assert.equal(rows.length, 4);
  assert.match(scenario.passage, /xác nhận.*đủ mười hai tháng/);
  assert.match(scenario.passage, /Chưa có lượng mưa của tám tháng/);
  assert.deepEqual(scenario.statements.map(statement => statement.answer), [true, true, false, false]);
  assert.match(scenario.statements[2].explanation, /không được tự thay số liệu thiếu bằng 0/);
  assert.match(scenario.statements[3].explanation, /Dữ liệu một năm không đủ/);
});

test('quick mode retains indoor shaking conditions, humidity limits and distinct climate responses', () => {
  const earthquake = authored('geo6-b12').topics[1];
  assert.ok(earthquake.sourceIds.includes('g6-cdc-quake'));
  assert.match(earthquake.summary, /Trong lớp khi đang rung/);
  assert.match(earthquake.summary, /che đầu\/cổ.*bám giữ/);
  assert.match(earthquake.summary, /không chạy ra ngoài, không dùng thang máy/);
  const humidity = authored('geo6-b16').topics[1].subtopics![0].summary;
  assert.match(humidity, /độ ẩm tương đối \(%\).*phụ thuộc nhiệt độ/);
  assert.match(humidity, /100% không bảo đảm có mưa/);
  const climate = authored('geo6-b17');
  assert.match(climate.topics[0].summary, /Một ngày hay một năm không đủ/);
  assert.match(climate.topics[2].subtopics![1].summary, /Giảm nhẹ: giảm phát thải\/tăng hấp thụ/);
  assert.match(climate.topics[2].subtopics![1].summary, /Thích ứng: điều chỉnh để giảm rủi ro/);
  assert.match(getVisualLesson('geo6-b18')!.syntheticLabel!, /giả định trong một năm/);
  assert.match(getVisualLesson('geo6-b18')!.syntheticLabel!, /không phải số liệu quan trắc/);
});
