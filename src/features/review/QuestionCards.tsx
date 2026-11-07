import React from 'react';
import { Check, CheckCircle2, ExternalLink, FileText, RotateCcw, X } from 'lucide-react';
import { CaseStudy, LearningSource, ReviewAttempt, ReviewMCQ } from '../../types/learning';
import { caseAnswerKey } from '../../utils/review';

export function QuestionSources({ids,sources}:{ids:string[];sources:LearningSource[]}) {
  const refs=sources.filter(source=>ids.includes(source.id));
  return refs.length?<details className="ge-question-sources"><summary>Nguồn đối chiếu ({refs.length})</summary><ul>{refs.map(source=><li key={source.id}>{source.url?<a href={source.url} target="_blank" rel="noreferrer">{source.publisher}: {source.title}<ExternalLink size={11}/></a>:<span>{source.publisher}: {source.title}</span>}</li>)}</ul></details>:null;
}
interface Props {index:number;answers:ReviewAttempt['answers'];reveal:boolean;canCheck:boolean;sources:LearningSource[];onAnswer:(key:string,value:ReviewAttempt['answers'][string])=>void;onCheck:()=>void;onReset:()=>void;}
export function MCQCard({question,index,answers,reveal,canCheck,sources,onAnswer,onCheck,onReset}:Props&{question:ReviewMCQ}) {
  const value=answers[question.id],correct=value===question.answer;
  return <article id={`question-${question.id}`} aria-labelledby={`title-${question.id}`} className={`ge-question-card ${reveal?correct?'ge-question-correct':'ge-question-incorrect':''}`}>
    <div className="ge-question-meta"><span>CÂU {index+1}</span><span>Chọn 1 trong 4 đáp án</span></div><h3 id={`title-${question.id}`}>{question.question}</h3>
    <fieldset disabled={reveal} aria-labelledby={`title-${question.id}`} className="ge-answer-options">{question.options.map(option=>{
      const active=value===option.id,right=reveal&&option.id===question.answer,wrong=reveal&&active&&!right;
      return <label key={option.id} className={`ge-answer-option ${active?'ge-answer-selected':''} ${right?'ge-answer-correct':''} ${wrong?'ge-answer-wrong':''}`}><input className="sr-only" type="radio" name={`answer-${question.id}`} value={option.id} checked={active} onChange={()=>onAnswer(question.id,option.id)}/><span className="ge-answer-letter">{option.id}</span><span className="ge-answer-text">{option.text}</span>{right?<CheckCircle2 size={18} aria-label="Đáp án đúng"/>:wrong?<X size={18} aria-label="Bạn chọn chưa đúng"/>:active?<Check size={18} aria-hidden="true"/>:null}</label>;
    })}</fieldset>
    {reveal&&<div className="ge-answer-explanation ge-content-switch" role="status"><strong>{value===undefined?'Bạn chưa chọn đáp án.':correct?'Chính xác.':'Chưa chính xác.'} Đáp án: {question.answer}.</strong><p>{question.explanation}</p><QuestionSources ids={question.sourceIds} sources={sources}/></div>}
    {canCheck&&<div className="ge-question-actions">{reveal?<button type="button" className="ge-button ge-button-quiet" onClick={onReset}><RotateCcw size={14}/>Làm lại câu này</button>:<button type="button" className="ge-button ge-button-primary" disabled={value===undefined} onClick={onCheck}><CheckCircle2 size={15}/>Kiểm tra câu này</button>}</div>}
  </article>;
}
export function CaseStudyCard({question,index,answers,reveal,canCheck,sources,onAnswer,onCheck,onReset}:Props&{question:CaseStudy}) {
  const answered=question.statements.filter(s=>typeof answers[caseAnswerKey(question.id,s.id)]==='boolean').length;
  return <article id={`question-${question.id}`} aria-labelledby={`title-${question.id}`} className="ge-question-card ge-case-card">
    <div className="ge-question-meta"><span>DỮ KIỆN {index+1}</span><span>4 ý đúng – sai</span></div><h3 id={`title-${question.id}`}>{question.title}</h3>
    <div className="ge-case-passage"><div className="ge-case-passage-label"><FileText size={15}/>Đọc dữ kiện trước khi trả lời</div><p>{question.passage}</p>{question.simulated&&<span className="ge-simulated-data">Dữ liệu giả định phục vụ luyện tập</span>}
      {question.table&&<div className="ge-table-scroll"><table><caption>{question.table.unit?`Đơn vị: ${question.table.unit}`:'Bảng dữ kiện'}</caption><thead><tr>{question.table.columns.map((column,i)=><th scope="col" key={i}>{column}</th>)}</tr></thead><tbody>{question.table.rows.map((row,i)=><tr key={i}>{row.map((cell,col)=>col===0?<th scope="row" key={col}>{typeof cell==='number'?cell.toLocaleString('vi-VN'):cell}</th>:<td key={col}>{typeof cell==='number'?cell.toLocaleString('vi-VN'):cell}</td>)}</tr>)}</tbody></table></div>}
      <QuestionSources ids={question.sourceIds} sources={sources}/>
    </div>
    <div className="ge-true-false-statements">{question.statements.map(statement=>{
      const key=caseAnswerKey(question.id,statement.id),value=answers[key],right=value===statement.answer;
      return <fieldset key={statement.id} disabled={reveal} aria-labelledby={`statement-${key}`} className={`ge-tf-statement ${reveal?right?'ge-tf-correct':'ge-tf-wrong':''}`}><p id={`statement-${key}`}><strong>{statement.id.toUpperCase()}.</strong> {statement.text}</p><div className="ge-tf-options">{[true,false].map(answer=><label key={String(answer)} className={`ge-tf-option ${value===answer?'ge-tf-selected':''} ${reveal&&statement.answer===answer?'ge-tf-answer':''}`}><input type="radio" className="sr-only" name={`answer-${key}`} value={String(answer)} checked={value===answer} onChange={()=>onAnswer(key,answer)}/><span>{answer?'Đúng':'Sai'}</span>{value===answer&&<Check size={13} aria-hidden="true"/>}</label>)}</div>{reveal&&<div className="ge-tf-explanation ge-content-switch"><strong>{typeof value!=='boolean'?'Chưa trả lời.':right?'Bạn trả lời đúng.':'Bạn trả lời chưa đúng.'} Kết luận: {statement.answer?'Đúng':'Sai'}.</strong><p>{statement.explanation}</p></div>}</fieldset>;
    })}</div>
    {canCheck&&<div className="ge-question-actions">{reveal?<button type="button" className="ge-button ge-button-quiet" onClick={onReset}><RotateCcw size={14}/>Làm lại cụm dữ kiện</button>:<><button type="button" className="ge-button ge-button-primary" disabled={answered!==question.statements.length} onClick={onCheck}><CheckCircle2 size={15}/>Kiểm tra 4 ý</button><span>{answered}/{question.statements.length} ý đã chọn</span></>}</div>}
  </article>;
}
