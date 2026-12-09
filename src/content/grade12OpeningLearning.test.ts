import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[12];
const ids = Array.from({length:15}, (_, i) => `geo12-b${String(i+1).padStart(2,'0')}`);
const lesson = (n:number) => bank.lessons.find(l => l.lessonId === ids[n-1])!;
const activity = (n:number) => getVisualLesson(ids[n-1])!;
// Check the knowledge the student reads, independently of questions/answers.
const text = (n:number) => lesson(n).topics.flatMap(t => [t.body, ...(t.subtopics ?? []).map(s => s.body)]).join(' ').replace(/\s+/g,' ');
const number = (s:string) => Number(s.replace(/\s/g,'').replace(',','.'));

test('grade12 opening keeps textbook topic IDs, restores printed branches and separates the three urbanisation bullet points', () => {
  for(const id of ids) {
    const raw=bank.lessons.find(l=>l.lessonId===id)!;
    assert.equal(raw.textbookAlignment?.status,'verified_outline');
    assert.equal(getLessonDetailContent(id)?.reviewStatus,'in_review');
    for(const [i,t] of raw.topics.entries()) assert.equal(t.id,`${id}-sgk2-t${i+1}`);
    assert.equal(activity(Number(id.slice(-2))).grade,12);
  }
  assert.deepEqual(lesson(7).topics.map(t=>t.subtopics?.length??0),[3,2,2]);
  assert.deepEqual(lesson(8).topics.map(t=>t.subtopics?.length??0),[3,2,2]);
  assert.equal(lesson(9).topics[0].subtopics?.length??0,0);
  assert.match(text(9),/không gian và chức năng/i);
  assert.match(text(9),/mức độ khác nhau giữa các địa bàn/);
  assert.match(text(9),/Đông Nam Bộ.*cao nhất.*Trung du và miền núi phía Bắc.*thấp nhất/);
});

test('marine and monsoon explanations retain their distinct regimes and physical conditions', () => {
  const territory=lesson(1).topics[0].subtopics![1];
  const marine=territory.body.replace(/\s+/g,' ');
  assert.match(marine,/Vùng đặc quyền kinh tế[^.]*giới hạn ngoài tối đa 200 hải lí tính từ đường cơ sở/);
  assert.match(marine,/Lãnh hải(?::)? rộng 12 hải lí (?:tính )?từ đường cơ sở/);
  assert.match(marine,/Thềm lục địa(?::| gồm) đáy biển và lòng đất dưới đáy biển ngoài lãnh hải[^.]*không gồm khối nước phía trên/);
  assert.match(marine,/thềm lục địa vượt 200 hải lí phải đáp ứng điều kiện pháp lí riêng/);
  assert.match(marine,/350 hải lí hoặc 100 hải lí từ đường đẳng sâu 2500 m.*điều kiện pháp lí tương ứng/);
  assert.match(marine,/quyền chủ quyền và quyền tài phán.*quốc gia khác vẫn có các quyền hợp pháp/);
  assert.match(text(2),/Phía nam Bạch Mã, gió đông bắc (?:vào )?mùa đông chủ yếu là Tín phong/);
  assert.match(text(2),/miền Bắc chịu từng đợt khí lạnh từ áp cao Xi-bia/);
  assert.match(text(3),/600–700 m.*900–1000 m/);
  assert.match(text(3),/Giới hạn đai thay đổi theo vị trí, hướng sườn và điều kiện cụ thể.*không phải núi nào cũng có đủ ba đai/);
});

test('population, employment and urbanisation activities preserve distinct denominators and dated textbook evidence', () => {
  const age=activity(7).exercise!.table!.rows.map(r=>r.slice(1).map(number));
  for(const year of [0,1]) assert.ok(Math.abs(age.reduce((sum,r)=>sum+r[year],0)-100)<1e-9);
  assert.ok(Math.abs(age[2][1]-age[2][0]-3.5)<1e-9);
  const jobs=activity(8).exercise!;
  assert.ok(jobs.explanation.includes('23,1 điểm phần trăm'));
  assert.match(jobs.explanation,/Lực lượng lao động gồm cả người thất nghiệp/);
  const urban=activity(9).exercise!.table!.rows;
  assert.equal(number(urban[0][2])-number(urban[0][1]),12.5);
  assert.ok(Math.abs(number(urban[1][2])-number(urban[1][1])-8.1)<1e-9);
  assert.match(text(7),/01\/04\/2024/);
});

test('GDP exercise includes net product taxes and stays separate from the original synthetic sector scene', () => {
  const spec=activity(11);
  assert.equal(spec.kind,'sector_shares');
  assert.equal(spec.title,'Tỉ trọng đổi bao nhiêu điểm phần trăm?');
  assert.match(spec.syntheticLabel!,/ba nhóm ngành giả định/);
  assert.match(spec.syntheticLabel!,/hai bộ dữ liệu độc lập/);
  const rows=spec.exercise!.table!.rows;
  assert.equal(rows.length,4);
  assert.match(rows[3][0],/Thuế sản phẩm trừ trợ cấp/);
  for(const col of [1,2]) assert.ok(Math.abs(rows.reduce((sum,r)=>sum+number(r[col]),0)-100)<1e-9);
  assert.match(spec.exercise!.explanation,/91,9%/);
});

test('forest area and aquaculture share calculations keep totals, units and rounding consistent', () => {
  const forest=activity(5).exercise!.table!.rows;
  assert.ok(Math.abs(number(forest[0][2])-number(forest[0][1])-1.5)<1e-9);
  assert.ok(Math.abs(number(forest[1][2])-number(forest[1][1])+0.2)<1e-9);
  const exercise=activity(13).exercise!, rows=exercise.table!.rows;
  for(const col of [1,2]) assert.ok(Math.abs(number(rows[1][col])+number(rows[2][col])-number(rows[0][col]))<1e-8);
  const change=number(rows[2][2])/number(rows[0][2])*100-number(rows[2][1])/number(rows[0][1])*100;
  assert.equal(change.toFixed(2),'7.75');
  assert.match(exercise.explanation,/7,75 điểm phần trăm/);
});

test('practical report exercises provide four labelled fields and use square-root scaling for circular area', () => {
  for(const n of [4,6,10,15]) {
    const fields=activity(n).exercise!.notebook!.fields;
    assert.equal(fields.length,4);
    assert.ok(fields.every(f=>f.label.trim()&&f.hint.trim()));
  }
  const exercise=activity(15).exercise!, rows=exercise.table!.rows;
  for(const col of [1,2]) assert.ok(Math.abs(rows.slice(1).reduce((sum,r)=>sum+number(r[col]),0)-number(rows[0][col]))<1e-8);
  const radius=2*Math.sqrt(number(rows[0][2])/number(rows[0][1]));
  assert.equal(radius.toFixed(2),'3.55');
  assert.match(exercise.options[exercise.answer],/3,55 cm/);
  assert.match(exercise.explanation,/giá so sánh/);
});
