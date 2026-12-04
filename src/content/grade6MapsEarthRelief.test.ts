import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import {getLessonDetailContent} from './lessonData';
import {getVisualLesson} from './visualLearning';
import {MEMORY_PLACES, MEMORY_ROUTE, MAP_ROUTES, bestMapRoute, mapDirection} from './grade6MapSkills';

const bank = GRADE_LEARNING_CONTENT[6];
const authored = (id: string) => bank.lessons.find(l => l.lessonId === id)!;

test('map lessons restore textbook branches without moving main anchors or merging review gates', () => {
  const expected = [
    ['geo6-b04', [
      ['a) Kí hiệu bản đồ', 'b) Bảng chú giải'],
      ['a) Cách đọc bản đồ', 'b) Đọc bản đồ tự nhiên và bản đồ hành chính'], [],
    ]],
    ['geo6-b05', [[], ['a) Vẽ lược đồ trí nhớ đường đi', 'b) Vẽ lược đồ một khu vực']]],
    ['geo6-b06', [[], []]], ['geo6-b11', [[], []]],
  ] as const;
  for (const [id, branches] of expected) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.filter(s => !s.isApplication).map(s => s.id),
      branches.map((_, i) => `${id}-sgk-${i + 1}`));
    assert.deepEqual(lesson.sections.filter(s => !s.isApplication).map(s => s.subsections?.map(p => p.title) ?? []), branches);
    assert.equal(lesson.visualLearning!.reviewStatus, 'in_review');
    assert.ok(lesson.activities.every(a => a.reviewStatus === 'in_review'));
  }
});

test('map reading and memory examples agree with existing route conditions and compass data', () => {
  assert.equal(bestMapRoute(false).id, 'A');
  assert.equal(bestMapRoute(true).id, 'B');
  assert.ok(Math.abs((MAP_ROUTES[1].kilometres - MAP_ROUTES[0].kilometres) - 0.5) < 1e-9);
  assert.match(authored('geo6-b04').topics[2].body, /ngắn hơn 0,5 km.*A đóng.*chọn B/si);
  const directions = MEMORY_ROUTE.map(leg => mapDirection(MEMORY_PLACES[leg.from].position, MEMORY_PLACES[leg.to].position, 0));
  assert.deepEqual(directions, ['Đông', 'Bắc', 'Đông']);
  assert.ok(authored('geo6-b05').application.text.includes(directions.join(' → ')));
  assert.match(getVisualLesson('geo6-b05')!.syntheticLabel!, /không cho khoảng cách đo đạc/i);
  assert.match(authored('geo6-b04').topics[1].subtopics![1].readingText, /năm 2025/i);
});

test('Earth lesson keeps equatorial radius distinct from diameter and surface area in the main lesson', () => {
  const lesson = authored('geo6-b06');
  for (const text of [lesson.topics[1].body, lesson.topics[1].readingText]) {
    assert.match(text, /bán kính Xích đạo.*6 378 km/si);
    assert.match(text, /510 triệu km²/i);
    assert.match(text, /đường kính/i);
    assert.match(text, /gần hình cầu/i);
  }
  const spec = getVisualLesson('geo6-b06')!;
  assert.match(spec.syntheticLabel!, /không phải vị trí.*một thời điểm/i);
  assert.match(spec.syntheticLabel!, /bán kính Xích đạo.*không phải đường kính/i);
  assert.match(spec.exercise!.options[spec.exercise!.answer], /Hoả tinh/i);
  assert.match(lesson.topics[0].body, /Mặt Trời là (?:một )?ngôi sao.*Trái Đất đứng thứ ba/si);
});

test('surface-process explanations distinguish weathering, transport, deposition and simultaneous uplift', () => {
  const topic = authored('geo6-b11').topics[0];
  for (const text of [topic.body, topic.readingText]) {
    assert.match(text, /tại chỗ/i);
    assert.match(text, /vận chuyển/i);
    assert.match(text, /bồi tụ/i);
  }
  const spec = getVisualLesson('geo6-b11')!;
  assert.match(spec.exercise!.options[spec.exercise!.answer], /A nội sinh, B ngoại sinh/i);
  assert.match(spec.exercise!.explanation, /đồng thời.*nâng.*bào mòn/i);
  assert.match(spec.syntheticLabel!, /không cho tuổi.*tốc độ nâng thật/i);
  const deposition = bank.mcq.find(q => q.id === 'g6-mcq-020')!;
  assert.equal(deposition.answer, 'D');
  assert.match(deposition.explanation, /tích lại thành bãi.*bồi tụ.*phong hoá tại chỗ/si);
});
