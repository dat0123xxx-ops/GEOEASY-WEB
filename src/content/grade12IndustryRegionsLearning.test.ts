import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[12];
const id = (n:number) => `geo12-b${String(n).padStart(2,'0')}`;
const lesson = (n:number) => bank.lessons.find(l=>l.lessonId===id(n))!;
const activity = (n:number) => getVisualLesson(id(n))!;
const numeric = (s:string) => Number(s.replace(/\s/g,'').replace(',','.'));
const text = (n:number) => lesson(n).topics.flatMap(t => [t.body, ...(t.subtopics ?? []).map(s => s.body)]).join(' ').replace(/\s+/g,' ');

test('industry and regional lessons preserve topic IDs and restore only printed numbered branches', () => {
  for(let n=16;n<=28;n++) {
    const l=lesson(n);
    assert.equal(l.textbookAlignment?.status,'verified_outline');
    assert.equal(getLessonDetailContent(id(n))?.reviewStatus,'in_review');
    for(const [i,t] of l.topics.entries()) assert.equal(t.id,`${id(n)}-sgk2-t${i+1}`);
    assert.equal(activity(n).kind,'evidence');
    assert.ok(activity(n).sectionIds.every(s=>l.topics.some(t=>t.id===s)));
  }
  assert.deepEqual(lesson(17).topics.map(t=>t.subtopics?.length??0),[2,0,0,0,0,0,0]);
  assert.deepEqual(lesson(21).topics.map(t=>t.subtopics?.length??0),[6,2]);
  assert.deepEqual(lesson(24).topics.map(t=>t.subtopics?.length??0),[2,4,0]);
  assert.deepEqual(lesson(25).topics.map(t=>t.subtopics?.length??0),[2,2,2]);
  assert.deepEqual(lesson(28).topics.map(t=>t.subtopics?.length??0),[2,2,7]);
});

test('industrial shares and electricity evidence distinguish absolute value, denominator and units', () => {
  const groups=activity(16).exercise!.table!.rows;
  const totals=[1,2].map(c=>groups.reduce((s,r)=>s+numeric(r[c]),0));
  assert.deepEqual(totals,[200,300]);
  assert.ok(numeric(groups[1][2])>numeric(groups[1][1]));
  assert.ok(numeric(groups[1][2])/totals[1]<numeric(groups[1][1])/totals[0]);
  const power=activity(17).exercise!.table!;
  assert.match(power.columns[1],/MW/);assert.match(power.columns[2],/MWh/);
  assert.equal(power.rows[0][1],power.rows[1][1]);
  assert.notEqual(power.rows[0][2],power.rows[1][2]);
  assert.match(text(16),/giá trị sản xuất công nghiệp[^.]*khác cơ cấu GDP/i);
  assert.match(text(17),/không phải cơ cấu công suất/);
});

test('industrial practice uses the actual production-value table and separates index from increase', () => {
  const table=activity(19).exercise!.table!;
  assert.match(table.title,/nghìn tỉ đồng/);
  const row=table.rows[0];
  assert.deepEqual(row.slice(1).map(numeric),[3045.6,6817.3,11880.4,16929.7]);
  const index=numeric(row[4])/numeric(row[1])*100;
  assert.equal(index.toFixed(1),'555.9');
  assert.equal((index-100).toFixed(1),'455.9');
  assert.match(activity(19).exercise!.explanation,/chưa chỉ rõ hệ giá/);
});

test('transport and travel-agency evidence preserve their measures and avoid incompatible totals', () => {
  const rows=activity(21).exercise!.table!.rows;
  assert.ok(numeric(rows[0][2])>numeric(rows[0][1]));
  assert.ok(numeric(rows[1][2])<numeric(rows[1][1]));
  assert.match(activity(21).exercise!.explanation,/chưa có cự li để tính tấn.km/);
  const tourism=activity(22).exercise!.table!;
  assert.equal(tourism.rows.length,2);
  assert.deepEqual(tourism.rows[0].slice(1).map(numeric),[17.5,8.3,33.6]);
  assert.deepEqual(tourism.rows[1].slice(1).map(numeric),[44.7,16.5,79]);
  assert.match(activity(22).exercise!.explanation,/Lượt không phải số người duy nhất/);
});

test('northern population and herd evidence use distinct denominators and percentage points', () => {
  const buffalo=activity(24).exercise!.table!.rows;
  assert.equal((numeric(buffalo[0][2])-numeric(buffalo[0][1])).toFixed(1),'-471.2');
  assert.equal((numeric(buffalo[1][2])-numeric(buffalo[1][1])).toFixed(1),'0.7');
  const labour=activity(25).exercise!.table!.rows;
  assert.equal((numeric(labour[2][2])-numeric(labour[2][1])).toFixed(1),'18.8');
  assert.match(activity(25).exercise!.explanation,/không ghép dữ liệu khác địa giới/);
});

test('forest and water activities retain component arithmetic and four-field practical notebooks', () => {
  const forest=activity(27).exercise!.table!.rows.map(r=>r.slice(1).map(numeric));
  for(const row of forest) assert.ok(Math.abs(row[0]+row[1]-row[2])<1e-9);
  assert.equal((forest[3][2]-forest[0][2]).toFixed(1),'362.1');
  assert.equal((forest[3][0]-forest[1][0]).toFixed(1),'-33.0');
  const water=activity(28).exercise!.table!.rows.map(r=>numeric(r[1]));
  assert.ok(water[1]+water[2]>water[0]);
  assert.equal(water[3]+water[2],water[0]);
  for(const n of [19,23,26,27]) {
    const fields=activity(n).exercise!.notebook!.fields;
    assert.equal(fields.length,4);
    assert.ok(fields.every(f=>f.label.trim()&&f.hint.trim()));
  }
});
