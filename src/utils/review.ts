import {studyStorage} from './studyStorage';
import { CaseStudy, ChoiceId, ExamPeriod, GradeLearningContent, ReviewAttempt, ReviewHistoryEntry, ReviewMCQ, ReviewScore, ReviewSettings } from '../types/learning';
export const REVIEW_BANK_VERSION = '2026.12-question-feedback-1';
export const REVIEW_PERIODS: {id: ExamPeriod; label: string; short: string}[] = [
  {id:'mid1',label:'Giữa học kỳ I',short:'Giữa kỳ I'}, {id:'final1',label:'Cuối học kỳ I',short:'Cuối kỳ I'},
  {id:'mid2',label:'Giữa học kỳ II',short:'Giữa kỳ II'}, {id:'final2',label:'Cuối học kỳ II',short:'Cuối kỳ II'},
];
export function isExamPeriod(value: unknown): value is ExamPeriod { return REVIEW_PERIODS.some(item=>item.id===value); }
export function getScopedQuestions(bank: GradeLearningContent, lessonIds: string[]) {
  const selected = new Set(lessonIds);
  const fits = (item: {lessonIds: string[]}) => item.lessonIds.length>0 && item.lessonIds.every(id=>selected.has(id));
  return {mcq:bank.mcq.filter(fits),cases:bank.caseStudies.filter(fits)};
}
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const result=[...items]; let state=seed>>>0;
  const random=()=>{state+=0x6D2B79F5;let n=Math.imul(state^state>>>15,1|state);n^=n+Math.imul(n^n>>>7,61|n);return ((n^n>>>14)>>>0)/4294967296;};
  for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
