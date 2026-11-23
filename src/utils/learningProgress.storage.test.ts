import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import React from 'react';
import { LessonActivityBlock } from '../features/lessons/engine/LessonActivityBlock';
import type { LearningActivity, StoredLearningProgress } from '../types/lessonEngine';
import {
  getStoredProgress, saveStoredProgress, markLessonOpened, toggleSectionCompleted,
  getCompletedSectionsForLesson, saveQuizResult, getSavedQuizResult, resetLessonProgress, hasUnsavedLearningProgress,
} from './learningProgress';

const key = 'geoeasy_learning_progress_v1';
const empty = (): StoredLearningProgress => ({version:1,openedLessons:{},completedSections:{},quizResults:{}});

async function withStorage(run: (state: {raw:string|null; failWrite:boolean; failRead:boolean; unavailable:boolean}) => void | Promise<void>) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const state = {raw:null as string|null,failWrite:false,failRead:false,unavailable:false};
  const storage = {
    getItem(storageKey: string) {
      assert.equal(storageKey,key);
      if (state.failRead) throw new Error('Storage read denied');
      return state.raw;
    },
    setItem(storageKey: string, value: string) {
      assert.equal(storageKey,key);
      if (state.failWrite) throw new DOMException('Quota exceeded','QuotaExceededError');
      state.raw = value;
    },
  };
  Object.defineProperty(globalThis,'window',{configurable:true,value:{get localStorage(){
    if(state.unavailable)throw new Error('Storage access denied');
    return storage;
  }}});
  saveStoredProgress(empty());
  try { await run(state); }
  finally {
    state.failWrite=state.failRead=state.unavailable=false;
    saveStoredProgress(empty());
    if(original)Object.defineProperty(globalThis,'window',original);
    else Reflect.deleteProperty(globalThis,'window');
  }
}

test('readable Storage with failed writes keeps all learning changes until the next successful save', async()=>withStorage(state=>{
  toggleSectionCompleted('old-lesson','old-section');
  const durable = state.raw;
  state.failWrite=true;
  markLessonOpened('new-lesson');
  assert.equal(toggleSectionCompleted('new-lesson','first'),true);
  assert.deepEqual(getCompletedSectionsForLesson('new-lesson'),['first']);
  toggleSectionCompleted('new-lesson','second');
  saveQuizResult('new-lesson',1,2,{q1:'A',q2:false},['q1']);
  assert.equal(hasUnsavedLearningProgress(),true);
  assert.deepEqual(getCompletedSectionsForLesson('new-lesson'),['first','second']);
  assert.equal(getStoredProgress().openedLessons['new-lesson'].count,1);
  assert.equal(getSavedQuizResult('new-lesson')?.answers.q2,false);
  assert.equal(state.raw,durable,'The old durable snapshot must stay intact after a failed write');
  assert.equal(toggleSectionCompleted('new-lesson','first'),false);
  resetLessonProgress('old-lesson');
  state.failWrite=false;
  markLessonOpened('new-lesson');
  const saved=JSON.parse(state.raw!);
  assert.equal(saved.version,1);
  assert.deepEqual(saved.completedSections,{'new-lesson':['second']});
  assert.equal(saved.openedLessons['new-lesson'].count,2);
  assert.deepEqual(saved.quizResults['new-lesson'].checkedIds,['q1']);
  assert.equal(hasUnsavedLearningProgress(),false);
  state.raw=JSON.stringify({...saved,completedSections:{...saved.completedSections,'other-tab':['external']}});
  assert.deepEqual(getCompletedSectionsForLesson('other-tab'),['external'],'Successful storage reads must still see updates from another tab');
}));

test('Storage becoming available does not replace unsaved in-memory progress with an older snapshot', async()=>withStorage(state=>{
  toggleSectionCompleted('lesson','durable');
  state.unavailable=true;
  toggleSectionCompleted('lesson','temporary');
  state.unavailable=false;
  assert.deepEqual(getCompletedSectionsForLesson('lesson'),['durable','temporary']);
  markLessonOpened('lesson');
  assert.deepEqual(JSON.parse(state.raw!).completedSections.lesson,['durable','temporary']);
}));

test('a denied read keeps the last known learning snapshot', async()=>withStorage(state=>{
  toggleSectionCompleted('lesson','saved');
  assert.deepEqual(getCompletedSectionsForLesson('lesson'),['saved']);
  state.failRead=true;
  assert.deepEqual(getCompletedSectionsForLesson('lesson'),['saved']);
}));

