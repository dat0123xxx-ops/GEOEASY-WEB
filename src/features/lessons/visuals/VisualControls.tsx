import React,{useId,useState} from 'react';
import {CheckCircle2,RotateCcw} from 'lucide-react';
import {formatNumber} from '../../../utils/visualLearning';

export function RangeControl({label,value,min,max,step=1,unit,onChange,disabled=false}:{label:string;value:number;min:number;max:number;step?:number;unit?:string;onChange:(value:number)=>void;disabled?:boolean}){
  const id=useId();return <div className="ge-visual-range"><label htmlFor={id}>{label}<output>{formatNumber(value)}{unit?` ${unit}`:''}</output></label><input id={id} type="range" min={min} max={max} step={step} value={value} disabled={disabled} aria-valuetext={`${formatNumber(value)}${unit?` ${unit}`:''}`} onChange={event=>onChange(Number(event.target.value))}/></div>;
}
export function MathCheck({question,expected,unit,explanation}:{question:string;expected:number;unit:string;explanation:string}){
  const id=useId(),[value,setValue]=useState(''),[feedback,setFeedback]=useState<'correct'|'incorrect'|'invalid'|null>(null);
  return <form className="ge-visual-check" onSubmit={event=>{event.preventDefault();const parsed=Number(value.trim().replace('−','-').replace(',','.'));setFeedback(!value.trim()||!Number.isFinite(parsed)?'invalid':Math.abs(parsed-expected)<0.01?'correct':'incorrect');}}>
    <label htmlFor={id}><span className="ge-visual-kicker">EM THỬ TÍNH</span><strong>{question}</strong></label>
    <div className="ge-visual-check-row"><div><input id={id} type="text" inputMode="decimal" autoComplete="off" value={value} aria-describedby={`${id}-unit`} onChange={event=>{setValue(event.target.value);setFeedback(null);}} placeholder="Nhập kết quả"/><span id={`${id}-unit`}>{unit}</span></div><button type="submit" className="ge-button ge-button-primary" disabled={!value.trim()}><CheckCircle2 size={15}/>Kiểm tra</button>{feedback&&<button type="button" className="ge-button ge-button-quiet" onClick={()=>{setValue('');setFeedback(null);}}><RotateCcw size={14}/>Thử lại</button>}</div>
    {feedback&&<div className={`ge-visual-feedback ${feedback==='correct'?'is-correct':''}`} role="status"><strong>{feedback==='invalid'?'Nhập một số hợp lệ.':feedback==='correct'?'Đúng rồi!':`Chưa khớp. Kết quả là ${formatNumber(expected,2)} ${unit}.`}</strong>{feedback!=='invalid'&&<p>{explanation}</p>}</div>}
  </form>;
}
export function VisualMetrics({items}:{items:{label:string;value:string}[]}){return <dl className="ge-visual-metrics">{items.map(item=><div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>;}
