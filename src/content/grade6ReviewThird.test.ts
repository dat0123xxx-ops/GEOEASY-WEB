import assert from 'node:assert/strict';
import test from 'node:test';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[6];
const authored = (id: string) => bank.lessons.find(lesson => lesson.lessonId === id)!;

test('salinity per mille, seawater mass and percentage describe the same concentration', () => {
  const topic = authored('geo6-b21').topics[1].subtopics![0];
  const perMille = Number(topic.body.match(/khoảng (\d+)‰/)![1]);
  const seawater = Number(topic.body.match(/(\d+) kg nước biển/)![1])*1000;
  const salt = Number(topic.body.match(/khoảng (\d+) g muối/)![1]);
  const percentage = Number(topic.body.match(/tương đương ([\d,]+)%/)![1].replace(',', '.'));
  assert.equal(salt / seawater * 1000, perMille);
  assert.equal(salt * 100, percentage * seawater);
  assert.notEqual(percentage, perMille, 'per mille must not silently turn into percent');
  assert.match(topic.readingText, new RegExp(String(perMille) + '‰'));
  assert.match(topic.readingText, new RegExp(String(percentage).replace('.', ',') + '%'));
  assert.match(topic.readingText, /1 kg nước biển/i);
});

test('cover experiment answers agree with the table while covered soil still erodes', () => {
  const example = bank.caseStudies.find(item => item.id === 'g6-case-06')!;
  const table = example.table!;
  const column = table.columns.findIndex(label => label.includes('Đất bị cuốn'));
  const p = Number(table.rows.find(row => row[0] === 'P')![column]);
  const q = Number(table.rows.find(row => row[0] === 'Q')![column]);
  assert.ok(table.columns[column].includes('(g)'));
  assert.equal(example.statements[0].answer, q > p);
  assert.equal(q / p, 4);
  assert.match(example.statements[1].text, /gấp bốn lần/i);
  assert.equal(example.statements[1].answer, q / p === 4);
  assert.ok(p > 0, 'the covered tray does not demonstrate zero erosion');
  assert.equal(example.statements[2].answer, false);
  assert.match(example.passage, /một lần.*không đại diện/i);
  assert.match(example.statements[2].explanation, /chưa đại diện/i);
  assert.match(example.statements[1].explanation, /không phải kết luận phổ quát/i);
});

test('main lessons and visual feedback retain the limits that prevent invalid inference', () => {
  const river = authored('geo6-b20');
  assert.match(river.topics[0].subtopics![0].readingText, /nhận mưa thường.*mùa mưa/i);
  assert.match(river.topics[1].readingText, /không.*(?:sạch|uống)/i);
  assert.match(river.topics[1].readingText, /có thể.*sụt lún/i);
  const ocean = authored('geo6-b21');
  assert.match(ocean.topics[0].readingText, /SGK.*(?:bốn|4).*Nam Đại Dương/i);
  assert.match(ocean.topics[2].subtopics![0].readingText, /Sóng.*gió.*Sóng thần.*dịch chuyển đột ngột/i);
  assert.match(ocean.topics[2].subtopics![1].readingText, /gió, bão.*chu kì.*nhận biết triều/i);
  assert.match(ocean.topics[2].subtopics![2].readingText, /so với nước xung quanh/i);
  assert.match(authored('geo6-b23').topics[0].readingText, /biển sâu.*sinh vật/i);
  assert.match(getVisualLesson('geo6-b23')!.exercise!.explanation, /Không thể.*B không có sinh vật/i);
  assert.match(authored('geo6-b24').topics[1].readingText, /rừng.*không.*mọi.*lũ/i);
  for (const id of ['geo6-b20', 'geo6-b21', 'geo6-b23', 'geo6-b24']) {
    const visual = getVisualLesson(id)!;
    assert.equal(visual.reviewStatus, 'in_review');
    assert.match(visual.syntheticLabel!, /giả định/i);
  }
});
