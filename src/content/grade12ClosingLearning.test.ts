import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getLessonDetailContent } from './lessonData';
import { getVisualLesson } from './visualLearning';

const bank=GRADE_LEARNING_CONTENT[12];
const id=(n:number)=>`geo12-b${n}`;
const lesson=(n:number)=>bank.lessons.find(l=>l.lessonId===id(n))!;
const exercise=(n:number)=>getVisualLesson(id(n))!.exercise!;
const number=(s:string)=>Number(s.replace(/\s/g,'').replace(',','.'));

test('closing lessons keep textbook IDs and restore numbered branches without inventing B29/B34 steps',()=>{
  for(let n=29;n<=35;n++) {
    const l=lesson(n);
    assert.equal(l.textbookAlignment?.status,'verified_outline');
    assert.equal(getLessonDetailContent(id(n))?.reviewStatus,'in_review');
    for(const [i,t] of l.topics.entries())assert.equal(t.id,`${id(n)}-sgk2-t${i+1}`);
    assert.equal(getVisualLesson(id(n))?.kind,'evidence');
  }
  const branches=(n:number)=>lesson(n).topics.map(t=>t.subtopics?.length??0);
  assert.deepEqual(branches(29),[0,0,0]);assert.deepEqual(branches(30),[2,2,4,2]);
  assert.deepEqual(branches(31),[2,2,2,2]);assert.deepEqual(branches(32),[0,0,2]);
  assert.deepEqual(branches(33),[2,4,4,0,2]);assert.deepEqual(branches(34),[0,0,0]);
  assert.deepEqual(branches(35),[0,0,4]);
});

test('rice calculations convert million tonnes and thousand hectares before comparing yields',()=>{
  const rows=exercise(31).table!.rows;
  const first=rows[0],last=rows.at(-1)!;
  const yield2010=number(first[2])/number(first[1])*10000;
  const yield2024=number(last[2])/number(last[1])*10000;
  assert.equal(yield2010.toFixed(1),'55.5');assert.equal(yield2024.toFixed(1),'64.2');
  assert.ok(number(last[1])<number(first[1])&&number(last[2])>number(first[2]));
  assert.ok(number(rows[1][1])>number(first[1]),'Area does not decline at every interval');
});

test('offshore oil and gas preserve different units and nonmonotonic series',()=>{
  const rows=exercise(33).table!.rows;
  assert.match(rows[0][0],/triệu tấn/);assert.match(rows[1][0],/tỉ m³/);
  assert.equal((number(rows[0][1])-number(rows[0][4])).toFixed(1),'6.7');
  assert.equal((number(rows[1][1])-number(rows[1][4])).toFixed(1),'3.0');
  for(const row of rows)assert.ok(number(row[2])>number(row[1]));
  assert.match(exercise(33).options[exercise(33).answer],/không cộng hai hàng/);
});

test('marine legal evidence separates the EEZ baseline limit from territorial sovereignty',()=>{
  const e=exercise(34),rows=e.table!.rows;
  assert.match(rows[0][1],/12 hải lí tính từ đường cơ sở/);
  assert.match(rows[1][1],/200 hải lí từ đường cơ sở/);
  assert.match(rows[2][1],/Đáy biển và lòng đất/);
  assert.match(e.options[e.answer],/phân biệt với chủ quyền trong lãnh hải/);
  assert.match(e.explanation,/không cộng thêm 12/);
});

test('local density uses total population over total area and practical reports keep four labelled fields',()=>{
  const rows=exercise(35).table!.rows;
  const density=rows.reduce((n,r)=>n+number(r[2]),0)/rows.reduce((n,r)=>n+number(r[1]),0);
  assert.equal(density,260);
  assert.notEqual(density,(number(rows[0][2])/number(rows[0][1])+number(rows[1][2])/number(rows[1][1]))/2);
  for(const n of [29,32,34,35]) {
    const fields=exercise(n).notebook!.fields;
    assert.equal(fields.length,4);assert.ok(fields.every(f=>f.label.trim()&&f.hint.trim()));
  }
});
