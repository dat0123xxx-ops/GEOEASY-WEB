import test from 'node:test';
import assert from 'node:assert/strict';
import React,{useState} from 'react';
import {createRequire} from 'node:module';
import {renderToStaticMarkup} from 'react-dom/server';
import {MCQCard,CaseStudyCard} from '../features/review/QuestionCards';
import {LessonActivityBlock} from '../features/lessons/engine/LessonActivityBlock';
import {ReviewPaper} from '../features/review/ReviewPaper';
import type {CaseStudy,ReviewMCQ,ReviewAttempt} from '../types/learning';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import {caseAnswerKey,createReviewAttempt,createMistakeReviewAttempt,finishAttempt,getAttemptQuestions,restoreReviewAttempt,scoreReview} from './review';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const text=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(text).join('');
const button=(tree:any,label:string)=>tree.root.findAllByType('button').find((node:any)=>text(node)===label);
const noop=()=>{};
const question:ReviewMCQ={id:'feedback-q',lessonIds:['geo6-b20'],question:'Nhánh P chảy vào sông M. P có vai trò gì?',
  options:[{id:'A',text:'Chi lưu'},{id:'B',text:'Phụ lưu'},{id:'C',text:'Lưu vực'},{id:'D',text:'Đường phân thuỷ'}],answer:'B',
  explanation:'LỜI GIẢI ĐẦY ĐỦ: P đưa nước vào sông M.',sourceIds:[],sectionIds:['geo6-b20-sgk-1'],
  feedback:{hint:'GỢI Ý RIÊNG: theo chiều nước ở chỗ gặp nhau.',optionExplanations:{A:'NHẦM LẪN RIÊNG: em đã đảo chiều vào và ra.',B:'P đưa nước vào dòng chính.',C:'Lưu vực là một vùng đất.',D:'Đây là ranh giới lưu vực.'}}};
const evidence:CaseStudy={id:'feedback-case',lessonIds:['geo6-b20'],title:'Đọc chiều dòng chảy',passage:'Giả định: P chảy vào M; Q tách nước từ M.',simulated:true,sourceIds:[],
  statements:[true,false,true,false].map((answer,i)=>({id:'abcd'[i],text:`Nhận định ${i}`,answer,explanation:`LỜI GIẢI NHẬN ĐỊNH ${i}`,hint:`GỢI Ý NHẬN ĐỊNH ${i}`}))};

test('practice selection is reversible until checking; a wrong choice gets a specific hint before an optional full solution and retry clears it',async()=>{
  let tree:any;
  function Harness(){
    const [answers,setAnswers]=useState<ReviewAttempt['answers']>({}),[checked,setChecked]=useState(false);
    return React.createElement(MCQCard,{question,index:0,answers,reveal:checked,canCheck:true,sources:[],
      onAnswer:(key,value)=>setAnswers({...answers,[key]:value}),onCheck:()=>setChecked(true),onReset:()=>{setAnswers({});setChecked(false);}});
  }
  try{
    await act(async()=>{tree=create(React.createElement(Harness));});
    assert(button(tree,'Kiểm tra câu này').props.disabled);
    await act(async()=>tree.root.findAllByType('input').find((n:any)=>n.props.value==='A').props.onChange());
    assert.doesNotMatch(text(tree.root),/NHẦM LẪN RIÊNG|LỜI GIẢI ĐẦY ĐỦ/);
    assert.equal(tree.root.findAllByProps({'data-result':'incorrect'}).length,0);
    await act(async()=>button(tree,'Em cần gợi ý').props.onClick());
    assert.match(text(tree.root),/GỢI Ý RIÊNG/);assert.doesNotMatch(text(tree.root),/LỜI GIẢI ĐẦY ĐỦ/);
    await act(async()=>button(tree,'Kiểm tra câu này').props.onClick());
    assert.match(text(tree.root),/NHẦM LẪN RIÊNG/);assert.doesNotMatch(text(tree.root),/LỜI GIẢI ĐẦY ĐỦ|Đáp án: B/);
    assert.equal(tree.root.findAllByProps({'data-result':'correct'}).length,0);
    assert.equal(tree.root.findAllByProps({'data-result':'incorrect'}).length,1);
    assert(tree.root.findAllByType('a').some((n:any)=>n.props.href==='/lop/6/geo6-b20#section-geo6-b20-sgk-1'));
    const solutionButton=button(tree,'Xem lời giải');
    await act(async()=>solutionButton.props.onClick());
    assert.match(text(tree.root),/LỜI GIẢI ĐẦY ĐỦ|Đối chiếu từng lựa chọn/);
    assert.equal(button(tree,'Ẩn lời giải'),solutionButton,'the focused solution control stays mounted');
    await act(async()=>button(tree,'Ẩn lời giải').props.onClick());
    assert.doesNotMatch(text(tree.root),/LỜI GIẢI ĐẦY ĐỦ/);
    await act(async()=>button(tree,'Xem lời giải').props.onClick());
    assert.equal(tree.root.findAllByProps({'data-result':'correct'}).length,1);
    await act(async()=>button(tree,'Làm lại câu này').props.onClick());
    assert.doesNotMatch(text(tree.root),/LỜI GIẢI ĐẦY ĐỦ|NHẦM LẪN RIÊNG/);
    await act(async()=>tree.root.findAllByType('input').find((n:any)=>n.props.value==='B').props.onChange());
    await act(async()=>button(tree,'Kiểm tra câu này').props.onClick());
    assert.match(text(tree.root),/Chính xác!|LỜI GIẢI ĐẦY ĐỦ/);
  }finally{if(tree)await act(async()=>tree.unmount());}
});

