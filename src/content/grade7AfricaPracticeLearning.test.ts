import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
import { GRADE_7_AFRICA_PRACTICE_VISUALS } from './grade7AfricaPracticeLearning';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(item => item.lessonId === id)!;

test('Africa practice revisions keep textbook section IDs and restore full preparation branch names', () => {
  for (const [id, count] of [['geo7-b11', 4], ['geo7-b12', 3]] as const) {
    const lesson = getLessonDetailContent(id)!;
    assert.equal(lesson.reviewStatus, 'in_review');
    assert.equal(lesson.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(lesson.sections.map(s => s.id), [
      ...Array.from({ length: count }, (_, i) => `${id}-sgk-${i + 1}`), `${id}-application-sgk2`,
    ]);
    assert.ok(lesson.visualLearning!.sectionIds.every(id => lesson.sections.some(s => s.id === id)));
    assert.equal(lesson.visualLearning, getVisualLesson(id));
  }
  const parts = authored('geo7-b12').topics[0].subtopics!;
  assert.deepEqual(parts.map(s => s.title), [
    'a) Lựa chọn nội dung tìm hiểu về một số sự kiện lịch sử của Cộng hoà Nam Phi',
    'b) Sưu tầm thông tin, dữ liệu về Cộng hoà Nam Phi',
    'c) Chọn lọc, xử lí thông tin',
  ]);
});

test('the main lesson retains production conditions, grazing recovery and water constraints on planting', () => {
  const topics = authored('geo7-b11').topics;
  assert.match(topics[0].readingText, /gối vụ.*xen canh.*cọ dầu.*ca cao.*mất lớp phủ.*rửa trôi/i);
  assert.match(topics[1].readingText, /xa van khô.*nơi ẩm.*nguồn nước.*phục hồi (?:của )?đồng cỏ/i);
  assert.match(topics[2].readingText, /Nước ngầm có giới hạn.*mực nước.*khả năng bổ sung.*vành đai xanh.*nguồn nước/i);
  assert.match(topics[3].readingText, /mùa hạ khô.*nguồn cấp.*kiểm soát ô nhiễm/i);
});

test('South Africa timeline separates the1961 republic, April election and May1994 inauguration', () => {
  const spec = getVisualLesson('geo7-b12')!;
  const exercise = spec.exercise!;
  const rows = exercise.table!.rows;
  assert.deepEqual(rows.map(row => row[0]), ['31/5/1961', 'Tháng 4/1994', '10/5/1994']);
  const date = (label: string) => {
    if (label.startsWith('Tháng ')) {
      const [month, year] = label.slice(6).split('/').map(Number);
      return Date.UTC(year, month - 1, 1);
    }
    const [day, month, year] = label.split('/').map(Number);
    return Date.UTC(year, month - 1, day);
  };
  const dates = rows.map(row => date(row[0]));
  assert.ok(dates[0] < dates[1] && dates[1] < dates[2]);
  assert.match(rows[0][2], /phân biệt chủng tộc vẫn tồn tại/i);
  assert.match(rows[2][1], /Mandela nhậm chức/i);
  assert.match(exercise.options[exercise.answer], /1961.*khác.*1994.*10\/5.*sau bầu cử tháng 4/i);
  assert.match(spec.syntheticLabel!, /mốc lịch sử đã đối chiếu.*không phải dữ liệu giả định/i);
  const processing = authored('geo7-b12').topics[0].subtopics![2].readingText;
  assert.match(processing, /31\/5\/1961.*tháng 4\/1994.*10\/5\/1994/i);
  assert.match(processing, /1961.*phân biệt chủng tộc vẫn tồn tại.*27\/4.*10\/5\/1994.*sau cuộc bầu cử/i);
});

test('practice evidence spans all four environments and historical notebook separates event and document dates', () => {
  assert.equal(GRADE_7_AFRICA_PRACTICE_VISUALS.length, 2);
  for (const spec of GRADE_7_AFRICA_PRACTICE_VISUALS) {
    const e = spec.exercise!;
    assert.equal(new Set(e.options).size, 4);
    assert.ok(e.table!.rows.every(row => row.length === e.table!.columns.length));
    assert.equal(getVisualLesson(spec.lessonId)?.reviewStatus, 'in_review');
  }
  const land = getVisualLesson('geo7-b11')!;
  assert.match(land.syntheticLabel!, /tình huống giả định/i);
  assert.deepEqual(land.exercise!.table!.rows.map(row => row[0]), ['Xích đạo', 'Nhiệt đới', 'Hoang mạc', 'Cận nhiệt']);
  assert.match(land.exercise!.options[land.exercise!.answer], /Giữ lớp phủ.*điều chỉnh chăn thả.*theo dõi nguồn nước/i);
  assert.match(land.exercise!.explanation, /cân bằng nước.*cộng đồng/i);
  const history = getVisualLesson('geo7-b12')!.exercise!;
  assert.equal(history.notebook!.fields.length, 4);
  assert.match(history.notebook!.fields[1].hint, /tách ngày sự kiện với ngày viết\/đăng/i);
  const collection = authored('geo7-b12').topics[0].subtopics![1];
  assert.match(collection.readingText, /ngày (?:xảy ra )?sự kiện.*ngày.*viết/i);
  assert.match(collection.readingText, /phân biệt tư liệu cùng thời.*hồi cứu/i);
  assert.match(authored('geo7-b12').topics[1].readingText, /không xoá (?:bỏ )?ngay mọi bất bình đẳng/i);
});
