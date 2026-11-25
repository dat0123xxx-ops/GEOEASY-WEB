import React,{useState} from 'react';
import {routeFacts,formatTerrainNumber as fmt,type TerrainRoute} from './terrainGeometry';

export function TerrainInvestigation({routes}:{routes:TerrainRoute[]}){
 const [goal,setGoal]=useState('distance'),[choice,setChoice]=useState(''),[first,setFirst]=useState(''),[second,setSecond]=useState('');
 const [reason,setReason]=useState(''),[counter,setCounter]=useState(''),[missing,setMissing]=useState(''),[show,setShow]=useState(false);
 const facts=routeFacts(routes),valid=['distance','grade'].includes(goal)&&routes.some(r=>r.id===choice)&&facts.some(f=>f.id===first)&&facts.some(f=>f.id===second)&&first!==second&&[reason,counter,missing].every(s=>s.trim());
 const edit=(set:(value:string)=>void,value:string)=>{set(value);setShow(false);};
 return <section className="ge-terrain-card ge-terrain-investigation" aria-labelledby="terrain-argument-heading">
  <span className="ge-eyebrow">LỰA CHỌN CÓ BẰNG CHỨNG</span><h2 id="terrain-argument-heading">Một tuyến ngắn hơn đã đủ để chọn?</h2>
  <p>Hai tuyến có cùng điểm đầu và cuối. Chọn mục tiêu, viện dẫn hai dữ kiện khác nhau, rồi cân nhắc ý kiến của người chọn tuyến còn lại.</p>
  <label htmlFor="terrain-goal">1. Em ưu tiên điều gì?</label><select id="terrain-goal" value={goal} onChange={e=>edit(setGoal,e.target.value)}><option value="distance">Cự li ngang ngắn nhất</option><option value="grade">Dốc lớn nhất nhỏ hơn</option></select>
  <label htmlFor="terrain-choice">Em chọn tuyến nào theo mục tiêu đó?</label><select id="terrain-choice" value={choice} onChange={e=>edit(setChoice,e.target.value)}><option value="">Chọn một tuyến</option>{routes.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}</select>
  {([['terrain-evidence-1','2. Dữ kiện thứ nhất',first,setFirst],['terrain-evidence-2','Dữ kiện thứ hai',second,setSecond]] as const).map(([id,label,value,set])=><React.Fragment key={id}><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={e=>edit(set,e.target.value)}><option value="">Chọn số liệu từ bảng</option>{facts.map(f=><option key={f.id} value={f.id}>{f.label}</option>)}</select></React.Fragment>)}
  {first&&second&&first===second&&<p role="status">Hai bằng chứng đang là cùng một dữ kiện. Em hãy chọn thêm dữ kiện khác.</p>}
  <label htmlFor="terrain-reason">3. Hai dữ kiện giúp giải thích lựa chọn theo mục tiêu ra sao?</label><textarea id="terrain-reason" value={reason} onChange={e=>edit(setReason,e.target.value)} maxLength={2000} rows={3}/>
  <label htmlFor="terrain-counter">Người chọn tuyến còn lại có thể lập luận gì? Em phản hồi hoặc sửa lựa chọn thế nào?</label><textarea id="terrain-counter" value={counter} onChange={e=>edit(setCounter,e.target.value)} maxLength={2000} rows={3}/>
  <label htmlFor="terrain-missing">Cần biết thêm gì trước khi áp dụng ngoài thực tế?</label><textarea id="terrain-missing" value={missing} onChange={e=>edit(setMissing,e.target.value)} maxLength={2000} rows={2}/>
  <button type="button" className="ge-button ge-button-primary" disabled={!valid} onClick={()=>setShow(true)}>Đối chiếu lập luận</button>
  {show&&<div className="ge-terrain-reflection" role="status"><h3>Em tự kiểm cách lập luận</h3>
   <p><strong>Mục tiêu đang xét:</strong> {goal==='distance'?'cự li ngang ngắn nhất':'dốc lớn nhất nhỏ hơn'}. Em chọn {routes.find(r=>r.id===choice)?.label.toLowerCase()}.</p>
   <ul><li>Kết luận có theo đúng tiêu chí và mẫu địa hình đang xem?</li><li>Hai dữ kiện có liên quan và giúp so sánh cả hai tuyến?</li><li>Em đã giải thích đánh đổi với lựa chọn còn lại, hoặc nêu điều kiện khiến mình đổi ý?</li><li>Em có chỉ ra dữ kiện còn thiếu và giới hạn của mẫu giả định?</li></ul>
   <p>Cự li ngang hai tuyến là {routes.map(r=>`${fmt(r.horizontalLength)} m`).join(' và ')}; dốc lớn nhất là {routes.map(r=>`${fmt(r.maxGrade)}%`).join(' và ')}. Nếu hai giá trị bằng nhau thì tiêu chí đó chưa phân biệt được lựa chọn. Một tiêu chí chưa đủ kết luận tuyến phù hợp nhất trong mọi tình huống.</p>
   <p>Chưa có dữ liệu mặt đường, địa chất, thời tiết, sức khỏe hoặc phương tiện. Mô hình không xác định an toàn hay thời gian đi thực tế. Đây là rubric tự đối chiếu, không tự chấm câu trả lời mở.</p>
  </div>}
  <p className="ge-terrain-note">Ghi chép chỉ giữ trong lượt mở trang. Đổi mẫu hoặc điểm A–B sẽ bắt đầu lượt mới; đổi góc nhìn và phóng đại 3D giữ nguyên dữ kiện. Sao chép phần cần giữ trước khi rời trang.</p>
 </section>;
}
