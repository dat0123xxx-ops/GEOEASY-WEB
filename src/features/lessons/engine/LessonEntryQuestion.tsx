import React,{useId,useState} from 'react';
import {LockKeyhole} from 'lucide-react';
import type {InquiryQuestion} from '../../../types/learning';
import {ActivityChoices,ActivityFeedback} from '../../../components/learning/ActivityUI';

export function LessonEntryQuestion({question,unlocked,onCorrect}:{question:InquiryQuestion;unlocked:boolean;onCorrect:(answer:string)=>void}){
  const [selected,setSelected]=useState<string>();
  const [wrong,setWrong]=useState(false);
  const [attempts,setAttempts]=useState(0),[hintOpen,setHintOpen]=useState(false);
  const hintId=useId();
  return <div className="ge-lesson-entry-question">
    <p className="ge-lesson-entry-label"><LockKeyhole size={18} aria-hidden="true"/>Khởi động từng bước</p>
    <p>Em chưa cần biết trước bài này. Đọc tình huống rồi chọn một trong hai ý. Câu khởi động không tính điểm; trả lời đúng để mở phần học.</p>
    {question.preparation&&<div className="ge-lesson-entry-preparation"><p className="ge-lesson-entry-label">Cùng hình dung</p><p>{question.preparation}</p></div>}
    <ActivityChoices question={question.prompt} options={question.options} value={unlocked?question.answer:selected}
      locked={unlocked} correct={unlocked?question.answer:undefined} incorrect={wrong&&!unlocked} onChange={answer=>{setSelected(answer);setWrong(false);}}/>
    {!unlocked&&<div className="ge-lesson-entry-actions"><button type="button" className="ge-button ge-button-primary" disabled={!selected} onClick={()=>{
      if(selected===question.answer){setWrong(false);onCorrect(selected);}else{setWrong(true);setHintOpen(true);setAttempts(n=>Math.min(n+1,2));}
    }}>Kiểm tra và mở nội dung</button>
      {question.hint&&<button type="button" className="ge-button ge-button-quiet" aria-expanded={hintOpen} aria-controls={hintId} onClick={()=>setHintOpen(v=>!v)}>{hintOpen?'Ẩn gợi ý':'Em cần gợi ý'}</button>}
    </div>}
    {!unlocked&&question.hint&&<div id={hintId} hidden={!hintOpen} className="ge-lesson-entry-help"><p className="ge-lesson-entry-label">Gợi ý từng bước</p><p>{question.hint}</p></div>}
    {wrong&&<ActivityFeedback outcome="incorrect" title="Chưa phù hợp. Em đọc gợi ý và đối chiếu lại dữ kiện nhé."/>}
    {!unlocked&&attempts>=2&&<div className="ge-lesson-entry-help" role="status"><p className="ge-lesson-entry-label">Mình cùng tìm ý phù hợp</p><p>{question.explanation}</p><p>Tìm lựa chọn nói: <strong>{question.options.find(option=>option.id===question.answer)?.text}</strong></p><p>Em tự chọn lại ý này rồi bấm “Kiểm tra và mở nội dung”.</p></div>}
    {unlocked&&<ActivityFeedback outcome="correct" title="Đã mở phần này" explanation={question.explanation}/>}
  </div>;
}
