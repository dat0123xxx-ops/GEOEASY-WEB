import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire,registerHooks} from 'node:module';
import {MemoryRouter} from 'react-router-dom';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {getLessonDetailContent} from '../content/lessonData';
import {INQUIRY_STORAGE_KEY} from './lessonInquiry';
import type {LessonDetailContent} from '../types/lessonEngine';
import type {InquiryQuestion} from '../types/learning';
import {LessonEntryQuestion} from '../features/lessons/engine/LessonEntryQuestion';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,context)});
const {LessonEngine}=await import('../features/lessons/engine/LessonEngine');after(()=>css.deregister());
const textOf=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(textOf).join('');
const q=(id:string):InquiryQuestion=>({id,prompt:`Dự đoán ${id}`,options:[{id:'A',text:'Cách thứ nhất'},{id:'B',text:'Cách thứ hai'}],answer:'B',hint:'Hãy giữ cùng điều kiện so sánh.',explanation:`Lời giải ${id} chỉ hiện sau khi đúng.`,sourceIds:[]});
const original=getLessonDetailContent('geo6-b03')!;
const makeLesson=(revision='revision-1'):LessonDetailContent=>({...original,inquiryRevision:revision,visualLearning:undefined,studyGuide:undefined,relatedSimulationIds:[],keyTakeaways:['GHI NHỚ ĐƯỢC KHÓA'],sections:original.sections.filter(s=>!s.isApplication).slice(0,2).map((s,i)=>({...s,entryQuestion:q(`q${i}`),detailedContent:{paragraphs:[`CHI TIẾT BÍ MẬT ${i}`]},summaryContent:{summaryPoints:[`Ý CHÍNH BÍ MẬT ${i}`]},subsections:[{title:`Nhánh ${i}`,paragraphs:[`NHÁNH BÍ MẬT ${i}`],summaryPoints:[`TÓM TẮT NHÁNH ${i}`]}],example:`VÍ DỤ BÍ MẬT ${i}`})),activities:[0,1,2].map(i=>({id:`review-${i}`,type:'multiple_choice',question:`Ôn tập mới ${i}`,options:q('x').options.map(o=>({...o,label:o.id})),correctAnswer:'B',explanation:'Lời giải ôn tập.',reviewStatus:'in_review'}))});

