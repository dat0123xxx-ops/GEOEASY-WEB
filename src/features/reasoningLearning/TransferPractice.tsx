import React,{useEffect,useRef,useState} from 'react';
import {ReasoningResponse,type ReasoningDraft} from './ReasoningResponse';
import {TRANSFER_PAIRS,transferFacts,transferPairForLesson,type TransferPair,type TransferSheet} from './transferData';

function SheetTable({sheet}:{sheet:TransferSheet}){
 return <div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label={`Dữ kiện ${sheet.title}`}><table>
  <caption>{sheet.title} · GEOEASY tự đặt dữ kiện; không phải số liệu thực địa</caption>
  <thead><tr><th scope="col">Chỉ tiêu</th><th scope="col">Đơn vị</th><th scope="col">Mốc 1</th><th scope="col">Mốc 2</th></tr></thead>
  <tbody>{sheet.metrics.map(m=><tr key={m.label}><th scope="row">{m.label}</th><td>{m.unit}</td><td>{m.start.toLocaleString('vi-VN')}</td><td>{m.end.toLocaleString('vi-VN')}</td></tr>)}</tbody>
 </table></div>;
}
function DraftReview({sheet,draft}:{sheet:TransferSheet;draft:Readonly<ReasoningDraft>}){
 const facts=transferFacts(sheet);
 return <section className="ge-source-card" aria-label={`Bài làm ${sheet.title}`}>
  <h3>{sheet.title}</h3><p>{sheet.context}</p><p><strong>Nhận định cần kiểm:</strong> {sheet.claim}</p><SheetTable sheet={sheet}/>
  <dl className="ge-transfer-draft"><dt>Kết luận đã chốt</dt><dd>{draft.conclusion}</dd><dt>Hai bằng chứng đã chọn</dt><dd>{[draft.first,draft.second].map(id=>facts.find(f=>f.id===id)?.label).join('; ')}</dd><dt>Giải thích và phản biện</dt><dd>{draft.reason}</dd><dt>Dữ kiện còn thiếu</dt><dd>{draft.missing}</dd></dl>
  <details><summary>Hướng đối chiếu phiếu này</summary><p>{sheet.feedback}</p><p>{sheet.missing}</p></details>
 </section>;
}
function TransferPairPractice({pair}:{pair:TransferPair}){
 const [before,setBefore]=useState<Readonly<ReasoningDraft>|null>(null),[after,setAfter]=useState<Readonly<ReasoningDraft>|null>(null);
 const [assistance,setAssistance]=useState({before:'unknown',after:'unknown'}),[teacher,setTeacher]=useState(''),[revision,setRevision]=useState(''),[reset,setReset]=useState(false),[attempt,setAttempt]=useState(0);
 const heading=useRef<HTMLHeadingElement>(null),stage=after?'review':before?'after':'before',sheet=pair.sheets[before?1:0];
 useEffect(()=>{heading.current?.focus();},[stage,attempt]);
 return <section className="ge-terrain-card" aria-labelledby="transfer-stage-heading">
  <p className="ge-eyebrow">HAI LƯỢT TỰ LÀM · {stage==='before'?'01 / 03':stage==='after'?'02 / 03':'03 / 03'}</p>
  <h2 id="transfer-stage-heading" tabIndex={-1} ref={heading}>{stage==='review'?'Đối chiếu hai bài làm':sheet.title}</h2>
  <p role="status">{stage==='before'?'Tự làm phiếu trước, chưa mở lời giải.':stage==='after'?'Phiếu trước đã chốt. Tự làm ở bối cảnh mới; hướng đối chiếu chỉ mở sau khi chốt cả hai phiếu.':'Đã chốt hai phiếu. Có thể đọc lại bài làm, mở hướng đối chiếu và ghi nhận xét.'}</p>
  {stage!=='review'?<>
   <p>{sheet.context}</p><SheetTable sheet={sheet}/><p><strong>Nhận định cần kiểm:</strong> {sheet.claim}</p>
   <p>Em đồng ý đến đâu? Dẫn hai dữ kiện, thực hiện phép tính nếu cần, nêu giới hạn và một thông tin có thể khiến em sửa kết luận.</p>
   <ReasoningResponse key={`${sheet.id}:${attempt}`} id="transfer" facts={transferFacts(sheet)} submitLabel={before?'Chốt phiếu sau':'Chốt phiếu trước'} onSubmit={before?setAfter:setBefore}/>
  </>:<>
   <div className="ge-source-cards">{pair.sheets.map((s,i)=><DraftReview key={s.id} sheet={s} draft={i?after!:before!}/>)}</div>
   <h3>Phiếu nhận xét cùng giáo viên</h3><p>Hai đề có cùng số chỉ tiêu, số bước xử lí và yêu cầu giải thích; giáo viên cần kiểm độ khó phù hợp lớp. Cặp đề chưa được chuẩn hoá để đo mức tiến bộ.</p>
   <ul className="ge-transfer-rubric"><li>Kết luận có đúng phạm vi và điều kiện?</li><li>Hai bằng chứng có liên quan, đúng đơn vị và mốc?</li><li>Giải thích có nối dữ kiện với kết luận, chỉ rõ điều chưa biết?</li><li>Có xét bằng chứng trái chiều và nêu khi nào cần sửa kết luận?</li></ul>
   {(['before','after'] as const).map(phase=><React.Fragment key={phase}><label htmlFor={`transfer-help-${phase}`}>Mức hỗ trợ đã quan sát · phiếu {phase==='before'?'trước':'sau'}</label><select id={`transfer-help-${phase}`} value={assistance[phase]} onChange={e=>setAssistance(a=>({...a,[phase]:e.target.value}))}><option value="unknown">Chưa ghi nhận</option><option value="none">Quan sát học sinh tự làm</option><option value="hint">Có gợi ý</option><option value="example">Có xem ví dụ/lời giải</option></select></React.Fragment>)}
   <label htmlFor="transfer-teacher">Nhận xét của giáo viên: điểm có bằng chứng, điểm cần kiểm thêm</label><textarea id="transfer-teacher" rows={3} maxLength={3000} value={teacher} onChange={e=>setTeacher(e.target.value)}/>
   <label htmlFor="transfer-revision">Sau đối chiếu, em giữ hoặc sửa kết luận nào, vì sao?</label><textarea id="transfer-revision" rows={3} maxLength={3000} value={revision} onChange={e=>setRevision(e.target.value)}/>
   <p className="ge-terrain-note">Mức hỗ trợ cần người quan sát ghi, không suy từ việc đã bấm chốt phiếu. Không có điểm tự động hoặc kết luận về năng lực dài hạn. Sao chép bài làm và nhận xét trước khi đổi bộ đề hoặc rời trang.</p>
  </>}
  <p className="ge-terrain-note">Nguồn nguyên lí: <a target="_blank" rel="noreferrer" href={pair.source.url}>{pair.source.title}</a>. Nguồn không cung cấp hoặc xác nhận các con số giả định của hai phiếu.</p>
  <div className="ge-terrain-actions">{reset?<><p role="status">Làm lại sẽ xoá hai bài làm và nhận xét của lượt này.</p><button type="button" className="ge-button ge-button-primary" onClick={()=>{setBefore(null);setAfter(null);setTeacher('');setRevision('');setAssistance({before:'unknown',after:'unknown'});setAttempt(n=>n+1);setReset(false);}}>Xác nhận làm lại hai phiếu</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>{setReset(false);heading.current?.focus();}}>Giữ lượt đang làm</button></>:<button type="button" className="ge-button ge-button-quiet" onClick={()=>setReset(true)}>Làm lại hai phiếu</button>}</div>
 </section>;
}
export function TransferPractice({lessonId}:{lessonId:string}){
 const [pairId,setPairId]=useState(()=>transferPairForLesson(lessonId).id),pair=TRANSFER_PAIRS.find(p=>p.id===pairId)!;
 return <>
  <section className="ge-terrain-card" aria-labelledby="transfer-heading"><h2 id="transfer-heading">Tự làm ở bối cảnh mới</h2><p>Chốt lần lượt phiếu trước và phiếu sau, rồi cùng giáo viên đối chiếu. Dữ kiện thuộc hai tình huống khác nhau; không so hai nơi như một chuỗi thời gian.</p><label htmlFor="transfer-pair">Bộ phiếu theo nội dung bài</label><select id="transfer-pair" value={pairId} onChange={e=>{if(TRANSFER_PAIRS.some(p=>p.id===e.target.value))setPairId(e.target.value);}}>{TRANSFER_PAIRS.map(p=><option key={p.id} value={p.id}>{p.label}</option>)}</select><p className="ge-terrain-note">Đổi bộ phiếu bắt đầu lượt mới và xoá bài làm/nhận xét đang mở. Toàn bộ dữ kiện ở đây do GEOEASY tự đặt để luyện lập luận, không phải báo cáo thực tế. Nội dung còn chờ giáo viên duyệt.</p></section>
  <TransferPairPractice key={pair.id} pair={pair}/>
 </>;
}