test('true-false practice requires four responses, accepts false, and separates hints from complete explanations',async()=>{
  let tree:any;
  function Harness(){
    const [answers,setAnswers]=useState<ReviewAttempt['answers']>({}),[checked,setChecked]=useState(false);
    return React.createElement(CaseStudyCard,{question:evidence,index:0,answers,reveal:checked,canCheck:true,sources:[],
      onAnswer:(key,value)=>setAnswers({...answers,[key]:value}),onCheck:()=>setChecked(true),onReset:()=>{setAnswers({});setChecked(false);}});
  }
  try{
    await act(async()=>{tree=create(React.createElement(Harness));});
    for(const [i,s]of evidence.statements.entries()){
      const field=tree.root.findAllByType('fieldset').find((n:any)=>n.props['aria-labelledby']===`statement-${evidence.id}:${s.id}`);
      await act(async()=>field.findAllByType('input').find((n:any)=>n.props.value==='false').props.onChange());
      assert.equal(button(tree,'Kiểm tra 4 ý').props.disabled,i!==3);
    }
    await act(async()=>button(tree,'Kiểm tra 4 ý').props.onClick());
    assert.match(text(tree.root),/Đúng 2\/4 ý/);assert.match(text(tree.root),/GỢI Ý NHẬN ĐỊNH 0/);
    assert.doesNotMatch(text(tree.root),/LỜI GIẢI NHẬN ĐỊNH|Kết luận:/);
    await act(async()=>button(tree,'Xem lời giải').props.onClick());
    for(let i=0;i<4;i++)assert.match(text(tree.root),new RegExp(`LỜI GIẢI NHẬN ĐỊNH ${i}`));
    await act(async()=>button(tree,'Làm lại cụm dữ kiện').props.onClick());
    assert.doesNotMatch(text(tree.root),/LỜI GIẢI NHẬN ĐỊNH|Kết luận:/);
    assert(button(tree,'Kiểm tra 4 ý').props.disabled);
  }finally{if(tree)await act(async()=>tree.unmount());}
});

