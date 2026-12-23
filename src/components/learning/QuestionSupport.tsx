import {useEffect,useId,useState,type ReactNode} from 'react';
import type {QuestionFeedback} from '../../types/learning';
import {ActivityFeedback} from './ActivityUI';
import {getLessonById} from '../../utils/curriculum';

export const DEFAULT_QUESTION_HINT='Em xác định điều câu hỏi yêu cầu, đối chiếu từng lựa chọn với kiến thức đã học rồi thử lại.';

/** Help is local to a practice question. Exam answers are revealed only by submission. */
export function useQuestionSupport(checked:boolean,correct:boolean,practice=true){
  const [solutionOpen,setSolutionOpen]=useState(false),[hintOpen,setHintOpen]=useState(false);
  const hintId=useId();
  useEffect(()=>{if(!checked){setSolutionOpen(false);setHintOpen(false);}},[checked]);
  return {showSolution:checked&&(!practice||correct||solutionOpen),hintOpen,hintId,
    toggleHint:()=>setHintOpen(open=>!open),toggleSolution:()=>setSolutionOpen(open=>!open)};
}

export function QuestionHint({id,open,hint}:{id:string;open:boolean;hint?:string}){
  return <p id={id} hidden={!open} className="ge-lesson-entry-help">{open&&<><strong>Gợi ý:</strong> {hint||DEFAULT_QUESTION_HINT}</>}</p>;
}

export function QuestionLessonLinks({lessonIds,sectionIds}:{lessonIds:string[];sectionIds?:string[]}){
  const lessons=lessonIds.map(getLessonById).filter(lesson=>!!lesson);
  return lessons.length?<p className="ge-lesson-practice-source">Ôn lại kiến thức: {lessons.map((lesson,i)=>{
    const target=sectionIds?.find(id=>id.startsWith(lesson.id+'-'));
    return <span key={lesson.id}>{i>0?' · ':''}<a href={`/lop/${lesson.grade}/${lesson.id}${target?`#section-${target}`:''}`}>{lesson.title}</a></span>;
  })}</p>:null;
}

export function ChoiceQuestionFeedback({checked,correct,showSolution,selected,answer,explanation,feedback,hint,onSolution,allowSolutionToggle=true,children}:{
  checked:boolean;correct:boolean;showSolution:boolean;selected?:string|boolean;answer:string;explanation:string;
  feedback?:QuestionFeedback;hint?:string;onSolution:()=>void;allowSolutionToggle?:boolean;children?:ReactNode;
}){
  if(!checked)return null;
  const selectedReason=typeof selected==='string'?feedback?.optionExplanations[selected as keyof QuestionFeedback['optionExplanations']]:undefined;
  return <ActivityFeedback outcome={correct?'correct':'incorrect'} title={selected===undefined?'Em chưa trả lời câu này.':correct?'Chính xác!':'Chưa chính xác. Em hãy xem lại và thử tiếp.'}
    answer={showSolution?answer:undefined} explanation={showSolution?explanation:undefined}>
    {!showSolution&&<><p>{selectedReason||'Lựa chọn này chưa phù hợp với kiến thức hoặc dữ kiện của câu hỏi.'}</p>
      <p><strong>Gợi ý:</strong> {feedback?.hint||hint||DEFAULT_QUESTION_HINT}</p></>}
    {!correct&&allowSolutionToggle&&<button type="button" className="ge-button ge-button-quiet" aria-expanded={showSolution} onClick={onSolution}>{showSolution?'Ẩn lời giải':'Xem lời giải'}</button>}
    {showSolution&&feedback&&<details className="ge-question-sources"><summary>Đối chiếu từng lựa chọn</summary><ul>{Object.entries(feedback.optionExplanations).map(([id,text])=><li key={id}><strong>{id}.</strong> {text}</li>)}</ul></details>}
    {children}
  </ActivityFeedback>;
}
