import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[6];
const ids = ['geo6-b07', 'geo6-b08', 'geo6-b09', 'geo6-b10'];
const authored = (id: string) => bank.lessons.find(lesson => lesson.lessonId === id)!;
const utcOffset = (value: string) => Number(value.match(/UTC([+-]\d+)/)![1]);
const convertHour = (hour: number, origin: number, destination: number) => {
  const total = hour + destination - origin;
  return { hour: (total % 24 + 24) % 24, dayShift: Math.floor(total / 24) };
};

test('reviewed grade 6 lessons keep stable knowledge/application anchors and stay in teacher review', () => {
  for (const id of ids) {
    const detail = getLessonDetailContent(id)!;
    assert.equal(detail.reviewStatus, 'in_review', id);
    assert.deepEqual(detail.sections.map(section => section.id), [`${id}-sgk-1`, `${id}-sgk-2`, `${id}-application-sgk2`]);
    assert.equal(detail.sections[2].isApplication, true);
    assert.equal(detail.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(detail.textbookAlignment?.sourceIds, ['g6-reader-h26']);
  }
  assert.deepEqual(authored('geo6-b07').topics[1].subtopics?.map(part => part.title), ['a) Ngày đêm luân phiên', 'b) Giờ trên Trái Đất', 'c) Sự lệch hướng chuyển động của vật thể']);
  assert.equal(authored('geo6-b08').topics[1].subtopics?.length, 2);
  assert.equal(authored('geo6-b09').topics[0].subtopics?.length, 2);
});

test('fixed UTC exercises and the shared true-false case retain numerically correct hours and dates', () => {
  const question = bank.mcq.find(item => item.id === 'g6-mcq-014')!;
  const zones = [...question.question.matchAll(/UTC([+-]\d+)/g)].map(match => Number(match[1]));
  const originHour = Number(question.question.match(/A là (\d+) giờ/)![1]);
  const answerHour = Number(question.options.find(option => option.id === question.answer)!.text.match(/\d+/)![0]);
  assert.deepEqual(convertHour(originHour, zones[0], zones[1]), { hour: answerHour, dayShift: 0 });

  const exercise = getVisualLesson('geo6-b07')!.exercise!;
  const [origin, destination] = exercise.table!.rows;
  const result = convertHour(Number(origin[2].match(/^\d+/)![0]), utcOffset(origin[1]), utcOffset(destination[1]));
  assert.deepEqual(result, { hour: 3, dayShift: 1 });
  assert.equal(exercise.options[exercise.answer], '03:00, thứ Ba');

  const scenario = bank.caseStudies.find(item => item.id === 'g6-case-02')!;
  const [a, b] = scenario.table!.rows;
  const start = scenario.passage.match(/(\d+) giờ ngày (\d+)/)!;
  const other = convertHour(Number(start[1]), utcOffset(String(a[2])), utcOffset(String(b[2])));
  assert.deepEqual(other, { hour: 11, dayShift: 0 });
  assert.match(scenario.statements[1].text, /11 giờ cùng ngày/i);
  assert.equal(scenario.statements[1].answer, true);
  assert.match(scenario.passage, /đới ôn hoà/i);
});

test('the integrated main lesson retains scientific reference angles, season scope, magnetic north and physical layer states', () => {
  const text = (part:{body:string})=>part.body.replace(/\s+/g,' ');
  const rotation = authored('geo6-b07');
  const angles = [...rotation.topics[0].body.matchAll(/(\d+)°(\d+)′/g)].map(match => Number(match[1]) + Number(match[2]) / 60);
  assert.equal(angles[0] + angles[1], 90, 'The tilt to the orbital plane and its normal must be complementary.');
  assert.match(text(rotation.topics[0]), /mặt phẳng quỹ đạo/i);
  assert.match(text(rotation.topics[1].subtopics![1]), /từ 24 giờ trở lên.*sang ngày sau.*âm.*về ngày trước/i);
  assert.match(text(rotation.topics[1].subtopics![2]), /lệch phải ở bán cầu Bắc.*lệch trái ở bán cầu Nam/i);
  assert.match(text(rotation.topics[1].subtopics![2]), /theo chiều vật đang chuyển động/i);
  const seasons = authored('geo6-b08').topics[1].subtopics!;
  assert.match(text(seasons[0]), /Bốn mùa rõ nhất ở ôn đới/i);
  assert.match(text(seasons[0]), /không (?:phải )?do cả Trái Đất gần hoặc xa Mặt Trời/i);
  assert.match(text(seasons[1]), /Xích đạo.*gần 12 giờ/i);
  assert.match(text(seasons[1]), /[Vv]ùng cực/i);
  assert.match(text(authored('geo6-b09').topics[0].subtopics![0]), /Bắc từ.*lệch.*Bắc địa lí/i);
  const structure = authored('geo6-b10');
  assert.match(text(structure.topics[0]), /chủ yếu.*rắn/i);
  assert.match(text(structure.topics[0]), /Nhân ngoài lỏng, nhân trong rắn/i);
  assert.match(text(structure.topics[0]), /áp suất/i);
  assert.match(text(structure.topics[1]), /vỏ và phần trên cùng cứng của man-ti/i);
});

test('grade 6 visual tasks disclose their limits and separate solar-model time from fixed UTC clocks', () => {
  const rotation = getVisualLesson('geo6-b07')!;
  assert.match(rotation.syntheticLabel!, /giờ Mặt Trời lí tưởng hoá/i);
  assert.match(rotation.lead, /không thay đổi theo thanh mô phỏng/i);
  assert.equal(rotation.exercise!.table!.columns[2], 'Giờ khu vực');
  assert.equal(rotation.exercise!.table!.rows[0][0], 'Địa điểm P');
  assert.match(getVisualLesson('geo6-b08')!.syntheticLabel!, /không theo tỉ lệ/i);
  assert.match(getVisualLesson('geo6-b08')!.syntheticLabel!, /đới ôn hoà/i);
  assert.match(getVisualLesson('geo6-b09')!.syntheticLabel!, /Bắc từ.*Bắc địa lí/i);
  assert.match(getVisualLesson('geo6-b09')!.syntheticLabel!, /bỏ qua độ từ thiên/i);
  const interior = getVisualLesson('geo6-b10')!;
  assert.match(interior.syntheticLabel!, /không biểu diễn đúng tỉ lệ/i);
  assert.match(interior.exercise!.table!.rows[1][1], /chủ yếu rắn/i);
  assert.equal(interior.exercise!.options[interior.exercise!.answer], 'Man-ti');
});