test('exam cards contain no hints, verdicts, answer markers or solution controls until submission',()=>{
  const common={index:0,answers:{[question.id]:'A' as const},canCheck:false,sources:[],onAnswer:noop,onCheck:noop,onReset:noop};
  const mcq=renderToStaticMarkup(React.createElement(MCQCard,{...common,question:question,reveal:false}));
  const tf=renderToStaticMarkup(React.createElement(CaseStudyCard,{...common,question:evidence,reveal:false}));
  for(const html of [mcq,tf])assert.doesNotMatch(html,/GỢI Ý|NHẦM LẪN|LỜI GIẢI|data-result=|ge-tf-answer|Xem lời giải|Em cần gợi ý|Kết luận:/);
  const result=renderToStaticMarkup(React.createElement(MCQCard,{...common,question:question,reveal:true}));
  assert.match(result,/LỜI GIẢI ĐẦY ĐỦ/);assert.match(result,/Đáp án: B/);
  const caseResult=renderToStaticMarkup(React.createElement(CaseStudyCard,{...common,question:evidence,reveal:true}));
  for(let i=0;i<4;i++)assert.match(caseResult,new RegExp(`LỜI GIẢI NHẬN ĐỊNH ${i}`));
});

test('a lesson retries only checked wrong questions, retains correct work and keeps unrelated stored results',async()=>{
  const previous=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  const previousWindow=Object.getOwnPropertyDescriptor(globalThis,'window');
  const saved=new Map<string,string>();let tree:any;
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(key:string)=>saved.get(key)??null,setItem:(key:string,value:string)=>saved.set(key,value)}});
  Object.defineProperty(globalThis,'window',{configurable:true,value:{localStorage:globalThis.localStorage}});
  const activities=[0,1].map(i=>({id:`practice-${i}`,type:'multiple_choice' as const,question:`Câu tự kiểm tra ${i}`,options:question.options.map(o=>({...o,label:o.id})),correctAnswer:'B',explanation:'Giải thích đúng.',reviewStatus:'in_review' as const}));
  const legacy={answeredAt:1,score:1,total:1,answers:{legacy:'A'}};
  saved.set('geoeasy_learning_progress_v1',JSON.stringify({version:1,openedLessons:{},completedSections:{},quizResults:{legacy}}));
  try{
    await act(async()=>{tree=create(React.createElement(LessonActivityBlock,{activities,lessonId:'geo6-b20:review:new'}));});
    for(const [i,value]of ['B','A'].entries()){
      const article=tree.root.findByProps({'aria-label':`Câu ${i+1}`});
      await act(async()=>article.findAllByType('input').find((n:any)=>n.props.value===value).props.onChange());
      await act(async()=>article.findAllByType('button').find((n:any)=>text(n)==='Kiểm tra kết quả').props.onClick());
    }
    await act(async()=>button(tree,'Làm lại câu sai (1)').props.onClick());
    const stored=JSON.parse(saved.get('geoeasy_learning_progress_v1')!);
    assert.deepEqual(stored.quizResults.legacy,legacy);
    assert.deepEqual(stored.quizResults['geo6-b20:review:new'].answers,{'practice-0':'B'});
    assert.deepEqual(stored.quizResults['geo6-b20:review:new'].checkedIds,['practice-0']);
    assert.match(text(tree.root),/Đã kiểm tra 1\/2 câu · đúng 1\/1/);
  }finally{if(tree)await act(async()=>tree.unmount());if(previous)Object.defineProperty(globalThis,'localStorage',previous);else Reflect.deleteProperty(globalThis,'localStorage');if(previousWindow)Object.defineProperty(globalThis,'window',previousWindow);else Reflect.deleteProperty(globalThis,'window');}
});

test('shuffling keeps authored feedback attached to the actual displayed option in every grade',()=>{
  let total=0,changed=false;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const seed of [0,17,91]){
    const attempt=createReviewAttempt(bank,{grade:bank.grade,period:'final2',lessonIds:bank.lessons.map(l=>l.lessonId),mode:'practice',mcqCount:999,caseCount:0,durationMinutes:0},seed,1000);
    for(const q of getAttemptQuestions(bank,attempt).mcq){
      const source=bank.mcq.find(s=>s.id===q.id)!;if(!source.feedback)continue;total++;
      for(const option of q.options){
        const original=source.options.find(o=>o.text===option.text)!;
        changed ||= original.id!==option.id;
        assert.equal(q.feedback!.optionExplanations[option.id],source.feedback.optionExplanations[original.id],q.id+':'+option.text);
      }
    }
    assert.deepEqual(getAttemptQuestions(bank,restoreReviewAttempt(JSON.parse(JSON.stringify(attempt)),GRADE_LEARNING_CONTENT)!),getAttemptQuestions(bank,attempt));
  }
  assert.equal(total,42);assert(changed);
});

