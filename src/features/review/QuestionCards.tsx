import React, { useId } from 'react';
import { Check, CheckCircle2, ExternalLink, FileText, RotateCcw } from 'lucide-react';
import { CaseStudy, LearningSource, ReviewAttempt, ReviewMCQ } from '../../types/learning';
import { caseAnswerKey } from '../../utils/review';

export function QuestionSources({ids,sources}:{ids:string[];sources:LearningSource[]}) {
  const refs=sources.filter(source=>ids.includes(source.id));
  return refs.length?<details className="ge-question-sources"><summary>Nguồn đối chiếu ({refs.length})</summary><ul>{refs.map(source=><li key={source.id}>{source.url?<a href={source.url} target="_blank" rel="noreferrer">{source.publisher}: {source.title}<ExternalLink size={11}/></a>:<span>{source.publisher}: {source.title}</span>}</li>)}</ul></details>:null;
}
interface Props {index:number;answers:ReviewAttempt['answers'];reveal:boolean;canCheck:boolean;sources:LearningSource[];onAnswer:(key:string,value:ReviewAttempt['answers'][string])=>void;onCheck:()=>void;onReset:()=>void;}
import { ActivityChoices, ActivityFeedback, ActivityStatus, useActivityResetFocus } from '../../components/learning/ActivityUI';

export function MCQCard({question,index,answers,reveal,canCheck,sources,onAnswer,onCheck,onReset}:Props&{question:ReviewMCQ}) {
  const value=answers[question.id],correct=value===question.answer;
  const focus=useActivityResetFocus(reveal);
  return <article id={`question-${question.id}`} aria-labelledby={`title-${question.id}`} className={`ge-question-card ge-practice-review ${reveal?correct?'ge-question-correct':'ge-question-incorrect':''}`}>
    <div className="ge-question-meta"><span>CÂU {index+1}</span><span>Chọn 1 trong 4 đáp án</span></div>
    <h3 id={`title-${question.id}`} tabIndex={-1}>{question.question}</h3>
    <ActivityChoices inputRef={focus.ref} question={question.question} legendHidden
      options={question.options.map(option=>({id:option.id,letter:option.id,text:option.text}))}
      value={typeof value==='string'?value:undefined} onChange={next=>onAnswer(question.id,next as ReviewMCQ['answer'])}
      locked={reveal} correct={reveal?question.answer:undefined}/>
    {canCheck&&<div className="ge-activity-actions"><ActivityStatus answered={value===undefined?0:1} checked={reveal}/>
      <button type="button" className={`ge-button ${reveal?'ge-button-quiet':'ge-button-primary'}`}
        disabled={!reveal&&value===undefined} onClick={reveal?()=>{focus.request();onReset();}:onCheck}>
        {reveal?<RotateCcw size={14} aria-hidden="true"/>:<CheckCircle2 size={15} aria-hidden="true"/>}
        {reveal?'Làm lại câu này':'Kiểm tra câu này'}
      </button>
    </div>}
    {reveal&&<ActivityFeedback outcome={correct?'correct':'incorrect'}
      title={value===undefined?'Bạn chưa chọn đáp án.':correct?'Chính xác.':'Chưa chính xác.'}
      answer={`Đáp án: ${question.answer}.`} explanation={question.explanation}>
      <QuestionSources ids={question.sourceIds} sources={sources}/>
    </ActivityFeedback>}
  </article>;
}

