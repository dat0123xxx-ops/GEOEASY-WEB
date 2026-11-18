import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from '../content/learningContent';
import { GradeNumber } from '../types';
import { ReviewAttempt, ReviewSettings } from '../types/learning';
import { caseAnswerKey, clearQuestionAnswers, createReviewAttempt, finishAttempt, getAttemptQuestions, getScopedQuestions, isAttemptExpired, restoreReviewAttempt, scoreReview, seededShuffle } from './review';
const bank=GRADE_LEARNING_CONTENT[6];
const settings:ReviewSettings={grade:6,period:'mid1',lessonIds:bank.examScopes[0].lessonIds,mode:'practice',mcqCount:10,caseCount:2,durationMinutes:30};

test('sampling stays within the complete selected lesson scope and has no duplicates',()=>{
  const a=createReviewAttempt(bank,settings,47,1000),paper=getAttemptQuestions(bank,a),selected=new Set(settings.lessonIds);
  assert.equal(new Set(a.mcqIds).size,a.mcqIds.length);assert.equal(new Set(a.caseIds).size,a.caseIds.length);
  for(const q of [...paper.mcq,...paper.cases])assert.ok(q.lessonIds.every(id=>selected.has(id)));
  const scoped=getScopedQuestions(bank,['geo6-b01']);assert.ok(scoped.mcq.length>0);assert.ok(scoped.cases.every(q=>q.lessonIds.every(id=>id==='geo6-b01')));
});
test('empty scopes cannot produce an empty exam and requested counts clamp to the available pool',()=>{
  assert.throws(()=>createReviewAttempt(bank,{...settings,lessonIds:[]},2,1000));
  const a=createReviewAttempt(bank,{...settings,mcqCount:999,caseCount:999},2,1000),pool=getScopedQuestions(bank,settings.lessonIds);
  assert.equal(a.mcqIds.length,pool.mcq.length);assert.equal(a.caseIds.length,pool.cases.length);
});
test('seeded order is reproducible without mutating the source array',()=>{const items=[1,2,3,4,5,6,7,8];assert.deepEqual(seededShuffle(items,42),seededShuffle(items,42));assert.notDeepEqual(seededShuffle(items,42),seededShuffle(items,43));assert.deepEqual(items,[1,2,3,4,5,6,7,8]);});
for(const grade of [6,7,8,9,10,11,12] as GradeNumber[]) {
  test(`grade ${grade}: shuffled choices and true–false statements retain the correct content and score 10/10 for all correct responses`,()=>{
    const data=GRADE_LEARNING_CONTENT[grade];
    for(const seed of [0,17,421]){
      const attempt=createReviewAttempt(data,{...settings,grade,lessonIds:data.lessons.map(l=>l.lessonId),mcqCount:999,caseCount:999},seed,1000),paper=getAttemptQuestions(data,attempt),answers:ReviewAttempt['answers']={};
      for(const q of paper.mcq){const original=data.mcq.find(item=>item.id===q.id)!;assert.equal(q.options.find(o=>o.id===q.answer)?.text,original.options.find(o=>o.id===original.answer)?.text);answers[q.id]=q.answer;}
      for(const q of paper.cases){const original=data.caseStudies.find(item=>item.id===q.id)!;for(const statement of q.statements){assert.equal(statement.answer,original.statements.find(s=>s.text===statement.text)?.answer);answers[caseAnswerKey(q.id,statement.id)]=statement.answer;}}
      assert.equal(scoreReview(paper.mcq,paper.cases,answers).score,10);assert.equal(scoreReview(paper.mcq,paper.cases,{}).answered,0);
    }
  });
}
test('false is an answered true–false response and missing values do not count as false',()=>{
  const q=bank.caseStudies.find(c=>c.statements.some(s=>!s.answer))!,statement=q.statements.find(s=>!s.answer)!;
  const result=scoreReview([], [q],{[caseAnswerKey(q.id,statement.id)]:false});assert.equal(result.answered,1);assert.equal(result.correct,1);assert.equal(result.unanswered,3);
});
test('save and restore preserve the exact shuffled paper and checked state; stale or unknown papers are rejected',()=>{
  const a=createReviewAttempt(bank,settings,83,1000),paper=getAttemptQuestions(bank,a);a.answers[paper.mcq[0].id]=paper.mcq[0].answer;a.checkedIds=[paper.mcq[0].id];
  const restored=restoreReviewAttempt(JSON.parse(JSON.stringify(a)),GRADE_LEARNING_CONTENT)!;assert.deepEqual(getAttemptQuestions(bank,restored),paper);assert.deepEqual(restored.answers,a.answers);assert.deepEqual(restored.checkedIds,a.checkedIds);
  assert.equal(restoreReviewAttempt({...a,bankVersion:'old'},GRADE_LEARNING_CONTENT),null);assert.equal(restoreReviewAttempt({...a,mcqIds:['missing-id']},GRADE_LEARNING_CONTENT),null);assert.equal(restoreReviewAttempt({...a,mcqIds:[a.mcqIds[0],a.mcqIds[0]]},GRADE_LEARNING_CONTENT),null);
  const poisoned=restoreReviewAttempt({...a,answers:{...a.answers,other:'A'}},GRADE_LEARNING_CONTENT)!;assert.equal(poisoned.answers.other,undefined);
});
test('resetting a question removes both its saved answers and checked marker',()=>{const a=createReviewAttempt(bank,settings,7,1000),paper=getAttemptQuestions(bank,a),q=paper.cases[0];for(const s of q.statements)a.answers[caseAnswerKey(q.id,s.id)]=s.answer;a.checkedIds=[q.id];const next=clearQuestionAnswers(a,q);assert.equal(next.checkedIds.length,0);assert.equal(scoreReview([], [q],next.answers).answered,0);});
test('deadlines use wall-clock time, auto-submit at the deadline, and completed attempts are idempotent',()=>{
  const a=createReviewAttempt(bank,{...settings,mode:'exam',durationMinutes:20},5,1000);assert.equal(a.deadline,1201000);assert.equal(isAttemptExpired(a,1200999),false);assert.equal(isAttemptExpired(a,1201000),true);assert.equal(finishAttempt(a,'timeout',1001),a);
  const finished=finishAttempt(a,'manual',1210000);assert.equal(finished.reason,'timeout');assert.equal(finished.submittedAt,a.deadline);assert.equal(finishAttempt(finished,'manual',1250000),finished);
  assert.equal(createReviewAttempt(bank,settings,5,1000).deadline,null);
});
test('every suggested grade/period has both MCQ and evidence-based true–false practice',()=>{for(const data of Object.values(GRADE_LEARNING_CONTENT))for(const scope of data.examScopes){const pool=getScopedQuestions(data,scope.lessonIds);assert.ok(pool.mcq.length>0,`${data.grade}-${scope.period}`);assert.ok(pool.cases.length>=2,`${data.grade}-${scope.period}`);}});

