import test from 'node:test';
import assert from 'node:assert/strict';
import {INQUIRY_STORAGE_KEY,getInquiryAnswers,saveInquiryAnswer,hasUnsavedInquiryProgress} from './lessonInquiry';
import type {InquiryQuestion} from '../types/learning';

const q:InquiryQuestion={id:'gate-one',prompt:'So sánh hai vị trí.',options:[{id:'A',text:'Một'},{id:'B',text:'Hai'},{id:'C',text:'Ba'},{id:'D',text:'Bốn'}],answer:'C',hint:'Xét cùng điểm xuất phát.',explanation:'Giải thích sau khi đúng.',sourceIds:[]};

test('only correct answers for the current lesson revision restore an unlock; malformed storage and old completion marks do not',()=>{
 const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage'),values=new Map<string,string>([['geoeasy_learning_progress_v1','legacy-unchanged']]);
 let failWrite=false,failRead=false;
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(key:string)=>{if(failRead)throw Error('read denied');return values.get(key)??null;},setItem:(key:string,value:string)=>{if(failWrite)throw Error('quota');values.set(key,value);}}});
 try{
  assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{});
  assert.equal(saveInquiryAnswer('lesson','r1',q,'A'),false);
  assert.equal(values.has(INQUIRY_STORAGE_KEY),false);
  assert.equal(saveInquiryAnswer('lesson','r1',q,'C'),true);
  assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{[q.id]:'C'});
  assert.deepEqual(getInquiryAnswers('lesson','r2',[q]),{});
  assert.deepEqual(getInquiryAnswers('other','r1',[q]),{});
  assert.deepEqual(getInquiryAnswers('lesson','r1',[{...q,answer:'D'}]),{});
  values.set(INQUIRY_STORAGE_KEY,JSON.stringify({version:1,lessons:{lesson:{revision:'r1',answers:{[q.id]:'A'}}}}));
  assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{});
  values.set(INQUIRY_STORAGE_KEY,'broken JSON');assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{});
  values.set(INQUIRY_STORAGE_KEY,JSON.stringify({version:1,lessons:{lesson:{revision:'r1',answers:[]}}}));assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{});
  failWrite=true;saveInquiryAnswer('lesson','r1',q,'C');assert(hasUnsavedInquiryProgress());
  assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{[q.id]:'C'});
  failWrite=false;saveInquiryAnswer('other','r3',q,'C');assert(!hasUnsavedInquiryProgress());
  assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{[q.id]:'C'});
  failRead=true;assert.deepEqual(getInquiryAnswers('lesson','r1',[q]),{[q.id]:'C'});
  assert.equal(values.get('geoeasy_learning_progress_v1'),'legacy-unchanged');
 }finally{failRead=failWrite=false;if(original)Object.defineProperty(globalThis,'localStorage',original);else Reflect.deleteProperty(globalThis,'localStorage');}
});
