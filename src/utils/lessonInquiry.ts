import {studyStorage} from './studyStorage';
import type {InquiryQuestion} from '../types/learning';

export const INQUIRY_STORAGE_KEY='geoeasy_inquiry_progress_v1';
type Snapshot={version:1;lessons:Record<string,{revision:string;answers:Record<string,string>}>};
let memory:Snapshot={version:1,lessons:{}};
let pending=false;
const record=(value:unknown):value is Record<string,unknown>=>!!value&&typeof value==='object'&&!Array.isArray(value);

function read():Snapshot{
  if(pending)return memory;
  try{
    const raw=studyStorage()?.getItem(INQUIRY_STORAGE_KEY);
    const value:unknown=raw?JSON.parse(raw):null;
    memory=record(value)&&value.version===1&&record(value.lessons)?value as Snapshot:{version:1,lessons:{}};
  }catch{/* Retain the last readable snapshot when Storage becomes unavailable. */}
  return memory;
}

/** A completion mark or an unchecked choice never unlocks a section. */
export function getInquiryAnswers(lessonId:string,revision:string,questions:InquiryQuestion[]):Record<string,string>{
  const lessons=read().lessons;
  const row=Object.hasOwn(lessons,lessonId)?lessons[lessonId]:null;
  if(!record(row)||row.revision!==revision||!record(row.answers))return {};
  const answers=row.answers;
  return Object.fromEntries(questions.filter(q=>Object.hasOwn(answers,q.id)&&answers[q.id]===q.answer).map(q=>[q.id,q.answer]));
}

export function saveInquiryAnswer(lessonId:string,revision:string,question:InquiryQuestion,answer:string):boolean{
  if(answer!==question.answer)return false;
  const snapshot=read(),row=Object.hasOwn(snapshot.lessons,lessonId)?snapshot.lessons[lessonId]:null;
  const previous=record(row)&&row.revision===revision&&record(row.answers)?row.answers:{};
  memory={version:1,lessons:{...snapshot.lessons,[lessonId]:{revision,answers:{...previous,[question.id]:answer}}}};
  pending=true;
  try{studyStorage().setItem(INQUIRY_STORAGE_KEY,JSON.stringify(memory));pending=false;}catch{}
  return true;
}

export function hasUnsavedInquiryProgress(){return pending;}