// Real React state/handlers and ref fixtures; not native browser focus, layout or screenreader testing.
test('wrong attempts stay locked with one main reading view; correct answers unlock only their section, persist and expose review only after all sections',async()=>{
 const previous=new Map<string,PropertyDescriptor|undefined>(),store=new Map<string,string>();
 store.set('geoeasy_inquiry_mode_pref_v1','summary');
 store.set('geoeasy_learning_mode_pref','summary');
 const legacy={answeredAt:1,score:1,total:1,answers:{old:'A'},checkedIds:['old']};
 store.set('geoeasy_learning_progress_v1',JSON.stringify({version:1,openedLessons:{},completedSections:{},quizResults:{[original.lessonId]:legacy}}));
 const set=(key:string,value:unknown)=>{previous.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});};
 const storage={getItem:(key:string)=>store.get(key)??null,setItem:(key:string,value:string)=>store.set(key,value)};
 set('localStorage',storage);set('window',{localStorage:storage,matchMedia:()=>({matches:false,addEventListener(){},removeEventListener(){}})});
 let tree:any,focusCount=0;
 const wrap=(lesson:LessonDetailContent)=>React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:true,}},React.createElement(MemoryRouter,null,React.createElement(LessonEngine,{lesson})));
 const mount=async(lesson:LessonDetailContent)=>{await act(async()=>{tree=create(wrap(lesson),{createNodeMock:(element:any)=>element.props.className==='ge-lesson-unlocked'?{focus(){focusCount++;}}:null});});};
 const article=(i:number)=>tree.root.findByProps({id:`section-${makeLesson().sections[i].id}`});
 const choose=async(i:number,answer:string)=>{await act(async()=>article(i).findAllByType('input').find((n:any)=>n.props.value===answer).props.onChange());};
 const check=async(i:number)=>{await act(async()=>article(i).findAllByType('button').find((n:any)=>textOf(n)==='Kiểm tra và mở nội dung').props.onClick());};
 try{
  await mount(makeLesson());
  assert.doesNotMatch(textOf(tree.root),/Nghe bài|Tắt giọng đọc|Tiếp tục đọc/);
  assert.doesNotMatch(textOf(tree.root),/Ý CHÍNH BÍ MẬT|CHI TIẾT BÍ MẬT|VÍ DỤ BÍ MẬT|GHI NHỚ ĐƯỢC KHÓA|Ôn tập mới/);
  await choose(0,'A');await check(0);
  assert.match(textOf(article(0)),/Hãy giữ cùng điều kiện/);assert.doesNotMatch(textOf(article(0)),/Lời giải q0|BÍ MẬT/);
  assert.equal(article(0).findAllByProps({'data-result':'correct'}).length,0);
  assert.doesNotMatch(textOf(tree.root),/Học chi tiết|Ghi nhớ nhanh|Chế độ hiển thị bài học/);
  await choose(0,'A');await check(0);assert.match(textOf(article(0)),/Mình cùng tìm ý phù hợp/);assert.match(textOf(article(0)),/Lời giải q0/);
  assert.doesNotMatch(textOf(tree.root),/BÍ MẬT|Ôn tập mới/);assert.equal(article(0).findAllByProps({'data-result':'correct'}).length,0);
  await choose(0,'B');await check(0);assert.match(textOf(article(0)),/CHI TIẾT BÍ MẬT 0/);assert.match(textOf(article(0)),/Lời giải q0/);assert.equal(focusCount,1);
  assert.doesNotMatch(textOf(article(1)),/BÍ MẬT/);assert.doesNotMatch(textOf(tree.root),/Ôn tập mới/);
  assert.match(textOf(article(0)),/NHÁNH BÍ MẬT 0/);assert.doesNotMatch(textOf(article(0)),/Ý CHÍNH BÍ MẬT|TÓM TẮT NHÁNH/);
  await choose(1,'B');await check(1);assert.match(textOf(tree.root),/Ôn tập mới 0/);assert.match(textOf(tree.root),/GHI NHỚ ĐƯỢC KHÓA/);
  assert.equal(tree.root.findAllByProps({className:'ge-lesson-audio'}).length,0);
  const review=tree.root.findByProps({'aria-label':'Câu 1'});
  await act(async()=>review.findAllByType('input').find((n:any)=>n.props.value==='B').props.onChange());
  const saved=JSON.parse(store.get('geoeasy_learning_progress_v1')!);
  assert.deepEqual(saved.quizResults[original.lessonId],legacy);
  assert.equal(saved.quizResults[`${original.lessonId}:review:revision-1`].answers['review-0'],'B');
  assert.equal(store.get('geoeasy_inquiry_mode_pref_v1'),'summary');assert.equal(store.get('geoeasy_learning_mode_pref'),'summary');
  assert(store.get(INQUIRY_STORAGE_KEY));await act(async()=>tree.unmount());await mount(makeLesson());assert.match(textOf(tree.root),/CHI TIẾT BÍ MẬT 0/);
  await act(async()=>tree.update(wrap(makeLesson('revision-2'))));assert.doesNotMatch(textOf(tree.root),/BÍ MẬT|Ôn tập mới/);
  assert.match(textOf(tree.root),/Đã mở 0\/2/);
 }finally{if(tree)await act(async()=>tree.unmount());for(const [key,d]of previous)if(d)Object.defineProperty(globalThis,key,d);else Reflect.deleteProperty(globalThis,key);}
});

test('a learner can read the preparation and request a hint before answering; repeated wrong answers guide without emitting an unlock',async()=>{
 let tree:any;const correctCalls:string[]=[];
 const question={...q('guided'),preparation:'THÔNG TIN NỀN ĐÃ CHO'};
 const button=(name:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===name);
 const choose=async(answer:string)=>act(async()=>tree.root.findAllByType('input').find((n:any)=>n.props.value===answer).props.onChange());
 try{
  await act(async()=>{tree=create(React.createElement(LessonEntryQuestion,{question,unlocked:false,onCorrect:answer=>correctCalls.push(answer)}));});
  assert.match(textOf(tree.root),/THÔNG TIN NỀN ĐÃ CHO/);assert.match(textOf(tree.root),/không tính điểm/);
  assert.equal(button('Kiểm tra và mở nội dung').props.disabled,true);
  const hintButton=button('Em cần gợi ý'),hintId=hintButton.props['aria-controls'];
  assert.equal(tree.root.findByProps({id:hintId}).props.hidden,true);
  await act(async()=>hintButton.props.onClick());assert.equal(tree.root.findByProps({id:hintId}).props.hidden,false);assert.equal(button('Ẩn gợi ý').props['aria-expanded'],true);
  assert.deepEqual(correctCalls,[]);assert.doesNotMatch(textOf(tree.root),/Mình cùng tìm ý phù hợp/);
  await choose('A');await act(async()=>button('Kiểm tra và mở nội dung').props.onClick());assert.deepEqual(correctCalls,[]);
  await choose('A');await act(async()=>button('Kiểm tra và mở nội dung').props.onClick());
  assert.match(textOf(tree.root),/Mình cùng tìm ý phù hợp/);assert.deepEqual(correctCalls,[]);
  assert.equal(tree.root.findAllByProps({'data-result':'correct'}).length,0);
  await choose('B');assert.deepEqual(correctCalls,[]);
  await act(async()=>button('Kiểm tra và mở nội dung').props.onClick());assert.deepEqual(correctCalls,['B']);
 }finally{if(tree)await act(async()=>tree.unmount());}
});
