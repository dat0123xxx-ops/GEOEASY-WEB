import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';
import { GRADE_7_COMMON_TOPICS_VISUALS } from './grade7CommonTopicsLearning';

const bank = GRADE_LEARNING_CONTENT[7];
const authored = (id: string) => bank.lessons.find(l => l.lessonId === id)!;

test('common topics keep integrated textbook branches and stable anchors with separate review gates', () => {
  for (const [id, count, branches] of [
    ['geo7-chude-51', 3, [0, 2, 0]], ['geo7-chude-do-thi', 2, [2, 2]],
  ] as const) {
    const detail = getLessonDetailContent(id)!;
    assert.equal(detail.reviewStatus, 'in_review');
    assert.equal(detail.textbookAlignment?.status, 'verified_outline');
    assert.deepEqual(detail.sections.map(s => s.id), [
      ...Array.from({ length: count }, (_, i) => `${id}-sgk-${i + 1}`), `${id}-application-sgk2`,
    ]);
    assert.deepEqual(authored(id).topics.map(t => t.subtopics?.length ?? 0), [...branches]);
    assert.ok(detail.visualLearning!.sectionIds.every(id => detail.sections.some(s => s.id === id)));
    assert.equal(detail.visualLearning, getVisualLesson(id));
  }
  assert.equal(bank.lessons.length, 21);
  assert.ok(bank.lessons.every(l => getLessonDetailContent(l.lessonId)?.reviewStatus === 'in_review'));
});

test('historical timeline distinguishes expedition completion from Magellan personally finishing', () => {
  const spec = getVisualLesson('geo7-chude-51')!;
  const e = spec.exercise!;
  const rows = e.table!.rows;
  assert.deepEqual(rows.map(r => Number(r[0])), [1519, 1520, 1521, 1522]);
  const death = rows.find(r => r[1].includes('thiệt mạng'))!;
  const finish = rows.find(r => r[1].includes('Victoria'))!;
  assert.ok(Number(death[0]) < Number(finish[0]));
  assert.match(finish[2], /Ê-ca-nô.*những người tiếp tục/);
  assert.match(e.options[e.answer], /Victoria và Ê-ca-nô.*1522.*ông đã mất/);
  assert.match(e.evidence![0], /Đại Tây Dương → Thái Bình Dương → Ấn Độ Dương → Đại Tây Dương/);
  assert.match(spec.syntheticLabel!, /các năm không phải dữ liệu giả định.*không phải nhật kí đầy đủ.*không dùng để đo/);
  assert.match(e.explanation, /chưa cho ngày.*tốc độ hay quãng đường chính xác/);
});

test('urban evidence connects location with activity without claiming a shared date or a sufficient natural cause', () => {
  const spec = getVisualLesson('geo7-chude-do-thi')!;
  const e = spec.exercise!;
  const rows = e.table!.rows;
  assert.equal(rows.length, 3);
  assert.match(rows[0][2], /Nông nghiệp.*sản phẩm dư.*quản lí/);
  assert.match(rows[1][2], /Thủ công.*vận chuyển/);
  assert.match(rows[2][2], /Thợ thủ công, thương nhân và hội chợ/);
  assert.match(e.options[e.answer], /nông nghiệp.*hàng hải.*trao đổi.*còn cần sản xuất, con người và tổ chức/);
  assert.match(spec.syntheticLabel!, /giả định.*không phải địa điểm.*cùng năm.*cổ đại.*trung đại/);
  assert.match(e.explanation, /không cho dân số.*nguyên nhân suy tàn/);
  assert.deepEqual(e.notebook!.fields.map(f => f.label), ['Đô thị và thời kì', 'Dữ kiện và nguồn', 'Chuỗi giải thích', 'Điều cần đối chiếu thêm']);
  assert.match(e.notebook!.fields[3].hint, /hiện nay.*bằng chứng hiện nay riêng/);
});

test('quick modes retain indigenous presence, economic causes, both urban roles and limits of historical comparison', () => {
  const voyages = authored('geo7-chude-51');
  assert.match(voyages.topics[0].summary, /Nhu cầu.*Điều kiện.*lí do muốn đi.*khả năng thực hiện/);
  assert.match(voyages.topics[1].subtopics![0].summary, /1492.*Ca-ri-bê.*chưa tới Ấn Độ.*Cư dân bản địa có trước.*không chỉ một chuyến/);
  assert.match(voyages.topics[1].subtopics![1].summary, /1521.*Ê-ca-nô.*Ấn Độ Dương.*1522.*không phải cá nhân/);
  assert.match(voyages.topics[2].summary, /xâm chiếm.*cưỡng bức.*dịch bệnh.*không đồng nghĩa mọi người tự nguyện/);
  const urban = authored('geo7-chude-do-thi');
  assert.match(urban.topics[0].subtopics![0].summary, /nông nghiệp.*quản lí.*văn hoá.*tác động qua lại/);
  assert.match(urban.topics[0].subtopics![1].summary, /vẫn gắn nông nghiệp.*không đồng nghĩa mọi đô thị sát biển.*nơi\/thời kì/);
  assert.match(urban.topics[1].subtopics![0].summary, /lãnh chúa\/Giáo hội.*phục hồi đô thị cổ.*không lấy số hiện tại/);
  assert.match(urban.topics[1].subtopics![1].summary, /thương hội.*thanh toán.*không đại diện mọi nơi.*Phục hưng.*không phải nguyên nhân duy nhất/);
});

test('three existing MCQ keys remain consistent with historical roles and conditional urban explanations', () => {
  const questions = ['g7-mcq-037', 'g7-mcq-urban-01', 'g7-mcq-urban-02'].map(id => bank.mcq.find(q => q.id === id)!);
  assert.deepEqual(questions.map(q => q.answer), ['B', 'A', 'C']);
  assert.match(questions[0].explanation, /mất.*1521.*Ê-ca-nô.*1522.*cư dân bản địa/);
  assert.match(questions[1].explanation, /không tự bảo đảm mọi nơi ven sông/);
  assert.match(questions[2].explanation, /không.*mọi đô thị cùng phát triển như nhau/);
  for (const spec of GRADE_7_COMMON_TOPICS_VISUALS) {
    assert.equal(new Set(spec.exercise!.options).size, 4);
    assert.ok(spec.exercise!.table!.rows.every(row => row.length === spec.exercise!.table!.columns.length));
    assert.equal(getVisualLesson(spec.lessonId)?.reviewStatus, 'in_review');
  }
});
