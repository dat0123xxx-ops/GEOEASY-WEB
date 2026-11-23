import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {
  getStoredProgress, getCompletedSectionsForLesson, toggleSectionCompleted,
  markLessonOpened, saveQuizResult, getSavedQuizResult,
} from '/workspace/sites/geoeasy/src/utils/learningProgress.ts';
import {LessonActivityBlock} from '/workspace/sites/geoeasy/src/features/lessons/engine/LessonActivityBlock.tsx';

const require=createRequire('/workspace/sites/geoeasy/package.json');
const React=require('react');
const {create,act}=require('react-test-renderer');
(globalThis as any).IS_REACT_ACT_ENVIRONMENT=true;

const lessonId='geo6-b01';
let raw:string|null=null;
const storage={
  getItem:()=>raw,
  setItem:()=>{throw new DOMException('Quota exceeded','QuotaExceededError');},
};
Object.defineProperty(globalThis,'window',{configurable:true,value:{localStorage:storage}});

const toggleResult=toggleSectionCompleted(lessonId,'sec-kinh-vi-tuyen');
const readBack=getCompletedSectionsForLesson(lessonId);
assert.equal(toggleResult,true);
assert.deepEqual(readBack,[]);
markLessonOpened(lessonId);
assert.equal(getStoredProgress().openedLessons[lessonId],undefined);
saveQuizResult(lessonId,1,1,{q1:'A'},['q1']);
assert.equal(getSavedQuizResult(lessonId),undefined);
console.log(JSON.stringify({case:'readable-storage-write-quota-error',toggleResult,sectionReadBack:readBack,openedLessonReadBack:getStoredProgress().openedLessons[lessonId]??null,quizReadBack:getSavedQuizResult(lessonId)??null}));

raw=JSON.stringify({version:1,openedLessons:{},completedSections:{[lessonId]:{}},quizResults:{}});
let completedError='';
try {
  // This is the exact operation performed by LessonEngine's opening effect.
  getCompletedSectionsForLesson(lessonId).filter(id=>id==='sec-kinh-vi-tuyen');
} catch(error) {completedError=(error as Error).message;}
assert.match(completedError,/filter is not a function/);
console.log(JSON.stringify({case:'malformed-completed-section-entry',error:completedError}));

raw=JSON.stringify({version:1,openedLessons:{},completedSections:{},quizResults:{[lessonId]:{answeredAt:1,score:1,total:1,answers:{q1:'A'},checkedIds:{}}}});
let caught:Error|undefined;
class Capture extends React.Component<any,{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(error:Error){caught=error;}
  render(){return this.state.failed?React.createElement('p',null,'route failed'):this.props.children;}
}
const activities=[{id:'q1',type:'multiple_choice',question:'Q?',options:[{id:'A',label:'A',text:'A'}],correctAnswer:'A',explanation:'E',reviewStatus:'in_review'}];
const originalError=console.error;
console.error=()=>{};
let renderer:any;
try {
  await act(async()=>{renderer=create(React.createElement(Capture,null,React.createElement(LessonActivityBlock,{lessonId,activities})));});
  assert.ok(caught);
  assert.match(caught!.message,/filter is not a function/);
  assert.equal(renderer.toJSON().children[0],'route failed');
  console.log(JSON.stringify({case:'actual-lesson-activity-restore-invalid-checkedIds',error:caught!.message,boundaryRendered:renderer.toJSON().children[0]}));
} finally {
  await act(async()=>renderer?.unmount());
  console.error=originalError;
}
