import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { GradeNumber } from '../../types';
import { CaseStudy, ReviewAttempt, ReviewMCQ, ReviewSettings } from '../../types/learning';
import { GRADE_LEARNING_CONTENT } from '../../content/learningContent';
import { useFeedback } from '../../components/ui/InteractionFeedback';
import { clearQuestionAnswers, createReviewAttempt, getAttemptQuestions, finishAttempt, isExamPeriod, readReviewHistory, readReviewSession, persistReviewResult, scoreReview, toHistoryEntry, writeReviewSession } from '../../utils/review';
import { ReviewSetup, defaultScope } from './ReviewSetup';
import { ReviewPaper } from './ReviewPaper';
import { ReviewJourney } from './ReviewJourney';
import { ReviewHistory } from './ReviewHistory';
import './review.css';
function settingsFromParams(params:URLSearchParams):ReviewSettings{
  const n=Number(params.get('lop')),grade=(n>=6&&n<=12&&Number.isInteger(n)?n:6) as GradeNumber,dot=params.get('dot'),period=isExamPeriod(dot)?dot:'mid1',bank=GRADE_LEARNING_CONTENT[grade],id=params.get('bai');
  return {grade,period,lessonIds:id&&bank.lessons.some(l=>l.lessonId===id)?[id]:defaultScope(bank,period),mode:'practice',mcqCount:10,caseCount:2,durationMinutes:30};
}
export function ReviewPage(){
  const [params,setParams]=useSearchParams(),location=useLocation(),{notify}=useFeedback();
  const [settings,setSettings]=useState(()=>settingsFromParams(params));
  const [attempt,setAttempt]=useState<ReviewAttempt|null>(()=>readReviewSession(GRADE_LEARNING_CONTENT)),[history,setHistory]=useState(readReviewHistory),[view,setView]=useState<'setup'|'paper'|'history'>('setup'),[now,setNow]=useState(Date.now),[storageFailed,setStorageFailed]=useState(false),[historyStorageFailed,setHistoryStorageFailed]=useState(false);
  const currentRef=useRef(attempt),historyRef=useRef(history),recorded=useRef(''),navigationSequence=useRef(0),ownNavigations=useRef(new Set<number>());currentRef.current=attempt;historyRef.current=history;
  const query=params.toString();
  useEffect(()=>{
    const token=location.state?.geoeasyReviewNavigation;
    // Internal URL updates can complete after another selection. Never let an
    // earlier navigation replace the user's most recent form state.
    if(typeof token==='number'&&ownNavigations.current.delete(token))return;
    const next=settingsFromParams(new URLSearchParams(query));
    setSettings(previous=>({...previous,grade:next.grade,period:next.period,lessonIds:next.lessonIds}));
    setView('setup');
  },[query,location.key]);
  useEffect(()=>{if(attempt)setStorageFailed(!writeReviewSession(attempt));},[attempt]);
  const submit=useCallback((reason:'manual'|'timeout'='manual')=>{const current=currentRef.current;if(!current||current.submittedAt!==null)return;const finished=finishAttempt(current,reason);if(finished===current)return;currentRef.current=finished;setAttempt(finished);notify(finished.reason==='timeout'?'Đã hết thời gian. Lượt làm được nộp tự động.':'Đã ghi nhận lượt làm. Hãy xem kết quả và lời giải.');},[notify]);
  useEffect(()=>{if(!attempt?.deadline||attempt.submittedAt!==null)return;setNow(Date.now());const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer);},[attempt?.id,attempt?.deadline,attempt?.submittedAt]);
  useEffect(()=>{if(attempt?.deadline&&attempt.submittedAt===null&&now>=attempt.deadline)submit('timeout');},[attempt?.deadline,attempt?.submittedAt,now,submit]);
  useEffect(()=>{if(!attempt?.submittedAt||recorded.current===attempt.id)return;recorded.current=attempt.id;const q=getAttemptQuestions(GRADE_LEARNING_CONTENT[attempt.settings.grade],attempt);const saved=persistReviewResult(toHistoryEntry(attempt,scoreReview(q.mcq,q.cases,attempt.answers)),historyRef.current);historyRef.current=saved.history;setHistory(saved.history);setHistoryStorageFailed(!saved.saved);},[attempt]);
  const focusKey=view==='paper'?`paper:${attempt?.id}:${attempt?.submittedAt}`:view;
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});document.getElementById(view==='paper'?'review-paper-heading':view==='history'?'review-history-heading':'review-setup-heading')?.focus({preventScroll:true});},[focusKey]);
  const start=(nextSettings:ReviewSettings,seed=Math.floor(Math.random()*0xffffffff))=>{try{const next=createReviewAttempt(GRADE_LEARNING_CONTENT[nextSettings.grade],nextSettings,seed);currentRef.current=next;setAttempt(next);setSettings(nextSettings);setView('paper');setNow(Date.now());}catch(e){notify(e instanceof Error?e.message:'Chưa thể tạo lượt làm. Hãy kiểm tra phạm vi bài.');}};
  const updateSettings=(next:ReviewSettings)=>{setSettings(next);if(next.grade!==settings.grade||next.period!==settings.period){const token=++navigationSequence.current;ownNavigations.current.add(token);const target=new URLSearchParams({lop:String(next.grade),dot:next.period});setParams(target,{replace:true,state:{geoeasyReviewNavigation:token}});}};
  const onAnswer=(key:string,value:ReviewAttempt['answers'][string])=>{const current=currentRef.current;if(!current||current.submittedAt!==null)return;if(current.deadline&&Date.now()>=current.deadline){submit('timeout');return;}const next={...current,answers:{...current.answers,[key]:value}};currentRef.current=next;setAttempt(next);};
  const onCheck=(id:string)=>{const current=currentRef.current;if(!current||current.submittedAt!==null||current.checkedIds.includes(id))return;const next={...current,checkedIds:[...current.checkedIds,id]};currentRef.current=next;setAttempt(next);};
  const onReset=(question:ReviewMCQ|CaseStudy)=>{const current=currentRef.current;if(!current||current.submittedAt!==null)return;const next=clearQuestionAnswers(current,question);currentRef.current=next;setAttempt(next);};
  const resume=()=>{submit('timeout');setNow(Date.now());setView('paper');};
  return <div className="ge-review-page"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <ReviewJourney area={view==='paper'?(attempt?.submittedAt!==null?'results':'paper'):view}
      hasAttempt={!!attempt} submitted={!!attempt&&attempt.submittedAt!==null} onSetup={()=>setView('setup')} onResume={resume} onHistory={()=>setView('history')}/>
    {view==='history'?<ReviewHistory history={history} current={attempt} storageFailed={historyStorageFailed} onSetup={()=>setView('setup')} onResume={resume}/>
      :view==='paper'&&attempt?<ReviewPaper attempt={attempt} bank={GRADE_LEARNING_CONTENT[attempt.settings.grade]} secondsLeft={attempt.deadline!==null&&attempt.submittedAt===null?Math.max(0,(attempt.deadline-now)/1000):null} storageFailed={storageFailed||historyStorageFailed} onBack={()=>setView('setup')} onAnswer={onAnswer} onCheck={onCheck} onReset={onReset} onSubmit={()=>submit()} onRestart={same=>start(attempt.settings,same?attempt.seed:undefined)}/>
      :<ReviewSetup settings={settings} onChange={updateSettings} onStart={start} current={attempt} onResume={resume} history={history} onHistory={()=>setView('history')}/>}
  </div></div>;
}
