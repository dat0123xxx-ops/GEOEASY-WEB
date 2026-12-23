import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { CaseStudy, ReviewAttempt, ReviewMCQ, ReviewSettings } from '../../types/learning';
import { loadGradeLearningContent } from '../../content/gradeContentLoader';
import { ContentLoadState } from '../../components/learning/ContentLoadState';
import { BankLoader, ReviewBootstrap, loadReviewBootstrap, reviewGrade, settingsFromParams } from './reviewData';
import { useFeedback } from '../../components/ui/InteractionFeedback';
import { clearQuestionAnswers, createReviewAttempt, createMistakeReviewAttempt, getAttemptQuestions, finishAttempt, readReviewHistory, readReviewSnapshot, persistReviewResult, scoreReview, toHistoryEntry, writeReviewSession } from '../../utils/review';
import { ReviewSetup, defaultScope } from './ReviewSetup';
import { ReviewPaper } from './ReviewPaper';
import { ReviewJourney } from './ReviewJourney';
import { ReviewHistory } from './ReviewHistory';

export function ReviewSession({initial,loadBank=loadGradeLearningContent}:{initial:ReviewBootstrap;loadBank?:BankLoader}){
  const [params,setParams]=useSearchParams(),location=useLocation(),{notify}=useFeedback();
  const [settings,setSettings]=useState(initial.settings);
  const [attempt,setAttempt]=useState<ReviewAttempt|null>(initial.attempt),[history,setHistory]=useState(readReviewHistory),[view,setView]=useState<'setup'|'paper'|'history'>('setup'),[now,setNow]=useState(Date.now),[storageFailed,setStorageFailed]=useState(false),[historyStorageFailed,setHistoryStorageFailed]=useState(false);
  const currentRef=useRef(attempt),historyRef=useRef(history),recorded=useRef(''),navigationSequence=useRef(0),ownNavigations=useRef(new Set<number>());currentRef.current=attempt;historyRef.current=history;
  const banks=useRef({...initial.banks}),loadSequence=useRef(0),syncedLocation=useRef<string|null>(params.toString()===initial.query?location.key:null);
  const [pending,setPending]=useState<{params:URLSearchParams;failed:boolean}|null>(()=>params.toString()!==initial.query?{params,failed:false}:null);
  const lastReady=useRef(initial.settings);if(!pending)lastReady.current=settings;
  const query=params.toString();
  const requestScope=(nextParams:URLSearchParams)=>{
    const request=++loadSequence.current;setPending({params:nextParams,failed:false});
    loadBank(reviewGrade(nextParams)).then(bank=>{
      banks.current[bank.grade]=bank;
      if(request!==loadSequence.current)return;
      const next=settingsFromParams(nextParams,bank);
      setSettings(previous=>({...previous,grade:next.grade,period:next.period,lessonIds:next.lessonIds}));setPending(null);
    }).catch(()=>{if(request===loadSequence.current)setPending({params:nextParams,failed:true});});
  };
  useEffect(()=>()=>{loadSequence.current++;},[]);
  useEffect(()=>{
    if(syncedLocation.current===location.key)return;
    syncedLocation.current=location.key;
    const token=location.state?.geoeasyReviewNavigation;
    // Internal URL updates can complete after another selection. Never let an
    // earlier navigation replace the user's most recent form state.
    if(typeof token==='number'&&ownNavigations.current.delete(token))return;
    requestScope(new URLSearchParams(query));setView('setup');
  },[query,location.key]);
  useEffect(()=>{if(attempt)setStorageFailed(!writeReviewSession(attempt));},[attempt]);
  const submit=useCallback((reason:'manual'|'timeout'='manual')=>{const current=currentRef.current;if(!current||current.submittedAt!==null)return;const finished=finishAttempt(current,reason);if(finished===current)return;currentRef.current=finished;setAttempt(finished);notify(finished.reason==='timeout'?'Đã hết thời gian. Lượt làm được nộp tự động.':'Đã ghi nhận lượt làm. Hãy xem kết quả và lời giải.');},[notify]);
  useEffect(()=>{if(!attempt?.deadline||attempt.submittedAt!==null)return;setNow(Date.now());const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer);},[attempt?.id,attempt?.deadline,attempt?.submittedAt]);
  useEffect(()=>{if(attempt?.deadline&&attempt.submittedAt===null&&now>=attempt.deadline)submit('timeout');},[attempt?.deadline,attempt?.submittedAt,now,submit]);
  useEffect(()=>{if(!attempt?.submittedAt||recorded.current===attempt.id)return;recorded.current=attempt.id;const q=getAttemptQuestions(banks.current[attempt.settings.grade],attempt);const saved=persistReviewResult(toHistoryEntry(attempt,scoreReview(q.mcq,q.cases,attempt.answers)),historyRef.current);historyRef.current=saved.history;setHistory(saved.history);setHistoryStorageFailed(!saved.saved);},[attempt]);
  const focusKey=pending?`loading:${pending.params}:${pending.failed}`:view==='paper'?`paper:${attempt?.id}:${attempt?.submittedAt}`:view;
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});document.getElementById(pending?'review-loading-heading':view==='paper'?'review-paper-heading':view==='history'?'review-history-heading':'review-setup-heading')?.focus({preventScroll:true});},[focusKey]);
  const start=(nextSettings:ReviewSettings,seed=Math.floor(Math.random()*0xffffffff))=>{try{const next=createReviewAttempt(banks.current[nextSettings.grade],nextSettings,seed);currentRef.current=next;setAttempt(next);setSettings(nextSettings);setView('paper');setNow(Date.now());}catch(e){notify(e instanceof Error?e.message:'Chưa thể tạo lượt làm. Hãy kiểm tra phạm vi bài.');}};
  const updateSettings=(next:ReviewSettings)=>{setSettings(next);if(next.grade!==settings.grade||next.period!==settings.period){const token=++navigationSequence.current;ownNavigations.current.add(token);const target=new URLSearchParams({lop:String(next.grade),dot:next.period});requestScope(target);setParams(target,{replace:true,state:{geoeasyReviewNavigation:token}});}};
  const cancelLoad=()=>{loadSequence.current++;const previous=lastReady.current;setSettings(previous);setPending(null);setView('setup');const token=++navigationSequence.current;ownNavigations.current.add(token);const target=new URLSearchParams({lop:String(previous.grade),dot:previous.period});if(previous.lessonIds.length===1)target.set('bai',previous.lessonIds[0]);setParams(target,{replace:true,state:{geoeasyReviewNavigation:token}});};
  const onAnswer=(key:string,value:ReviewAttempt['answers'][string])=>{const current=currentRef.current;if(!current||current.submittedAt!==null||current.checkedIds.some(id=>key===id||key.startsWith(id+':')))return;if(current.deadline&&Date.now()>=current.deadline){submit('timeout');return;}const next={...current,answers:{...current.answers,[key]:value}};currentRef.current=next;setAttempt(next);};
  const onCheck=(id:string)=>{const current=currentRef.current;if(!current||current.settings.mode!=='practice'||current.submittedAt!==null||current.checkedIds.includes(id))return;const next={...current,checkedIds:[...current.checkedIds,id]};currentRef.current=next;setAttempt(next);};
  const onReset=(question:ReviewMCQ|CaseStudy)=>{const current=currentRef.current;if(!current||current.settings.mode!=='practice'||current.submittedAt!==null)return;const next=clearQuestionAnswers(current,question);currentRef.current=next;setAttempt(next);};
  const retryMistakes=()=>{const current=currentRef.current;if(!current||current.submittedAt===null)return;try{const next=createMistakeReviewAttempt(banks.current[current.settings.grade],current);currentRef.current=next;setAttempt(next);setSettings(next.settings);setNow(Date.now());setView('paper');notify('Đã mở lượt luyện riêng cho các câu sai hoặc chưa trả lời. Cụm đúng – sai được luyện lại đủ bốn ý.');}catch(e){notify(e instanceof Error?e.message:'Chưa thể mở lượt luyện lại.');}};
  const resume=()=>{submit('timeout');setNow(Date.now());setView('paper');};
  if(pending)return <ContentLoadState label={`Đang mở nội dung Lớp ${reviewGrade(pending.params)}…`} failed={pending.failed} headingId="review-loading-heading" onRetry={()=>requestScope(pending.params)} onBack={cancelLoad}/>;
  return <div className="ge-review-page"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <ReviewJourney area={view==='paper'?(attempt?.submittedAt!==null?'results':'paper'):view}
      hasAttempt={!!attempt} submitted={!!attempt&&attempt.submittedAt!==null} onSetup={()=>setView('setup')} onResume={resume} onHistory={()=>setView('history')}/>
    {view==='history'?<ReviewHistory history={history} current={attempt} storageFailed={historyStorageFailed} onSetup={()=>setView('setup')} onResume={resume}/>
      :view==='paper'&&attempt?<ReviewPaper attempt={attempt} bank={banks.current[attempt.settings.grade]} secondsLeft={attempt.deadline!==null&&attempt.submittedAt===null?Math.max(0,(attempt.deadline-now)/1000):null} storageFailed={storageFailed||historyStorageFailed} onBack={()=>setView('setup')} onAnswer={onAnswer} onCheck={onCheck} onReset={onReset} onSubmit={()=>submit()} onRestart={same=>start(attempt.settings,same?attempt.seed:undefined)} onRetryMistakes={retryMistakes}/>
      :<ReviewSetup bank={banks.current[settings.grade]} settings={settings} onGradeChange={grade=>updateSettings({...settings,grade,lessonIds:grade===settings.grade?defaultScope(banks.current[grade],settings.period):[]})} onChange={updateSettings} onStart={start} current={attempt} onResume={resume} history={history} onHistory={()=>setView('history')}/>}
  </div></div>;
}

export function ReviewLoader({loadBank=loadGradeLearningContent}:{loadBank?:BankLoader}){
  const [params]=useSearchParams();
  const query=params.toString(),[snapshot]=useState(readReviewSnapshot);
  const [initial,setInitial]=useState<ReviewBootstrap|null>(null),[failed,setFailed]=useState(false),[retry,setRetry]=useState(0);
  useEffect(()=>{
    if(initial)return;
    let active=true;setFailed(false);
    loadReviewBootstrap(new URLSearchParams(query),snapshot,loadBank).then(value=>{if(active)setInitial(value);}).catch(()=>{if(active)setFailed(true);});
    return()=>{active=false;};
  },[query,retry,!!initial,loadBank]);
  if(!initial)return <ContentLoadState label={`Đang mở khu ôn tập Lớp ${reviewGrade(new URLSearchParams(query))}…`} failed={failed} onRetry={()=>setRetry(n=>n+1)}/>;
  return <ReviewSession initial={initial} loadBank={loadBank}/>;
}
