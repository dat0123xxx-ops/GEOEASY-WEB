import React,{useEffect,useState} from 'react';
export interface EvidenceFact {id:string;label:string;}
export interface ReasoningDraft {first:string;second:string;conclusion:string;reason:string;missing:string;}
export function ReasoningResponse({id,facts,ready=true,revision='',children,submitLabel='Đối chiếu lập luận',onSubmit}:{id:string;facts:EvidenceFact[];ready?:boolean;revision?:string;children?:React.ReactNode;submitLabel?:string;onSubmit?:(draft:Readonly<ReasoningDraft>)=>void}){
 const [first,setFirst]=useState(''),[second,setSecond]=useState(''),[conclusion,setConclusion]=useState(''),[reason,setReason]=useState(''),[missing,setMissing]=useState(''),[show,setShow]=useState(false);
 useEffect(()=>setShow(false),[revision]);
 const valid=ready&&first!==second&&[first,second].every(key=>facts.some(f=>f.id===key))&&[conclusion,reason,missing].every(s=>s.trim());
 const edit=(set:(s:string)=>void,s:string)=>{set(s);setShow(false);};
 return <div className="ge-reasoning-response">
  <label htmlFor={`${id}-conclusion`}>Kết luận ban đầu của em trong phạm vi dữ kiện</label><textarea id={`${id}-conclusion`} rows={2} maxLength={2000} value={conclusion} onChange={e=>edit(setConclusion,e.target.value)}/>
  {([['fact-1','Bằng chứng thứ nhất',first,setFirst],['fact-2','Bằng chứng thứ hai',second,setSecond]] as const).map(([suffix,label,value,set])=><React.Fragment key={suffix}><label htmlFor={`${id}-${suffix}`}>{label}</label><select id={`${id}-${suffix}`} value={value} onChange={e=>edit(set,e.target.value)}><option value="">Chọn dữ kiện có trong bảng/thẻ</option>{facts.map(f=><option key={f.id} value={f.id}>{f.label}</option>)}</select></React.Fragment>)}
  {first&&first===second&&<p role="status">Hai bằng chứng cần là hai dữ kiện khác nhau.</p>}
  <label htmlFor={`${id}-reason`}>Giải thích bằng chứng, phản biện và điều kiện đổi kết luận</label><textarea id={`${id}-reason`} rows={3} maxLength={2000} value={reason} onChange={e=>edit(setReason,e.target.value)}/>
  <label htmlFor={`${id}-missing`}>Cần kiểm thêm dữ kiện hoặc nguồn nào?</label><textarea id={`${id}-missing`} rows={2} maxLength={2000} value={missing} onChange={e=>edit(setMissing,e.target.value)}/>
  <button type="button" className="ge-button ge-button-primary" disabled={!valid} onClick={()=>{if(!valid)return;if(onSubmit)onSubmit(Object.freeze({first,second,conclusion,reason,missing}));else setShow(true);}}>{submitLabel}</button>
  {show&&<div className="ge-terrain-reflection" role="status">{children}<p>Em đã kết nối kết luận với hai bằng chứng liên quan, kiểm đơn vị/năm/phạm vi và chỉ rõ điều chưa biết? Đây là rubric tự kiểm/giáo viên, không tự chấm nội dung câu mở hoặc gán năng lực dài hạn.</p></div>}
 </div>;
}