test('malformed nested progress is filtered without losing valid lessons or legacy quiz answers', async()=>withStorage(state=>{
  state.raw=JSON.stringify({version:1,
    openedLessons:{good:{lastOpenedAt:123,count:2},bad:{lastOpenedAt:'yesterday',count:'2'}},
    completedSections:{good:['one',7,'one','two'],bad:{},other:['three']},
    quizResults:{
      legacy:{answeredAt:123,score:1,total:2,answers:{q1:'A',q2:false,bad:{}}},
      draft:{answeredAt:123,score:0,total:1,answers:{q:'B'},checkedIds:{}},
      bad:{answeredAt:'invalid',score:1,total:1,answers:{}},
    },
  });
  const progress=getStoredProgress();
  assert.deepEqual(getCompletedSectionsForLesson('bad'),[]);
  assert.deepEqual(progress.completedSections.good,['one','two']);
  assert.deepEqual(progress.completedSections.other,['three']);
  assert.deepEqual(progress.openedLessons,{good:{lastOpenedAt:123,count:2}});
  assert.deepEqual(progress.quizResults.legacy.answers,{q1:'A',q2:false});
  assert.equal(progress.quizResults.legacy.checkedIds,undefined,'Older saved quizzes keep their legacy restoration rule');
  assert.deepEqual(progress.quizResults.draft.checkedIds,[],'Invalid checked IDs must not reveal unconfirmed answers');
  assert.equal(progress.quizResults.bad,undefined);
  state.raw=JSON.stringify({version:1,openedLessons:[],completedSections:'broken',quizResults:[]});
  assert.deepEqual(getStoredProgress(),empty());
}));

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const activities: LearningActivity[]=[{id:'q1',type:'multiple_choice',question:'Question?',
  options:[{id:'A',label:'A',text:'Answer A'},{id:'B',label:'B',text:'Answer B'}],
  correctAnswer:'A',explanation:'Explanation',reviewStatus:'in_review'}];

test('the actual lesson activity restores malformed checked IDs without a route failure',async()=>withStorage(async state=>{
  state.raw=JSON.stringify({...empty(),quizResults:{lesson:{answeredAt:123,score:0,total:1,answers:{q1:'A'},checkedIds:{}}}});
  let tree:any;
  try {
    await act(async()=>{tree=create(React.createElement(LessonActivityBlock,{lessonId:'lesson',activities}));});
    assert.equal(tree.root.findAllByType('input').find((node:any)=>node.props.value==='A').props.checked,true);
    assert.equal(tree.root.findAllByType('fieldset')[0].props.disabled,false);
  } finally {if(tree)await act(async()=>tree.unmount());}
}));

test('the actual lesson activity keeps answers and checked state after a remount with Storage full',async()=>withStorage(async state=>{
  state.failWrite=true;
  const saveStates:boolean[]=[];
  const onProgressChange=()=>saveStates.push(hasUnsavedLearningProgress());
  let tree:any;
  try {
    await act(async()=>{tree=create(React.createElement(LessonActivityBlock,{lessonId:'lesson',activities,onProgressChange}));});
    const radio=tree.root.findAllByType('input').find((node:any)=>node.props.value==='A');
    await act(async()=>radio.props.onChange());
    const check=tree.root.findAllByType('button').find((node:any)=>node.children.includes('Kiểm tra kết quả'));
    await act(async()=>check.props.onClick());
    assert.deepEqual(saveStates,[true,true],'The lesson can warn when an answer/check is only held in memory');
    await act(async()=>tree.unmount());
    await act(async()=>{tree=create(React.createElement(LessonActivityBlock,{lessonId:'lesson',activities,onProgressChange}));});
    assert.equal(tree.root.findAllByType('input').find((node:any)=>node.props.value==='A').props.checked,true);
    assert.equal(tree.root.findAllByType('fieldset')[0].props.disabled,true);
    state.failWrite=false;
    const reset=tree.root.findAllByType('button').find((node:any)=>node.children.includes('Làm lại câu này'));
    await act(async()=>reset.props.onClick());
    assert.deepEqual(saveStates,[true,true,false],'The lesson can clear its warning after a successful retry');
    assert.deepEqual(JSON.parse(state.raw!).quizResults.lesson.checkedIds,[]);
  } finally {if(tree)await act(async()=>tree.unmount());}
}));
