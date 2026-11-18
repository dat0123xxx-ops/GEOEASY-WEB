import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from '../content/learningContent';
import type { ReviewHistoryEntry, ReviewSettings } from '../types/learning';
import { caseAnswerKey,createReviewAttempt,finishAttempt,getAttemptQuestions,persistReviewResult,readReviewHistory,readReviewSession,restoreReviewAttempt,scoreReview,toHistoryEntry,writeReviewSession } from './review';

function storage(t:TestContext) {
  const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  const data=new Map<string,string>();const fail={read:false,write:false};
  const value:Storage={get length(){return data.size;},key:i=>[...data.keys()][i]??null,clear:()=>data.clear(),removeItem:key=>data.delete(key),getItem:key=>{if(fail.read)throw Error('unavailable');return data.get(key)??null;},setItem:(key,value)=>{if(fail.write)throw Error('quota');data.set(key,value);}};
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value});
  t.after(()=>{if(original)Object.defineProperty(globalThis,'localStorage',original);else Reflect.deleteProperty(globalThis,'localStorage');});
  return {data,fail};
}
const bank=GRADE_LEARNING_CONTENT[6];
const settings:ReviewSettings={grade:6,period:'mid1',lessonIds:bank.examScopes[0].lessonIds,mode:'exam',mcqCount:10,caseCount:2,durationMinutes:20};
const history=(id:string,submittedAt=2000):ReviewHistoryEntry=>({id,grade:6,period:'mid1',mode:'exam',submittedAt,elapsedSeconds:1,lessonCount:2,score:5,correct:1,answered:2,total:2,unanswered:0,mcq:{correct:1,total:2},trueFalse:{correct:0,total:0}});

test('all 28 scopes restore the same paper, false answers and score in practice and timed exam modes',t=>{
  storage(t);let checked=0;
  for(const data of Object.values(GRADE_LEARNING_CONTENT))for(const scope of data.examScopes)for(const mode of ['practice','exam'] as const)for(const seed of [0,17,421]) {
    const a=createReviewAttempt(data,{...settings,grade:data.grade,period:scope.period,lessonIds:scope.lessonIds,mode},seed,1000);
    const paper=getAttemptQuestions(data,a);
    a.answers[paper.mcq[0].id]=paper.mcq[0].answer;
    const c=paper.cases[0];a.answers[caseAnswerKey(c.id,c.statements[0].id)]=false;
    assert.ok(writeReviewSession(a));
    const restored=readReviewSession(GRADE_LEARNING_CONTENT,2000)!;
    assert.deepEqual(getAttemptQuestions(data,restored),paper);
    assert.deepEqual(restored.answers,a.answers);assert.equal(restored.submittedAt,null);
    assert.deepEqual(scoreReview(paper.mcq,paper.cases,restored.answers),scoreReview(paper.mcq,paper.cases,a.answers));
    checked++;
  }
  assert.equal(checked,168);
});

test('opening an expired paper closes at its original deadline and records one stable result',t=>{
  storage(t);const a=createReviewAttempt(bank,settings,17,1000),paper=getAttemptQuestions(bank,a);
  a.answers[paper.mcq[0].id]=paper.mcq[0].answer;assert.ok(writeReviewSession(a));
  const closed=readReviewSession(GRADE_LEARNING_CONTENT,a.deadline!+900000)!;
  assert.equal(closed.reason,'timeout');assert.equal(closed.submittedAt,a.deadline);
  assert.deepEqual(closed.answers,a.answers);assert.equal(finishAttempt(closed,'manual',a.deadline!+999999),closed);
  const score=scoreReview(paper.mcq,paper.cases,closed.answers);
  assert.equal(score.answered,1);assert.equal(score.unanswered,score.total-1);
  const first=persistReviewResult(toHistoryEntry(closed,score));
  assert.ok(first.saved);persistReviewResult(toHistoryEntry(closed,score),first.history);
  assert.equal(readReviewHistory().length,1);assert.equal(readReviewHistory()[0].elapsedSeconds,1200);
});

