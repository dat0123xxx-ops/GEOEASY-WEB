import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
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
  const worked = lesson.topics[0].body.match(/(\d+)\s*−\s*\(−(\d+)\)\s*=\s*(\d+)°\s*C/)!;
  assert(worked,'Keep the worked example with a negative minimum');
  const highest=Number(worked[1]),lowest=-Number(worked[2]);
  assert.equal(highest-lowest,Number(worked[3]));
  assert.equal(highest-lowest,22);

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
  assert.match(scenario.passage, /xác nhận.*đủ mười hai tháng/i);
  assert.match(scenario.passage, /Chưa có lượng mưa của tám tháng/i);
  assert.deepEqual(scenario.statements.map(statement => statement.answer), [true, true, false, false]);
  assert.match(scenario.statements[2].explanation, /không được tự thay số liệu thiếu bằng 0/i);
  assert.match(scenario.statements[3].explanation, /Dữ liệu một năm không đủ/i);
});

test('the main lesson retains indoor shaking conditions, humidity limits and distinct climate responses', () => {
  const earthquake = authored('geo6-b12').topics[1];
  assert.ok(earthquake.sourceIds.includes('g6-cdc-quake'));
  assert.match(earthquake.readingText, /lớp học rung lắc/i);
  assert.match(earthquake.readingText, /che đầu và cổ.*bám giữ/i);
  assert.match(earthquake.readingText, /không chạy ra ngoài.*không dùng thang máy/i);
  const humidity = authored('geo6-b16').topics[1].subtopics![0].readingText;
  assert.match(humidity, /độ ẩm tương đối.*%.*nhiệt độ/i);
  assert.match(humidity, /100%.*không.*bảo đảm.*mưa/i);
  const climate = authored('geo6-b17');
  assert.match(climate.topics[0].readingText, /chuỗi nhiều thập kỉ.*một ngày.*chưa đủ/i);
  assert.match(climate.topics[2].subtopics![1].readingText, /Giảm nhẹ.*giảm phát thải.*tăng hấp thụ/i);
  assert.match(climate.topics[2].subtopics![1].readingText, /Thích ứng.*điều chỉnh.*giảm rủi ro/i);
  assert.match(getVisualLesson('geo6-b18')!.syntheticLabel!, /giả định trong một năm/i);
  assert.match(getVisualLesson('geo6-b18')!.syntheticLabel!, /không phải số liệu quan trắc/i);
});
