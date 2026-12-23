import React from 'react';
import { Check, CheckCircle2, FileText, RotateCcw } from 'lucide-react';
import { CaseStudy, LearningSource, ReviewAttempt, ReviewMCQ } from '../../types/learning';
import { caseAnswerKey } from '../../utils/review';
import { LearningTable } from '../../components/learning/LearningTable';
import { SourceLink } from '../../components/learning/SourceLink';
import {ChoiceQuestionFeedback,QuestionHint,QuestionLessonLinks,useQuestionSupport} from '../../components/learning/QuestionSupport';

export function QuestionSources({ids,sources}:{ids:string[];sources:LearningSource[]}) {
  const refs=sources.filter(source=>ids.includes(source.id));
  return refs.length?<details className="ge-question-sources"><summary>Nguồn đối chiếu ({refs.length})</summary><ul>{refs.map(source=><li key={source.id}>{source.url?<SourceLink href={source.url}>{source.publisher}: {source.title}</SourceLink>:<span>{source.publisher}: {source.title}</span>}</li>)}</ul></details>:null;
}
interface Props {index:number;answers:ReviewAttempt['answers'];reveal:boolean;canCheck:boolean;sources:LearningSource[];onAnswer:(key:string,value:ReviewAttempt['answers'][string])=>void;onCheck:()=>void;onReset:()=>void;}
import { ActivityChoices, ActivityFeedback, ActivityStatus, useActivityResetFocus } from '../../components/learning/ActivityUI';

export function MCQCard({question,index,answers,reveal,canCheck,sources,onAnswer,onCheck,onReset}:Props&{question:ReviewMCQ}) {
  const value=answers[question.id],correct=value===question.answer;
  const focus=useActivityResetFocus(reveal);
  const support=useQuestionSupport(reveal,correct,canCheck);
  return <article id={`question-${question.id}`} aria-labelledby={`title-${question.id}`} className={`ge-question-card ge-practice-review ${reveal?correct?'ge-question-correct':'ge-question-incorrect':''}`}>
    <div className="ge-question-meta"><span>CÂU {index+1}</span><span>Chọn 1 trong 4 đáp án</span></div>
    <h3 id={`title-${question.id}`} tabIndex={-1}>{question.question}</h3>
    <ActivityChoices inputRef={focus.ref} question={question.question} legendHidden
      options={question.options.map(option=>({id:option.id,letter:option.id,text:option.text}))}
      value={typeof value==='string'?value:undefined} onChange={next=>onAnswer(question.id,next as ReviewMCQ['answer'])}
      locked={reveal} correct={support.showSolution?question.answer:undefined} incorrect={reveal&&!correct}/>
    {canCheck&&<div className="ge-activity-actions"><ActivityStatus answered={value===undefined?0:1} checked={reveal} solutionShown={support.showSolution}/>
      <button type="button" className={`ge-button ${reveal?'ge-button-quiet':'ge-button-primary'}`}
        disabled={!reveal&&value===undefined} onClick={reveal?()=>{focus.request();onReset();}:onCheck}>
        {reveal?<RotateCcw size={14} aria-hidden="true"/>:<CheckCircle2 size={15} aria-hidden="true"/>}
        {reveal?'Làm lại câu này':'Kiểm tra câu này'}
      </button>
      {!reveal&&<button type="button" className="ge-button ge-button-quiet" aria-controls={support.hintId} aria-expanded={support.hintOpen} onClick={support.toggleHint}>{support.hintOpen?'Ẩn gợi ý':'Em cần gợi ý'}</button>}
    </div>}
    {canCheck&&!reveal&&<QuestionHint id={support.hintId} open={support.hintOpen} hint={question.feedback?.hint}/>}
    <ChoiceQuestionFeedback checked={reveal} correct={correct} showSolution={support.showSolution} selected={value}
      answer={`Đáp án: ${question.answer}. ${question.options.find(option=>option.id===question.answer)?.text??''}`} explanation={question.explanation}
      feedback={question.feedback} onSolution={support.toggleSolution} allowSolutionToggle={canCheck}>
      <QuestionSources ids={question.sourceIds} sources={sources}/>
      <QuestionLessonLinks lessonIds={question.lessonIds} sectionIds={question.sectionIds}/>
    </ChoiceQuestionFeedback>
  </article>;
}