test('retry uses only incorrect or unanswered questions, includes a partly wrong case, and preserves the completed attempt',()=>{
  const bank=GRADE_LEARNING_CONTENT[8];
  const attempt=createReviewAttempt(bank,{grade:8,period:'final2',lessonIds:bank.lessons.map(l=>l.lessonId),mode:'exam',mcqCount:3,caseCount:2,durationMinutes:1},39,1000);
  const paper=getAttemptQuestions(bank,attempt);
  attempt.answers[paper.mcq[0].id]=paper.mcq[0].answer;
  attempt.answers[paper.mcq[1].id]=paper.mcq[1].options.find(o=>o.id!==paper.mcq[1].answer)!.id;
  for(const c of paper.cases)for(const s of c.statements)attempt.answers[caseAnswerKey(c.id,s.id)]=s.answer;
  const wrong=paper.cases[1];attempt.answers[caseAnswerKey(wrong.id,wrong.statements[0].id)]=!wrong.statements[0].answer;
  assert.throws(()=>createMistakeReviewAttempt(bank,attempt,2000),/nộp lượt làm/);
  const completed=finishAttempt(attempt,'manual',2000),before=JSON.stringify(completed);
  const retry=createMistakeReviewAttempt(bank,completed,3000);
  assert.deepEqual(retry.mcqIds,paper.mcq.slice(1).map(q=>q.id));assert.deepEqual(retry.caseIds,[wrong.id]);
  assert.equal(retry.settings.mode,'practice');assert.equal(retry.deadline,null);assert.equal(retry.settings.durationMinutes,0);
  assert.equal(retry.settings.mcqCount,2);assert.equal(retry.settings.caseCount,1);assert.deepEqual(retry.answers,{});
  assert.notEqual(retry.id,completed.id);assert.equal(JSON.stringify(completed),before);
  assert.deepEqual(restoreReviewAttempt(retry,GRADE_LEARNING_CONTENT),retry);
  assert.equal(scoreReview(paper.mcq,paper.cases,completed.answers).correct,8);
});

test('result filtering retains original question numbers and navigation, then starts a separate retry through its callback',async()=>{
  const bank=GRADE_LEARNING_CONTENT[6];
  const attempt=createReviewAttempt(bank,{grade:6,period:'final2',lessonIds:bank.lessons.map(l=>l.lessonId),mode:'exam',mcqCount:2,caseCount:0,durationMinutes:0},73,1000);
  const paper=getAttemptQuestions(bank,attempt);attempt.answers[paper.mcq[0].id]=paper.mcq[0].answer;
  const completed=finishAttempt(attempt,'manual',2000);let retries=0,tree:any;
  try{
    await act(async()=>{tree=create(React.createElement(ReviewPaper,{attempt:completed,bank,secondsLeft:null,storageFailed:false,onBack:noop,onAnswer:noop,onCheck:noop,onReset:noop,onSubmit:noop,onRestart:noop,onRetryMistakes:()=>{retries++;}}));});
    assert.equal(tree.root.findAllByProps({className:'ge-question-meta'}).length,2);
    await act(async()=>button(tree,'Chỉ xem câu cần ôn').props.onClick());
    assert.equal(tree.root.findAllByProps({className:'ge-question-meta'}).length,1);
    assert.match(text(tree.root.findByProps({className:'ge-question-meta'})),/CÂU 2/);
    await act(async()=>button(tree,'Luyện lại câu sai và chưa làm').props.onClick());assert.equal(retries,1);
    await act(async()=>button(tree,'Xem tất cả câu hỏi').props.onClick());
    assert.equal(tree.root.findAllByProps({className:'ge-question-meta'}).length,2);
  }finally{if(tree)await act(async()=>tree.unmount());}
});