// Labels in authored explanations must follow this paper, including colon and trailing forms.
test('shuffled answer phrases stay aligned while scenario letters and units remain unchanged',()=>{
  const examples:{grade:GradeNumber;id:string}[]=[{grade:6,id:'g6-mcq-001'},{grade:6,id:'g6-mcq-003'},{grade:6,id:'g6-mcq-008'},{grade:7,id:'g7-mcq-023'},{grade:11,id:'geo11-b23-q1'},{grade:12,id:'g12-b12-q1'}];
  for(const sample of examples){
    const data=GRADE_LEARNING_CONTENT[sample.grade],original=data.mcq.find(q=>q.id===sample.id)!;
    let changed=false;
    for(const seed of [0,1,17,421]){
      const a=createReviewAttempt(data,{...settings,grade:data.grade,lessonIds:data.lessons.map(l=>l.lessonId),mcqCount:999,caseCount:0},seed,1000);
      const q=getAttemptQuestions(data,a).mcq.find(q=>q.id===original.id)!;
      if(q.answer!==original.answer)changed=true;
      const labels=[...q.explanation.matchAll(/(?:[Cc]họn|[Đđ]áp án)\s+([ABCD])(?=[.:](?:\s|$))/g)].map(m=>m[1]);
      assert.ok(labels.length>0,q.id);assert.ok(labels.every(label=>label===q.answer),q.id);
    }
    assert.ok(changed,sample.id);
  }
  const data=GRADE_LEARNING_CONTENT[6],original=data.mcq.find(q=>q.id==='g6-mcq-009')!;
  const a=createReviewAttempt(data,{...settings,lessonIds:data.lessons.map(l=>l.lessonId),mcqCount:999,caseCount:0},17,1000);
  const q=getAttemptQuestions(data,a).mcq.find(q=>q.id===original.id)!;
  assert.equal(q.explanation.slice(q.explanation.indexOf(':')),original.explanation.slice(original.explanation.indexOf(':')));
});