export function CaseStudyCard({question,index,answers,reveal,canCheck,sources,onAnswer,onCheck,onReset}:Props&{question:CaseStudy}) {
  const answered=question.statements.filter(s=>typeof answers[caseAnswerKey(question.id,s.id)]==='boolean').length;
  const rightCount=question.statements.filter(s=>answers[caseAnswerKey(question.id,s.id)]===s.answer).length;
  const focus=useActivityResetFocus(reveal);
  const support=useQuestionSupport(reveal,rightCount===question.statements.length,canCheck);
  return <article id={`question-${question.id}`} aria-labelledby={`title-${question.id}`} className="ge-question-card ge-case-card ge-practice-review">
    <div className="ge-question-meta"><span>DỮ KIỆN {index+1}</span><span>{question.statements.length} ý đúng – sai</span></div>
    <h3 id={`title-${question.id}`} tabIndex={-1}>{question.title}</h3>
    <div className="ge-case-passage"><div className="ge-case-passage-label"><FileText size={15} aria-hidden="true"/>Đọc dữ kiện trước khi trả lời</div>
      <p>{question.passage}</p>{question.simulated&&<span className="ge-simulated-data">Dữ liệu giả định phục vụ luyện tập</span>}
      {question.table&&<LearningTable title={`Bảng dữ kiện: ${question.title}${question.table.unit?` — Đơn vị: ${question.table.unit}`:''}`}
        columns={question.table.columns} rows={question.table.rows} scrollClassName="ge-table-scroll"/>}
      <QuestionSources ids={question.sourceIds} sources={sources}/>
    </div>
    <fieldset ref={focus.ref} disabled={reveal} className="ge-true-false-statements">
      <legend className="sr-only">Đánh giá các nhận định của {question.title}</legend>
      {question.statements.map(statement=>{
        const key=caseAnswerKey(question.id,statement.id),value=answers[key],right=value===statement.answer;
        return <fieldset key={statement.id} aria-labelledby={`statement-${key}`} className={`ge-tf-statement ${reveal?right?'ge-tf-correct':'ge-tf-wrong':''}`}>
          <p id={`statement-${key}`}><strong>{statement.id.toUpperCase()}.</strong> {statement.text}</p>
          <div className="ge-tf-options">{[true,false].map(answer=><label key={String(answer)} className={`ge-tf-option ${value===answer?'ge-tf-selected':''} ${support.showSolution&&statement.answer===answer?'ge-tf-answer':''}`}>
            <input type="radio" className="sr-only" name={`answer-${key}`} value={String(answer)} checked={value===answer} onChange={()=>onAnswer(key,answer)}/>
            <span>{answer?'Đúng':'Sai'}</span>{value===answer&&<Check size={14} aria-hidden="true"/>}
          </label>)}</div>
          {reveal&&<div className="ge-tf-explanation ge-content-switch"><strong>{typeof value!=='boolean'?'Chưa trả lời.':right?'Bạn trả lời đúng.':'Bạn trả lời chưa đúng.'}{support.showSolution?` Kết luận: ${statement.answer?'Đúng':'Sai'}.`:''}</strong>
            {support.showSolution?<p>{statement.explanation}</p>:<p><strong>Gợi ý:</strong> {statement.hint||'Em đối chiếu từng vế của nhận định với dữ kiện và kiến thức đã học.'}</p>}</div>}
        </fieldset>;
      })}
    </fieldset>
    {canCheck&&<div className="ge-activity-actions"><ActivityStatus answered={answered} total={question.statements.length} checked={reveal} solutionShown={support.showSolution}/>
      <button type="button" className={`ge-button ${reveal?'ge-button-quiet':'ge-button-primary'}`}
        disabled={!reveal&&answered!==question.statements.length} onClick={reveal?()=>{focus.request();onReset();}:onCheck}>
        {reveal?<RotateCcw size={14} aria-hidden="true"/>:<CheckCircle2 size={15} aria-hidden="true"/>}
        {reveal?'Làm lại cụm dữ kiện':`Kiểm tra ${question.statements.length} ý`}
      </button>
      {!reveal&&<button type="button" className="ge-button ge-button-quiet" aria-controls={support.hintId} aria-expanded={support.hintOpen} onClick={support.toggleHint}>{support.hintOpen?'Ẩn gợi ý':'Em cần gợi ý'}</button>}
    </div>}
    {canCheck&&!reveal&&<QuestionHint id={support.hintId} open={support.hintOpen} hint="Em đọc dữ kiện trước, kiểm tra năm và đơn vị của bảng nếu có. Xét từng nhận định độc lập; một nhận định sai không quyết định các ý còn lại."/>}
    {reveal&&<ActivityFeedback outcome={rightCount===question.statements.length?'correct':'incorrect'}
      title={`Đúng ${rightCount}/${question.statements.length} ý${answered<question.statements.length?` · ${question.statements.length-answered} ý chưa trả lời`:''}.`}
      answer={support.showSolution?'Đối chiếu kết luận và lời giải dưới từng nhận định.':'Em có thể làm lại cụm dữ kiện hoặc mở lời giải để đối chiếu.'}>
      {canCheck&&rightCount<question.statements.length&&<button type="button" className="ge-button ge-button-quiet" aria-expanded={support.showSolution} onClick={support.toggleSolution}>{support.showSolution?'Ẩn lời giải':'Xem lời giải'}</button>}
      <QuestionLessonLinks lessonIds={question.lessonIds} sectionIds={question.sectionIds}/>
    </ActivityFeedback>}
  </article>;
}
