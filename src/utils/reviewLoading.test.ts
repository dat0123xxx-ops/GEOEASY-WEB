import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {MemoryRouter,useNavigate,type NavigateFunction} from 'react-router-dom';
import {ReviewLoader,ReviewSession} from '../features/review/ReviewSession';
import {ReviewSetup} from '../features/review/ReviewSetup';
import {ReviewHistory} from '../features/review/ReviewHistory';
import {ReviewPaper} from '../features/review/ReviewPaper';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {GRADE_LEARNING_CONTENT as banks} from '../content/learningContent';
import {loadReviewBootstrap,type BankLoader} from '../features/review/reviewData';
import {createReviewAttempt} from './review';
import type {GradeNumber} from '../types';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const feedback={notify:()=>{},reducedMotion:true,systemReduced:true,toggleMotion:()=>{}};
const deferred=<T,>()=>{let resolve!:(value:T)=>void,reject!:(reason:Error)=>void;const promise=new Promise<T>((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};};
const flush=async()=>{await Promise.resolve();await Promise.resolve();};

async function environment(run:(state:{storage:Map<string,string>;failWrite:boolean})=>Promise<void>){
  const saved=new Map(['window','document','localStorage'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  const state={storage:new Map<string,string>(),failWrite:false};
  Object.defineProperties(globalThis,{
    window:{configurable:true,value:{scrollTo(){}}},
    document:{configurable:true,value:{getElementById(){return null;}}},
    localStorage:{configurable:true,value:{getItem:(key:string)=>state.storage.get(key)??null,setItem:(key:string,value:string)=>{if(state.failWrite)throw new Error('Storage denied');state.storage.set(key,value);}}},
  });
  try{await run(state);}finally{for(const [key,descriptor]of saved){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}}
}
function shell(child:React.ReactNode,url='/on-tap?lop=6'){
  return React.createElement(MemoryRouter,{initialEntries:[url]},React.createElement(FeedbackContext.Provider,{value:feedback},child));
}

test('failed bootstrap does not overwrite saved attempt and retry restores it from the same snapshot',async()=>environment(async state=>{
  const bank=banks[12],attempt=createReviewAttempt(bank,{grade:12,period:'mid1',lessonIds:bank.examScopes[0].lessonIds,mode:'practice',mcqCount:2,caseCount:1,durationMinutes:0},25);
  attempt.answers[attempt.mcqIds[0]]='B';state.storage.set('geoeasy_review_attempt_v1',JSON.stringify(attempt));
  const original=state.storage.get('geoeasy_review_attempt_v1');let fail=true;
  const loader:BankLoader=async grade=>{if(fail)throw new Error('Expected network error');return banks[grade];};
  let tree:any;
  try{
    await act(async()=>{tree=create(shell(React.createElement(ReviewLoader,{loadBank:loader})));await flush();});
    assert.equal(state.storage.get('geoeasy_review_attempt_v1'),original);
    assert.equal(tree.root.findAllByType(ReviewSession).length,0);
    assert.equal(tree.root.findByProps({role:'alert'}).props['aria-busy'],false);
    fail=false;
    await act(async()=>{tree.root.findByType('button').props.onClick();await flush();});
    assert.equal(tree.root.findByType(ReviewSetup).props.current.id,attempt.id);
    assert.deepEqual(tree.root.findByType(ReviewSetup).props.current.answers,attempt.answers);
    await act(async()=>tree.root.findByType(ReviewSetup).props.onResume());
    assert.equal(tree.root.findByType(ReviewPaper).props.bank.grade,12);
  }finally{if(tree)await act(async()=>tree.unmount());}
}));

test('query loads resolve in order of latest navigation without resetting memory-only attempt/history or form options',async()=>environment(async state=>{
  state.failWrite=true;
  const initial=await loadReviewBootstrap(new URLSearchParams('lop=6'),null);
  const waiting=new Map<GradeNumber,ReturnType<typeof deferred<typeof banks[6]>>>();
  const loader:BankLoader=grade=>{const value=deferred<typeof banks[6]>();waiting.set(grade,value);return value.promise;};
  let navigate!:NavigateFunction;
  function Navigation(){navigate=useNavigate();return null;}
  let tree:any;
  try{
    await act(async()=>{tree=create(shell(React.createElement(React.Fragment,null,React.createElement(Navigation),React.createElement(ReviewSession,{initial,loadBank:loader}))));});
    const settings={...tree.root.findByType(ReviewSetup).props.settings,mode:'exam',mcqCount:5,caseCount:1,durationMinutes:45};
    await act(async()=>tree.root.findByType(ReviewSetup).props.onStart(settings,123));
    const id=tree.root.findByType(ReviewPaper).props.attempt.id;
    await act(async()=>tree.root.findByType(ReviewPaper).props.onSubmit());
    await act(async()=>tree.root.findByType(ReviewPaper).props.onBack());
    const before=tree.root.findByType(ReviewSetup).props;
    assert.equal(before.history.length,1);
    await act(async()=>{await navigate('/on-tap?lop=7');});
    await act(async()=>{await navigate('/on-tap?lop=12');});
    await act(async()=>{waiting.get(12)!.resolve(banks[12]);await flush();});
    await act(async()=>{waiting.get(7)!.resolve(banks[7]);await flush();});
    const after=tree.root.findByType(ReviewSetup).props;
    assert.equal(after.settings.grade,12);
    assert.equal(after.settings.durationMinutes,45);
    assert.equal(after.settings.mode,'exam');
    assert.equal(after.current.id,id);assert.equal(after.history.length,1);
    await act(async()=>after.onHistory());
    assert.equal(tree.root.findByType(ReviewHistory).props.history[0].id,id);
  }finally{if(tree)await act(async()=>tree.unmount());}
}));

test('an active exam times out once at the original deadline while a different grade is loading',async()=>environment(async()=>{
  const start=Date.now()-59_900,bank=banks[6],attempt=createReviewAttempt(bank,{grade:6,period:'mid1',lessonIds:bank.examScopes[0].lessonIds,mode:'exam',mcqCount:2,caseCount:1,durationMinutes:1},77,start);
  const initial=await loadReviewBootstrap(new URLSearchParams('lop=6'),attempt),wait=deferred<typeof bank>();
  let navigate!:NavigateFunction;
  function Navigation(){navigate=useNavigate();return null;}
  const originalNow=Date.now;let tree:any;
  try{
    await act(async()=>{tree=create(shell(React.createElement(React.Fragment,null,React.createElement(Navigation),React.createElement(ReviewSession,{initial,loadBank:()=>wait.promise}))));});
    Date.now=()=>attempt.deadline!+5000;
    await act(async()=>{await navigate('/on-tap?lop=12');await new Promise(resolve=>setTimeout(resolve,1100));});
    await act(async()=>{wait.resolve(banks[12]);await flush();});
    const setup=tree.root.findByType(ReviewSetup).props;
    assert.equal(setup.current.submittedAt,attempt.deadline);
    assert.equal(setup.current.reason,'timeout');assert.equal(setup.history.length,1);
    await act(async()=>setup.onResume());
    assert.equal(tree.root.findByType(ReviewPaper).props.attempt.submittedAt,attempt.deadline);
  }finally{Date.now=originalNow;if(tree)await act(async()=>tree.unmount());}
}));

test('internal grade navigation can fail and retry without losing mode or accepting an older response',async()=>environment(async()=>{
  const initial=await loadReviewBootstrap(new URLSearchParams('lop=6'),null);
  const waiting=new Map<GradeNumber,ReturnType<typeof deferred<typeof banks[6]>>>();
  const loader:BankLoader=grade=>{const request=deferred<typeof banks[6]>();waiting.set(grade,request);return request.promise;};
  let tree:any;
  try{
    await act(async()=>{tree=create(shell(React.createElement(ReviewSession,{initial,loadBank:loader})));});
    await act(async()=>{const props=tree.root.findByType(ReviewSetup).props;props.onChange({...props.settings,mode:'exam',durationMinutes:45});});
    const setup=tree.root.findByType(ReviewSetup).props;
    await act(async()=>{setup.onGradeChange(7);setup.onGradeChange(12);});
    await act(async()=>{waiting.get(7)!.resolve(banks[7]);waiting.get(12)!.reject(new Error('Expected failed request'));await flush();});
    assert.equal(tree.root.findAllByType(ReviewSetup).length,0);
    assert.equal(tree.root.findByProps({role:'alert'}).props['aria-busy'],false);
    await act(async()=>tree.root.findAllByType('button').find((node:any)=>node.children.includes('Thử lại')).props.onClick());
    await act(async()=>{waiting.get(12)!.resolve(banks[12]);await flush();});
    const next=tree.root.findByType(ReviewSetup).props;
    assert.equal(next.settings.grade,12);assert.equal(next.settings.mode,'exam');assert.equal(next.settings.durationMinutes,45);
    assert.ok(next.settings.lessonIds.length>0);
    await act(async()=>next.onGradeChange(12));
    assert.ok(tree.root.findByType(ReviewSetup).props.settings.lessonIds.length>0);
    await act(async()=>tree.root.findByType(ReviewSetup).props.onGradeChange(7));
    await act(async()=>{waiting.get(7)!.reject(new Error('Expected offline request'));await flush();});
    await act(async()=>tree.root.findAllByType('button').find((node:any)=>node.children.includes('Quay lại nội dung đã mở')).props.onClick());
    assert.equal(tree.root.findByType(ReviewSetup).props.settings.grade,12);
    assert.equal(tree.root.findByType(ReviewSetup).props.settings.mode,'exam');
  }finally{if(tree)await act(async()=>tree.unmount());}
}));

test('the initial loader follows a newer URL before its first bank resolves and ignores the failed older request',async()=>environment(async()=>{
  const waiting=new Map<GradeNumber,ReturnType<typeof deferred<typeof banks[6]>>>();
  const loader:BankLoader=grade=>{const request=deferred<typeof banks[6]>();waiting.set(grade,request);return request.promise;};
  let navigate!:NavigateFunction;
  function Navigation(){navigate=useNavigate();return null;}
  let tree:any;
  try{
    await act(async()=>{tree=create(shell(React.createElement(React.Fragment,null,React.createElement(Navigation),React.createElement(ReviewLoader,{loadBank:loader}))));});
    await act(async()=>{await navigate('/on-tap?lop=12');});
    await act(async()=>{waiting.get(12)!.resolve(banks[12]);await flush();});
    assert.equal(tree.root.findByType(ReviewSetup).props.settings.grade,12);
    await act(async()=>{waiting.get(6)!.reject(new Error('Expected old request failure'));await flush();});
    assert.equal(tree.root.findByType(ReviewSetup).props.settings.grade,12);
    assert.equal(tree.root.findAllByProps({role:'alert'}).length,0);
  }finally{if(tree)await act(async()=>tree.unmount());}
}));
