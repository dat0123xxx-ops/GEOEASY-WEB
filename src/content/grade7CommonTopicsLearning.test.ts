import test from 'node:test';
import assert from 'node:assert/strict';
import {MAIN_READING_CONTENT as GRADE_LEARNING_CONTENT} from '../utils/fixtures/mainReadingContent';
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
  assert.match(finish[2], /Ê-ca-nô.*những người tiếp tục/i);
  assert.match(e.options[e.answer], /Victoria và Ê-ca-nô.*1522.*ông đã mất/i);
  assert.match(e.evidence![0], /Đại Tây Dương → Thái Bình Dương → Ấn Độ Dương → Đại Tây Dương/i);
  assert.match(spec.syntheticLabel!, /các năm không phải dữ liệu giả định.*không phải nhật kí đầy đủ.*không dùng để đo/i);
  assert.match(e.explanation, /chưa cho ngày.*tốc độ hay quãng đường chính xác/i);
});

test('urban evidence connects location with activity without claiming a shared date or a sufficient natural cause', () => {
  const spec = getVisualLesson('geo7-chude-do-thi')!;
  const e = spec.exercise!;
  const rows = e.table!.rows;
  assert.equal(rows.length, 3);
  assert.match(rows[0][2], /Nông nghiệp.*sản phẩm dư.*quản lí/i);
  assert.match(rows[1][2], /Thủ công.*vận chuyển/i);
  assert.match(rows[2][2], /Thợ thủ công, thương nhân và hội chợ/i);
  assert.match(e.options[e.answer], /nông nghiệp.*hàng hải.*trao đổi.*còn cần sản xuất, con người và tổ chức/i);
  assert.match(spec.syntheticLabel!, /giả định.*không phải địa điểm.*cùng năm.*cổ đại.*trung đại/i);
  assert.match(e.explanation, /không cho dân số.*nguyên nhân suy tàn/i);
  assert.deepEqual(e.notebook!.fields.map(f => f.label), ['Đô thị và thời kì', 'Dữ kiện và nguồn', 'Chuỗi giải thích', 'Điều cần đối chiếu thêm']);
  assert.match(e.notebook!.fields[3].hint, /hiện nay.*bằng chứng hiện nay riêng/i);
});

test('the main lessons retain indigenous presence, economic causes, both urban roles and limits of historical comparison', () => {
  const voyages = authored('geo7-chude-51');
  const causes = voyages.topics[0].readingText;
  assert.match(causes, /nhu cầu.*nguyên liệu.*vàng bạc.*thị trường/i);
  assert.match(causes, /bản đồ.*la bàn.*tàu.*bảo trợ/i);
  assert.match(causes, /(?:nhu cầu.*(?:lí do|vì sao).*muốn.*đi|nhu cầu.*nguyên nhân thúc đẩy.*chuyến đi)/i);
  assert.match(causes, /(?:tri thức|điều kiện).*phương tiện.*tổ chức.*(?:có thể thực hiện|thực hiện được)/i);
  assert.match(voyages.topics[1].subtopics![0].readingText, /1492.*Ca-ri-bê.*đã có cư dân bản địa.*(?:không phải|thay vì đến) Ấn Độ.*nhiều chuyến/i);
  assert.match(voyages.topics[1].subtopics![1].readingText, /1521.*Ê-ca-nô.*Ấn Độ Dương.*1522.*Ma-gien-lăng không tự đi hết vòng/i);
  assert.match(voyages.topics[2].readingText, /xâm chiếm.*cưỡng bức.*dịch bệnh.*lợi ích và thiệt hại khác nhau/i);
  const urban = authored('geo7-chude-do-thi');
  assert.match(urban.topics[0].subtopics![0].readingText, /nông nghiệp.*tưới tiêu.*quản lí.*văn hoá/i);
  assert.match(urban.topics[0].subtopics![1].readingText, /nông nghiệp vẫn cung cấp.*Mạng cảng.*khác nhau theo.*nơi.*thời kì/i);
  assert.match(urban.topics[1].subtopics![0].readingText, /lãnh chúa hoặc Giáo hội.*phục hồi từ đô thị cổ/i);
  assert.match(urban.topics[1].subtopics![1].readingText, /thương hội.*thanh toán.*một bộ phận thương nhân.*góp phần.*Phục hưng/i);
});

test('three existing MCQ keys remain consistent with historical roles and conditional urban explanations', () => {
  const questions = ['g7-mcq-037', 'g7-mcq-urban-01', 'g7-mcq-urban-02'].map(id => bank.mcq.find(q => q.id === id)!);
  assert.deepEqual(questions.map(q => q.answer), ['B', 'A', 'C']);
  assert.match(questions[0].explanation, /mất.*1521.*Ê-ca-nô.*1522.*cư dân bản địa/i);
  assert.match(questions[1].explanation, /không tự bảo đảm mọi nơi ven sông/i);
  assert.match(questions[2].explanation, /không.*mọi đô thị cùng phát triển như nhau/i);
  for (const spec of GRADE_7_COMMON_TOPICS_VISUALS) {
    assert.equal(new Set(spec.exercise!.options).size, 4);
    assert.ok(spec.exercise!.table!.rows.every(row => row.length === spec.exercise!.table!.columns.length));
    assert.equal(getVisualLesson(spec.lessonId)?.reviewStatus, 'in_review');
  }
});