test('unlimited exams and practice survive a long absence while early timeout and clock rollback stay safe',t=>{
  storage(t);
  for(const mode of ['exam','practice'] as const) {
    const a=createReviewAttempt(bank,{...settings,mode,durationMinutes:0},4,1000);
    assert.ok(writeReviewSession(a));assert.equal(readReviewSession(GRADE_LEARNING_CONTENT,1e10)!.submittedAt,null);
    assert.equal(finishAttempt(a,'timeout',1e10),a);
    const manual=finishAttempt(a,'manual',500);assert.equal(manual.submittedAt,1000);
    assert.ok(restoreReviewAttempt(manual,GRADE_LEARNING_CONTENT));
  }
});

test('corrupt snapshots cannot change a deadline, paper size, seed or lesson scope during restoration',()=>{
  const a=createReviewAttempt(bank,settings,4,1000);
  const variants=[{...a,seed:1.5},{...a,seed:-1},{...a,deadline:null},{...a,deadline:a.deadline!+1},{...a,id:''},{...a,reason:'timeout'},{...a,submittedAt:a.deadline!+1},
    {...a,settings:{...a.settings,mcqCount:999}},{...a,settings:{...a.settings,durationMinutes:0}},
    {...a,settings:{...a.settings,lessonIds:[...a.settings.lessonIds,'removed-lesson']}},
    {...a,settings:{...a.settings,lessonIds:[...a.settings.lessonIds,a.settings.lessonIds[0]]}}];
  for(const raw of variants)assert.equal(restoreReviewAttempt(raw,GRADE_LEARNING_CONTENT),null);
});

test('blocked storage preserves successive results in memory and can save them after recovery',t=>{
  const {fail}=storage(t);fail.read=true;fail.write=true;
  assert.equal(readReviewSession(GRADE_LEARNING_CONTENT),null);assert.deepEqual(readReviewHistory(),[]);
  assert.equal(writeReviewSession(createReviewAttempt(bank,settings,0,1000)),false);
  const first=persistReviewResult(history('one'),[history('older',1000)]);
  assert.equal(first.saved,false);assert.equal(first.history.length,2);
  const second=persistReviewResult(history('two',3000),first.history);
  assert.equal(second.saved,false);assert.deepEqual(second.history.map(h=>h.id),['two','one','older']);
  fail.read=false;fail.write=false;
  const recovered=persistReviewResult(history('two',3000),second.history);
  assert.ok(recovered.saved);assert.deepEqual(readReviewHistory(),recovered.history);
});

test('history merges another tab, sorts before the 12-result cap and removes duplicate IDs',t=>{
  const {data}=storage(t);data.set('geoeasy_review_history_v1',JSON.stringify([history('other-tab',4000)]));
  const result=persistReviewResult(history('now',5000),[history('in-memory',3000)]);
  assert.deepEqual(result.history.map(h=>h.id),['now','other-tab','in-memory']);
  data.set('geoeasy_review_history_v1',JSON.stringify([...Array.from({length:14},(_,i)=>history(`r${i}`,1000+i)),history('r13',1013)]));
  const rows=readReviewHistory();assert.equal(rows.length,12);assert.equal(rows[0].id,'r13');assert.equal(new Set(rows.map(r=>r.id)).size,12);
});

test('legacy summaries remain readable while impossible counters and malformed records are filtered',t=>{
  const {data}=storage(t);const legacy={id:'legacy',grade:7,submittedAt:1000,score:6,total:10};
  data.set('geoeasy_review_history_v1',JSON.stringify([legacy,history('valid'),{...history('bad-grade'),grade:6.5},{...history('negative'),unanswered:-1},{...history('impossible'),correct:3},{...history('bad-date'),submittedAt:1e20}]));
  assert.deepEqual(readReviewHistory().map(h=>h.id),['valid','legacy']);
  data.set('geoeasy_review_attempt_v1','broken json');assert.equal(readReviewSession(GRADE_LEARNING_CONTENT),null);
  data.set('geoeasy_review_history_v1','broken json');assert.deepEqual(readReviewHistory(),[]);
});