export function CaseStudyCard({question,index,answers,reveal,canCheck,sources,onAnswer,onCheck,onReset}:Props&{question:CaseStudy}) {
  const answered=question.statements.filter(s=>typeof answers[caseAnswerKey(question.id,s.id)]==='boolean').length;
  const rightCount=question.statements.filter(s=>answers[caseAnswerKey(question.id,s.id)]===s.answer).length;
  const focus=useActivityResetFocus(reveal),scrollHint=useId();
  return <article id={`question-${question.id}`} aria-labelledby={`title-${question.id}`} className="ge-question-card ge-case-card ge-practice-review">
    <div className="ge-question-meta"><span>DỮ KIỆN {index+1}</span><span>{question.statements.length} ý đúng – sai</span></div>
    <h3 id={`title-${question.id}`} tabIndex={-1}>{question.title}</h3>
    <div className="ge-case-passage"><div className="ge-case-passage-label"><FileText size={15} aria-hidden="true"/>Đọc dữ kiện trước khi trả lời</div>
      <p>{question.passage}</p>{question.simulated&&<span className="ge-simulated-data">Dữ liệu giả định phục vụ luyện tập</span>}
      {question.table&&<><p id={scrollHint} className="ge-activity-table-hint">Nếu bảng rộng, cuộn ngang để đọc đủ các cột.</p>
        <div className="ge-table-scroll ge-activity-table-scroll" role="region" aria-label={`Bảng dữ kiện: ${question.title}`} aria-describedby={scrollHint} tabIndex={0}>
          <table><caption>{question.table.unit?`Đơn vị: ${question.table.unit}`:'Bảng dữ kiện'}</caption>
            <thead><tr>{question.table.columns.map((column,i)=><th scope="col" key={i}>{column}</th>)}</tr></thead>
            <tbody>{question.table.rows.map((row,i)=><tr key={i}>{row.map((cell,col)=>col===0
              ?<th scope="row" key={col}>{typeof cell==='number'?cell.toLocaleString('vi-VN'):cell}</th>
              :<td key={col}>{typeof cell==='number'?cell.toLocaleString('vi-VN'):cell}</td>)}</tr>)}</tbody>
          </table>
        </div></>}
      <QuestionSources ids={question.sourceIds} sources={sources}/>
    </div>
    <fieldset ref={focus.ref} disabled={reveal} className="ge-true-false-statements">
      <legend className="sr-only">Đánh giá các nhận định của {question.title}</legend>
      {question.statements.map(statement=>{
        const key=caseAnswerKey(question.id,statement.id),value=answers[key],right=value===statement.answer;
        return <fieldset key={statement.id} aria-labelledby={`statement-${key}`} className={`ge-tf-statement ${reveal?right?'ge-tf-correct':'ge-tf-wrong':''}`}>
          <p id={`statement-${key}`}><strong>{statement.id.toUpperCase()}.</strong> {statement.text}</p>
          <div className="ge-tf-options">{[true,false].map(answer=><label key={String(answer)} className={`ge-tf-option ${value===answer?'ge-tf-selected':''} ${reveal&&statement.answer===answer?'ge-tf-answer':''}`}>
            <input type="radio" className="sr-only" name={`answer-${key}`} value={String(answer)} checked={value===answer} onChange={()=>onAnswer(key,answer)}/>
            <span>{answer?'Đúng':'Sai'}</span>{value===answer&&<Check size={14} aria-hidden="true"/>}
          </label>)}</div>
          {reveal&&<div className="ge-tf-explanation ge-content-switch"><strong>{typeof value!=='boolean'?'Chưa trả lời.':right?'Bạn trả lời đúng.':'Bạn trả lời chưa đúng.'} Kết luận: {statement.answer?'Đúng':'Sai'}.</strong><p>{statement.explanation}</p></div>}
        </fieldset>;
      })}
    </fieldset>
    {canCheck&&<div className="ge-activity-actions"><ActivityStatus answered={answered} total={question.statements.length} checked={reveal}/>
      <button type="button" className={`ge-button ${reveal?'ge-button-quiet':'ge-button-primary'}`}
        disabled={!reveal&&answered!==question.statements.length} onClick={reveal?()=>{focus.request();onReset();}:onCheck}>
        {reveal?<RotateCcw size={14} aria-hidden="true"/>:<CheckCircle2 size={15} aria-hidden="true"/>}
        {reveal?'Làm lại cụm dữ kiện':`Kiểm tra ${question.statements.length} ý`}
      </button>
    </div>}
    {reveal&&<ActivityFeedback outcome={rightCount===question.statements.length?'correct':'incorrect'}
      title={`Đúng ${rightCount}/${question.statements.length} ý${answered<question.statements.length?` · ${question.statements.length-answered} ý chưa trả lời`:''}.`}
      answer="Đối chiếu kết luận và lời giải dưới từng nhận định."/>}
  </article>;
}