function hashId(value: string) { return [...value].reduce((hash,char)=>Math.imul(hash^char.charCodeAt(0),16777619),2166136261)>>>0; }
const count=(value: number, max: number)=>Number.isFinite(value)?Math.max(0,Math.min(max,Math.floor(value))):0;
export function createReviewAttempt(bank: GradeLearningContent, settings: ReviewSettings, seed: number, now=Date.now()): ReviewAttempt {
  if(bank.grade!==settings.grade)throw new Error('Khối lớp không khớp ngân hàng câu hỏi.');
  const valid=new Set(bank.lessons.map(l=>l.lessonId));
  const scope=[...new Set(settings.lessonIds)].filter(id=>valid.has(id));
  const pool=getScopedQuestions(bank,scope);
  const mcqCount=count(settings.mcqCount,pool.mcq.length),caseCount=count(settings.caseCount,pool.cases.length);
  if(!mcqCount&&!caseCount)throw new Error('Hãy chọn bài học và ít nhất một câu hỏi.');
  const duration=settings.mode==='exam'?count(settings.durationMinutes,120):0;
  return {id:`review-${now}-${seed>>>0}`,bankVersion:REVIEW_BANK_VERSION,settings:{...settings,lessonIds:scope,mcqCount,caseCount,durationMinutes:duration},seed:seed>>>0,
    mcqIds:seededShuffle(pool.mcq,seed).slice(0,mcqCount).map(q=>q.id),caseIds:seededShuffle(pool.cases,seed^0x59f2a).slice(0,caseCount).map(q=>q.id),answers:{},checkedIds:[],startedAt:now,deadline:duration?now+duration*60000:null,submittedAt:null};
}
/** Reconstruct the same shuffled choices and statements after reload; grading follows their content. */
export function getAttemptQuestions(bank: GradeLearningContent, attempt: ReviewAttempt) {
  const byId=new Map(bank.mcq.map(q=>[q.id,q]));const casesById=new Map(bank.caseStudies.map(q=>[q.id,q]));
  const mcq=attempt.mcqIds.map(id=>byId.get(id)).filter((q):q is ReviewMCQ=>!!q).map(q=>{
    const choices=seededShuffle(q.options,attempt.seed^hashId(q.id));
    const answer='ABCD'[choices.findIndex(option=>option.id===q.answer)] as ChoiceId;
    // Explicit choice labels occur at the start, inside or at the end of copy.
    // Remap only answer phrases, preserving places/scenarios named A or B.
    const explanation=q.explanation.replace(/(^|[\s,;.!?])((?:[Cc]họn|[Đđ]áp án)\s+)([ABCD])(?=[.:](?:\s|$))/g,
      (_,boundary,phrase,label)=>`${boundary}${phrase}${'ABCD'[choices.findIndex(option=>option.id===label)]}`);
    return {...q,answer,explanation,options:choices.map((option,index)=>({...option,id:'ABCD'[index] as ChoiceId})),
      ...q.feedback?{feedback:{...q.feedback,optionExplanations:Object.fromEntries(choices.map((option,index)=>['ABCD'[index],q.feedback!.optionExplanations[option.id]]).filter(([,text])=>text))}}:{}};
  });
  const cases=attempt.caseIds.map(id=>casesById.get(id)).filter((q):q is CaseStudy=>!!q).map(q=>({...q,statements:seededShuffle(q.statements,attempt.seed^hashId(q.id)).map((statement,index)=>({...statement,id:'abcd'[index]}))}));
  return {mcq,cases};
}
export function caseAnswerKey(id:string,statement:string){return `${id}:${statement}`;}
export function isAttemptExpired(attempt:ReviewAttempt,now=Date.now()){return attempt.submittedAt===null&&attempt.deadline!==null&&now>=attempt.deadline;}
export function finishAttempt(attempt:ReviewAttempt,reason:'manual'|'timeout',now=Date.now()):ReviewAttempt{
  if(attempt.submittedAt!==null)return attempt;
  const expired=isAttemptExpired(attempt,now);
  if(reason==='timeout'&&!expired)return attempt;
  return {...attempt,reason:expired?'timeout':reason,submittedAt:expired?attempt.deadline:Math.max(attempt.startedAt,now)};
}
export function scoreReview(mcq:ReviewMCQ[],cases:CaseStudy[],answers:ReviewAttempt['answers']):ReviewScore {
  let mcqCorrect=0,tfCorrect=0,answered=0;
  for(const q of mcq){const value=answers[q.id];if(q.options.some(o=>o.id===value)){answered++;if(value===q.answer)mcqCorrect++;}}
  let tfTotal=0;
  for(const q of cases)for(const s of q.statements){tfTotal++;const value=answers[caseAnswerKey(q.id,s.id)];if(typeof value==='boolean'){answered++;if(value===s.answer)tfCorrect++;}}
  const total=mcq.length+tfTotal,correct=mcqCorrect+tfCorrect;
  return {correct,answered,total,unanswered:total-answered,score:total?Math.round(correct/total*100)/10:0,mcq:{correct:mcqCorrect,total:mcq.length},trueFalse:{correct:tfCorrect,total:tfTotal}};
}
export function clearQuestionAnswers(attempt:ReviewAttempt,question:ReviewMCQ|CaseStudy):ReviewAttempt {
  const answers={...attempt.answers};
  if('statements' in question)question.statements.forEach(s=>delete answers[caseAnswerKey(question.id,s.id)]);else delete answers[question.id];
  return {...attempt,answers,checkedIds:attempt.checkedIds.filter(id=>id!==question.id)};
}
/** Start a separate practice attempt; the completed score and history remain unchanged. */
export function createMistakeReviewAttempt(bank:GradeLearningContent,previous:ReviewAttempt,now=Date.now()):ReviewAttempt{
  if(previous.submittedAt===null)throw new Error('Em nộp lượt làm trước khi luyện lại câu cần ôn.');
  const paper=getAttemptQuestions(bank,previous);
  const mcqIds=paper.mcq.filter(q=>previous.answers[q.id]!==q.answer).map(q=>q.id);
  const caseIds=paper.cases.filter(q=>q.statements.some(s=>previous.answers[caseAnswerKey(q.id,s.id)]!==s.answer)).map(q=>q.id);
  if(!mcqIds.length&&!caseIds.length)throw new Error('Lượt làm này không có câu cần ôn lại.');
  const next=createReviewAttempt(bank,{...previous.settings,mode:'practice',durationMinutes:0,mcqCount:mcqIds.length,caseCount:caseIds.length},(previous.seed+0x9e3779b9)>>>0,now);
  return {...next,mcqIds,caseIds};
}
export function restoreReviewAttempt(raw:unknown,banks:Record<number,GradeLearningContent>):ReviewAttempt|null {
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;const a=raw as ReviewAttempt;
  if(a.bankVersion!==REVIEW_BANK_VERSION||typeof a.id!=='string'||!a.id.trim()||!a.settings||!isExamPeriod(a.settings.period))return null;
  const bank=banks[a.settings.grade];
  if(!Number.isInteger(a.settings.grade)||a.settings.grade<6||a.settings.grade>12)return null;
  if(!bank||!['practice','exam'].includes(a.settings.mode)||!Array.isArray(a.settings.lessonIds)||!Array.isArray(a.mcqIds)||!Array.isArray(a.caseIds)||!Array.isArray(a.checkedIds))return null;
  if(!Number.isFinite(a.startedAt)||a.startedAt<=0||!Number.isFinite(new Date(a.startedAt).getTime())||!Number.isInteger(a.seed)||a.seed<0||a.seed>0xffffffff)return null;
  if(![a.settings.mcqCount,a.settings.caseCount,a.settings.durationMinutes].every(n=>Number.isInteger(n)&&n>=0)||a.settings.durationMinutes>120)return null;
  if(a.settings.mcqCount!==a.mcqIds.length||a.settings.caseCount!==a.caseIds.length)return null;
  if(a.settings.mode==='practice'&&a.settings.durationMinutes!==0)return null;
  const expectedDeadline=a.settings.mode==='exam'&&a.settings.durationMinutes?a.startedAt+a.settings.durationMinutes*60000:null;
  if(a.deadline!==expectedDeadline)return null;
  if(a.submittedAt!==null&&(!Number.isFinite(a.submittedAt)||!Number.isFinite(new Date(a.submittedAt).getTime())||a.submittedAt<a.startedAt))return null;
  if(a.submittedAt!==null&&a.deadline!==null&&a.submittedAt>a.deadline)return null;
  if(a.reason!==undefined&&!['manual','timeout'].includes(a.reason))return null;
  if(a.submittedAt===null&&a.reason!==undefined)return null;
  if(a.reason==='timeout'&&(a.deadline===null||a.submittedAt!==a.deadline))return null;
  const validLessons=new Set(bank.lessons.map(l=>l.lessonId));
  if(!a.settings.lessonIds.length||a.settings.lessonIds.length!==new Set(a.settings.lessonIds).size||!a.settings.lessonIds.every(id=>validLessons.has(id)))return null;
  if(a.mcqIds.length!==new Set(a.mcqIds).size||a.caseIds.length!==new Set(a.caseIds).size||!a.mcqIds.length&&!a.caseIds.length)return null;
  const pool=getScopedQuestions(bank,a.settings.lessonIds);
  if(!a.mcqIds.every(id=>pool.mcq.some(q=>q.id===id))||!a.caseIds.every(id=>pool.cases.some(q=>q.id===id)))return null;
  const paper=getAttemptQuestions(bank,a),answers:ReviewAttempt['answers']={};
  if(a.answers&&typeof a.answers==='object'){
    for(const q of paper.mcq)if(q.options.some(o=>o.id===a.answers[q.id]))answers[q.id]=a.answers[q.id];
    for(const q of paper.cases)for(const s of q.statements){const key=caseAnswerKey(q.id,s.id);if(typeof a.answers[key]==='boolean')answers[key]=a.answers[key];}
  }
  const eligible=new Set([...a.mcqIds,...a.caseIds]);
  return {...a,answers,checkedIds:[...new Set(a.checkedIds.filter(id=>eligible.has(id)))]};
}
export function formatReviewTime(seconds:number){const time=Math.max(0,Math.ceil(seconds));return `${Math.floor(time/60).toString().padStart(2,'0')}:${(time%60).toString().padStart(2,'0')}`;}
export function toHistoryEntry(a:ReviewAttempt,result:ReviewScore):ReviewHistoryEntry {const submitted=a.submittedAt??a.startedAt;return {...result,id:a.id,grade:a.settings.grade,period:a.settings.period,mode:a.settings.mode,lessonCount:a.settings.lessonIds.length,submittedAt:submitted,elapsedSeconds:Math.max(0,Math.floor((submitted-a.startedAt)/1000))};}
const SESSION_KEY='geoeasy_review_attempt_v1',HISTORY_KEY='geoeasy_review_history_v1';
export function readReviewSnapshot():unknown {try{return JSON.parse(studyStorage().getItem(SESSION_KEY)||'null');}catch{return null;}}
export function readReviewSession(banks:Record<number,GradeLearningContent>,now=Date.now()):ReviewAttempt|null {try{const attempt=restoreReviewAttempt(readReviewSnapshot(),banks);return attempt?finishAttempt(attempt,'timeout',now):null;}catch{return null;}}
export function writeReviewSession(attempt:ReviewAttempt):boolean {try{studyStorage().setItem(SESSION_KEY,JSON.stringify(attempt));return true;}catch{return false;}}
function cleanReviewHistory(raw:unknown):ReviewHistoryEntry[]{
  if(!Array.isArray(raw))return [];
  const valid=raw.filter(i=>{
    if(!i||typeof i.id!=='string'||!i.id.trim()||!Number.isInteger(i.grade)||i.grade<6||i.grade>12||!Number.isFinite(i.submittedAt)||i.submittedAt<=0||!Number.isFinite(new Date(i.submittedAt).getTime())||!Number.isFinite(i.score)||i.score<0||i.score>10||!Number.isInteger(i.total)||i.total<=0)return false;
    // Older summaries omit detailed counters. Keep those rows and their UI fallback.
    for(const key of ['correct','answered','unanswered'])if(i[key]!==undefined&&(!Number.isInteger(i[key])||i[key]<0||i[key]>i.total))return false;
    if(i.correct!==undefined&&i.answered!==undefined&&i.correct>i.answered)return false;
    if(i.answered!==undefined&&i.unanswered!==undefined&&i.answered+i.unanswered!==i.total)return false;
    if(i.elapsedSeconds!==undefined&&(!Number.isFinite(i.elapsedSeconds)||i.elapsedSeconds<0))return false;
    if(i.lessonCount!==undefined&&(!Number.isInteger(i.lessonCount)||i.lessonCount<=0))return false;
    return true;
  }).sort((a,b)=>b.submittedAt-a.submittedAt);
  const seen=new Set<string>();return valid.filter(i=>{if(seen.has(i.id))return false;seen.add(i.id);return true;}).slice(0,12);
}
export function readReviewHistory():ReviewHistoryEntry[]{try{return cleanReviewHistory(JSON.parse(studyStorage().getItem(HISTORY_KEY)||'[]'));}catch{return [];}}
export function persistReviewResult(entry:ReviewHistoryEntry,previous:ReviewHistoryEntry[]=[]){
  const history=cleanReviewHistory([entry,...[...previous,...readReviewHistory()].filter(i=>i.id!==entry.id)]);
  try{studyStorage().setItem(HISTORY_KEY,JSON.stringify(history));return {history,saved:true};}catch{return {history,saved:false};}
}
export function recordReviewResult(entry:ReviewHistoryEntry){return persistReviewResult(entry).history;}
