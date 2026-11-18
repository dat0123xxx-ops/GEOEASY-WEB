import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { GRADE_LEARNING_CONTENT } from '/workspace/sites/geoeasy/src/content/learningContent';
import { createReviewAttempt,getAttemptQuestions,caseAnswerKey,finishAttempt,scoreReview,toHistoryEntry } from '/workspace/sites/geoeasy/src/utils/review';
import { ReviewPaper } from '/workspace/sites/geoeasy/src/features/review/ReviewPaper';
import { ReviewHistory } from '/workspace/sites/geoeasy/src/features/review/ReviewHistory';
import { ReviewPage } from '/workspace/sites/geoeasy/src/features/review/ReviewPage';
import { InteractionFeedback } from '/workspace/sites/geoeasy/src/components/ui/InteractionFeedback';
import { ThemeProvider } from '/workspace/sites/geoeasy/src/components/layout/ThemeProvider';

const noop=()=>{};
const decode=(s:string)=>s.replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');
const text=(s:string)=>decode(s.replace(/<[^>]*>/g,''));
const render=(node:React.ReactNode)=>renderToStaticMarkup(<MemoryRouter>{node}</MemoryRouter>);
const states:any[]=[];
let current:any;
for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const scope of bank.examScopes)for(const mode of ['practice','exam'] as const)for(const state of ['active','middle','submitted']) {
  let attempt=createReviewAttempt(bank,{grade:bank.grade,period:scope.period,lessonIds:scope.lessonIds,mode,mcqCount:10,caseCount:2,durationMinutes:20},17,1000);
  const questions=getAttemptQuestions(bank,attempt),first=questions.mcq[0],c=questions.cases[0];
  attempt.answers[first.id]=first.answer;
  attempt.answers[caseAnswerKey(c.id,c.statements[0].id)]=false;
  if(state==='middle'&&mode==='practice') {
    for(const s of c.statements)attempt.answers[caseAnswerKey(c.id,s.id)]=false;
    attempt.checkedIds=[first.id,c.id];
  }
  if(state==='submitted')attempt=finishAttempt(attempt,'manual',2000);
  if(state==='middle'&&mode==='exam')attempt=finishAttempt(attempt,'timeout',attempt.deadline!+5000);
  const closed=attempt.submittedAt!==null;
  const html=render(<ReviewPaper attempt={attempt} bank={bank} secondsLeft={!closed&&attempt.deadline?1199:null} storageFailed={false} onBack={noop} onAnswer={noop} onCheck={noop} onReset={noop} onSubmit={noop} onRestart={noop}/>);
  const plain=text(html);
  assert.ok(html.includes('id="review-paper-heading"'));
  if(closed) {
    assert.ok(plain.includes(first.explanation));assert.ok(html.includes('disabled=""'));
    assert.ok(plain.includes('ĐIỂM TỰ LUYỆN'));assert.ok(plain.includes('Làm lại bộ này'));
    assert.ok(!plain.includes('Nộp và xem kết quả'));
    assert.ok(!html.includes('class="ge-exam-timer'));
    if(attempt.reason==='timeout')assert.ok(plain.includes('Lượt làm được nộp tự động.'));
    current=attempt;
  } else if(mode==='exam') {
    assert.ok(!plain.includes(first.explanation));assert.ok(!plain.includes('Kiểm tra câu này'));
    assert.ok(plain.includes('Đáp án mở sau khi nộp đề.'));assert.ok(plain.includes('19:59'));
  } else if(state==='middle') {
    assert.ok(plain.includes(first.explanation));assert.ok(plain.includes('Làm lại câu này'));assert.ok(plain.includes('Làm lại cụm dữ kiện'));
  } else assert.ok(!plain.includes(first.explanation));
  const score=scoreReview(questions.mcq,questions.cases,attempt.answers);
  states.push({grade:bank.grade,period:scope.period,mode,state,closed,reason:attempt.reason??null,answered:score.answered,total:score.total});
}
const bank=GRADE_LEARNING_CONTENT[current.settings.grade],paper=getAttemptQuestions(bank,current),entry=toHistoryEntry(current,scoreReview(paper.mcq,paper.cases,current.answers));
const legacy={id:'legacy-summary',grade:6,submittedAt:1000,score:4,total:10};
const historyCases=[{name:'empty',history:[],current:null,storageFailed:false},{name:'legacy',history:[legacy],current:null,storageFailed:false},{name:'result',history:[entry,legacy],current,storageFailed:false},{name:'storage-blocked',history:[entry],current,storageFailed:true}];
for(const example of historyCases) {
  const html=render(<ReviewHistory {...example as any} onSetup={noop} onResume={noop}/>),plain=text(html);
  assert.ok(html.includes('id="review-history-heading"'));
  if(example.name==='empty')assert.ok(plain.includes('Chưa có lượt đã hoàn thành.'));
  if(example.name==='legacy')assert.ok(plain.includes('LƯỢT ĐÃ LƯU'));
  if(example.name==='result')assert.equal((plain.match(/Xem kết quả/g)??[]).length,1);
  if(example.storageFailed)assert.ok(plain.includes('Lịch sử mới chỉ đang giữ trong trang này.'));
}
const setupCases=['expired','active','blocked-storage'];
for(const name of setupCases) {
  const a=createReviewAttempt(GRADE_LEARNING_CONTENT[6],{grade:6,period:'mid1',lessonIds:GRADE_LEARNING_CONTENT[6].examScopes[0].lessonIds,mode:'exam',mcqCount:10,caseCount:2,durationMinutes:20},17,name==='expired'?1000:Date.now());
  globalThis.localStorage={getItem:key=>{if(name==='blocked-storage')throw Error('blocked');return key==='geoeasy_review_attempt_v1'?JSON.stringify(a):null;},setItem:noop,removeItem:noop,clear:noop,key:()=>null,length:0};
  const html=renderToStaticMarkup(<ThemeProvider><InteractionFeedback><MemoryRouter initialEntries={['/on-tap?lop=6']}><ReviewPage/></MemoryRouter></InteractionFeedback></ThemeProvider>),plain=text(html);
  assert.ok(html.includes('id="review-setup-heading"'));
  if(name==='expired'){assert.ok(plain.includes('Xem lại kết quả và lời giải.'));assert.ok(!plain.includes('BẠN CÓ MỘT LƯỢT CHƯA NỘP'));}
  if(name==='active')assert.ok(plain.includes('BẠN CÓ MỘT LƯỢT CHƯA NỘP'));
  if(name==='blocked-storage')assert.ok(!plain.includes('BẠN CÓ MỘT LƯỢT CHƯA NỘP'));
}
const result={reviewPaperStates:states.length,historyStates:historyCases.length,initialSetupStates:setupCases,states,limitations:'React SSR initial markup only. No browser effects/events/timers, keyboard/focus, computed CSS or actual storage. Lifecycle and persistence functions have separate tests with controlled clocks and Storage stubs.'};
writeFileSync('/workspace/work/u65-u66/U65-static.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({reviewPaperStates:states.length,historyStates:historyCases.length,initialSetupStates:setupCases.length}));
