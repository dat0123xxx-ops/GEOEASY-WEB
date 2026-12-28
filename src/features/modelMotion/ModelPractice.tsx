import React,{useState} from 'react';

interface Question {
  prompt:string; choices:readonly string[]; answer:number; hint:string; why:string;
}
export function ModelPractice({questions}:{questions:readonly Question[]}){
  const [index,setIndex]=useState(0),[answer,setAnswer]=useState<number|null>(null);
  const item=questions[index],correct=answer===item.answer;
  return <section className="wc-quiz" aria-labelledby="wc-quiz-title">
    <div className="wc-section-title"><h2 id="wc-quiz-title">Tự kiểm tra</h2><span>Câu {index+1} / {questions.length}</span></div>
    <h3>{item.prompt}</h3>
    <div className="wc-answers" role="group" aria-label="Chọn một đáp án">
      {item.choices.map((choice,i)=><button type="button" key={choice} aria-pressed={answer===i}
        className={answer===i?(correct?'is-correct':'is-retry'):''} onClick={()=>setAnswer(i)}>
        <b>{'ABCD'[i]}</b>{choice}
      </button>)}
    </div>
    {answer!==null&&<p role="status" className={correct?'is-correct':'is-retry'}>
      <strong>{correct?'Chính xác! ':'Thử lại nhé. '}</strong>{correct?item.why:item.hint}
    </p>}
    {correct&&<button type="button" className="ge-button ge-button-primary" onClick={()=>{setIndex((index+1)%questions.length);setAnswer(null);}}>
      {index===questions.length-1?'Luyện lại':'Câu tiếp theo'}
    </button>}
  </section>;
}
