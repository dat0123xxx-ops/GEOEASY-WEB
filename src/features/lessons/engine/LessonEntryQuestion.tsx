import React,{useState} from 'react';
import {LockKeyhole} from 'lucide-react';
import type {InquiryQuestion} from '../../../types/learning';
import {ActivityChoices,ActivityFeedback} from '../../../components/learning/ActivityUI';

export function LessonEntryQuestion({question,unlocked,onCorrect}:{question:InquiryQuestion;unlocked:boolean;onCorrect:(answer:string)=>void}){
  const [selected,setSelected]=useState<string>();
  const [wrong,setWrong]=useState(false);
  return <div className="ge-lesson-entry-question">
    <p className="ge-lesson-entry-label"><LockKeyhole size={18} aria-hidden="true"/>Suy nghĩ trước khi đọc</p>
    <p>Trả lời đúng câu hỏi để mở nội dung phần này. Nếu chưa đúng, đọc gợi ý và thử lại.</p>
    <ActivityChoices question={question.prompt} options={question.options} value={unlocked?question.answer:selected}
      locked={unlocked} correct={unlocked?question.answer:undefined} onChange={answer=>{setSelected(answer);setWrong(false);}}/>
    {!unlocked&&<button type="button" className="ge-button ge-button-primary" disabled={!selected} onClick={()=>{
      if(selected===question.answer){setWrong(false);onCorrect(selected);}else setWrong(true);
    }}>Kiểm tra và mở nội dung</button>}
    {wrong&&<ActivityFeedback outcome="incorrect" title="Chưa đúng. Em thử suy nghĩ lại nhé."><p>{question.hint}</p></ActivityFeedback>}
    {unlocked&&<ActivityFeedback outcome="correct" title="Đã mở phần này" explanation={question.explanation}/>}
  </div>;
}
