import React,{useId,useRef,useState} from 'react';
import {CheckCircle2,RotateCcw} from 'lucide-react';
import {formatNumber} from '../../../utils/visualLearning';
import {ActivityFeedback} from '../../../components/learning/ActivityUI';

export function RangeControl({label,value,min,max,step=1,unit,onChange,disabled=false}:{label:string;value:number;min:number;max:number;step?:number;unit?:string;onChange:(value:number)=>void;disabled?:boolean}){
  const id=useId();return <div className="ge-visual-range"><label htmlFor={id}>{label}<output>{formatNumber(value)}{unit?` ${unit}`:''}</output></label><input id={id} type="range" min={min} max={max} step={step} value={value} disabled={disabled} aria-valuetext={`${formatNumber(value)}${unit?` ${unit}`:''}`} onChange={event=>onChange(Number(event.target.value))}/></div>;
}
export function MathCheck({question,expected,unit,explanation}:{question:string;expected:number;unit:string;explanation:string}){
  const id=useId(),input=useRef<HTMLInputElement>(null),[value,setValue]=useState(''),[feedback,setFeedback]=useState<'correct'|'incorrect'|'invalid'|null>(null);
  return <form className="ge-activity-math ge-practice-question" onSubmit={event=>{event.preventDefault();const parsed=Number(value.trim().replace('−','-').replace(',','.'));setFeedback(!value.trim()||!Number.isFinite(parsed)?'invalid':Math.abs(parsed-expected)<0.01?'correct':'incorrect');}}>
    <label htmlFor={id}><span className="ge-activity-eyebrow">EM THỬ TÍNH</span>{question}</label>
    <p id={`${id}-hint`} className="ge-activity-table-hint">Nhập một số; có thể dùng dấu phẩy hoặc dấu chấm cho phần thập phân.</p>
    <div className="ge-activity-math-input"><input ref={input} id={id} type="text" inputMode="decimal" autoComplete="off" value={value}
      aria-describedby={`${id}-hint ${id}-unit`} aria-invalid={feedback==='invalid'||undefined}
      onChange={event=>{setValue(event.target.value);setFeedback(null);}} placeholder="Nhập kết quả"/><span id={`${id}-unit`}>{unit}</span></div>
    <div className="ge-activity-actions"><p className="ge-activity-status">{feedback?'Đã kiểm tra · có thể sửa số để thử tiếp':value.trim()?'Sẵn sàng kiểm tra':'Đọc đơn vị trước khi nhập'}</p>
      <div className="ge-activity-math-buttons"><button type="submit" className="ge-button ge-button-primary" disabled={!value.trim()}><CheckCircle2 size={15} aria-hidden="true"/>Kiểm tra</button>
      <button type="button" className="ge-button ge-button-quiet" disabled={!value} onClick={()=>{setValue('');setFeedback(null);input.current?.focus({preventScroll:true});}}><RotateCcw size={14} aria-hidden="true"/>Làm lại phép tính</button></div>
    </div>
    {feedback&&<ActivityFeedback outcome={feedback} title={feedback==='invalid'?'Nhập một số hợp lệ.':feedback==='correct'?'Đúng rồi!':'Chưa chính xác.'}
      answer={feedback==='invalid'?undefined:`Kết quả: ${formatNumber(expected,2)} ${unit}.`} explanation={feedback==='invalid'?undefined:explanation}/>}
  </form>;
}
export function VisualMetrics({items}:{items:{label:string;value:string}[]}){return <dl className="ge-visual-metrics">{items.map(item=><div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>;}
