import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from './learningContent';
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

test('quick mode retains production conditions, grazing recovery and water constraints on planting', () => {
  const topics = authored('geo7-b11').topics;
  assert.match(topics[0].summary, /gối vụ\/xen canh.*cọ dầu, ca cao.*Mất lớp phủ.*rửa trôi/);
  assert.match(topics[1].summary, /nơi khô.*nơi ẩm.*điều chỉnh chăn thả theo đồng cỏ\/nguồn nước/);
  assert.match(topics[2].summary, /Nước ngầm có giới hạn.*theo dõi.*vành đai xanh.*cân bằng nước/);
  assert.match(topics[3].summary, /mùa hạ khô.*cân đối nước.*kiểm soát ô nhiễm/);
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
  assert.match(rows[0][2], /phân biệt chủng tộc vẫn tồn tại/);
  assert.match(rows[2][1], /Mandela nhậm chức/);
  assert.match(exercise.options[exercise.answer], /1961.*khác.*1994.*10\/5.*sau bầu cử tháng 4/);
  assert.match(spec.syntheticLabel!, /mốc lịch sử đã đối chiếu.*không phải dữ liệu giả định/);
  const processing = authored('geo7-b12').topics[0].subtopics![2].summary;
  assert.match(processing, /31\/5\/1961.*tháng 4\/1994.*10\/5\/1994/);
  assert.match(processing, /27\/4.*khác 10\/5.*1961 chưa chấm dứt/);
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
  assert.match(land.syntheticLabel!, /tình huống giả định/);
  assert.deepEqual(land.exercise!.table!.rows.map(row => row[0]), ['Xích đạo', 'Nhiệt đới', 'Hoang mạc', 'Cận nhiệt']);
  assert.match(land.exercise!.options[land.exercise!.answer], /Giữ lớp phủ.*điều chỉnh chăn thả.*theo dõi nguồn nước/);
  assert.match(land.exercise!.explanation, /cân bằng nước.*cộng đồng/);
  const history = getVisualLesson('geo7-b12')!.exercise!;
  assert.equal(history.notebook!.fields.length, 4);
  assert.match(history.notebook!.fields[1].hint, /tách ngày sự kiện với ngày viết\/đăng/);
  const collection = authored('geo7-b12').topics[0].subtopics![1];
  assert.match(collection.summary, /tách ngày sự kiện với ngày viết\/đăng.*chưa tự chứng minh mọi mục tiêu đã đạt/);
  assert.match(authored('geo7-b12').topics[1].summary, /không có nghĩa mọi bất bình đẳng biến mất ngay/);
});
