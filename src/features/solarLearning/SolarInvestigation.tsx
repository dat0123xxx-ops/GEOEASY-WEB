import React,{useState} from 'react';
import {captureSolarTrial,compareSolarTrials,dayHoursLabel,type SolarConfig,type SolarTrial} from './solarGeometry';

export function SolarInvestigation({config,onApply}:{config:SolarConfig;onApply:(c:SolarConfig)=>void}){
 const [draft,setDraft]=useState(''),[prediction,setPrediction]=useState('');
 const [a,setA]=useState<SolarTrial|null>(null),[b,setB]=useState<SolarTrial|null>(null);
 const [observation,setObservation]=useState(''),[reasoning,setReasoning]=useState(''),[revision,setRevision]=useState('');
 const [showGuide,setShowGuide]=useState(false),[feedback,setFeedback]=useState('');
 const differences=a&&b?compareSolarTrials(a,b):[];
 const valid=!!a&&!!b&&!differences.length;
 const preset=(tiltDeg:number)=>onApply({orbitDeg:0,tiltDeg,latitudeDeg:35,solarHour:12});
 const record=(slot:'A'|'B')=>{
  const value=captureSolarTrial(config);if(slot==='A')setA(value);else setB(value);
  setShowGuide(false);setFeedback(`Đã ghi lượt ${slot}. Đổi mô hình không làm thay đổi lượt đã ghi; bấm Ghi lượt ${slot} lần nữa để thay.`);
 };
 return <section className="ge-solar-card ge-solar-investigation" aria-labelledby="solar-investigation-heading">
  <span className="ge-eyebrow">PHÒNG THỬ NGHIỆM NHỎ</span>
  <h2 id="solar-investigation-heading">Đổi độ nghiêng, điều gì thay đổi?</h2>
  <p>Giữ cùng mốc quỹ đạo, vĩ độ và giờ. Thay một yếu tố: độ nghiêng. Dữ kiện từ mô hình giúp kiểm giả thuyết trong các quy ước đã ghi.</p>
  <label htmlFor="solar-prediction">1. Em dự đoán hai bán cầu nhận ánh sáng ra sao?</label>
  <textarea id="solar-prediction" value={draft} onChange={e=>setDraft(e.target.value)} maxLength={2000} rows={3}/>
  <button type="button" className="ge-button ge-button-primary" disabled={!draft.trim()} onClick={()=>{setPrediction(draft.trim());setA(null);setB(null);setShowGuide(false);setFeedback('Đã ghi dự đoán. Hãy ghi hai lượt có giữ các biến khác.');}}>Ghi dự đoán và bắt đầu thử</button>
  {prediction&&<>
   <p><strong>Dự đoán đã ghi:</strong> {prediction}</p>
   <h3>2. Đọc và ghi bằng chứng</h3>
   <div className="ge-solar-actions">
    <button type="button" className="ge-button ge-button-quiet" onClick={()=>preset(0)}>Đặt mẫu A: trục 0°</button>
    <button type="button" className="ge-button ge-button-quiet" onClick={()=>preset(23.5)}>Đặt mẫu B: trục 23,5°</button>
    <button type="button" className="ge-button ge-button-quiet" onClick={()=>record('A')}>Ghi lượt A</button>
    <button type="button" className="ge-button ge-button-quiet" onClick={()=>record('B')}>Ghi lượt B</button>
   </div>
   <p>Mẫu gợi ý dùng 35° Bắc/Nam, mốc gần tháng 6 và 12 giờ Mặt Trời. Em cũng có thể chọn mẫu khác, nhưng phải giữ các biến cần so sánh.</p>
   {(a||b)&&<div className="ge-solar-table-wrap" role="region" aria-label="Các lượt đã ghi" tabIndex={0}><table><caption>Ảnh chụp dữ kiện tại lúc bấm Ghi lượt · độ dài ngày theo mô hình hình học</caption>
    <thead><tr><th scope="col">Lượt</th><th scope="col">Độ nghiêng</th><th scope="col">Quỹ đạo</th><th scope="col">Vĩ độ A</th><th scope="col">Giờ Mặt Trời</th><th scope="col">Ngày phía Bắc</th><th scope="col">Ngày phía Nam</th></tr></thead>
    <tbody>{([['A',a],['B',b]] as const).map(([label,trial])=>trial&&<tr key={label}><th scope="row">{label}</th><td>{trial.config.tiltDeg}°</td><td>{trial.config.orbitDeg}°</td><td>{trial.config.latitudeDeg}°</td><td>{trial.config.solarHour}</td><td>{dayHoursLabel(trial.northDayHours)}</td><td>{dayHoursLabel(trial.southDayHours)}</td></tr>)}</tbody>
   </table></div>}
   {a&&b&&<p role="status">{valid?'Cặp thử đã giữ quỹ đạo, vĩ độ và giờ; độ nghiêng khác nhau.':`Chưa tách riêng độ nghiêng: kiểm lại ${differences.join(', ')}.`}</p>}
   <label htmlFor="solar-observation">3. Em đọc được bằng chứng nào từ hai lượt?</label>
   <textarea id="solar-observation" value={observation} onChange={e=>{setObservation(e.target.value);setShowGuide(false);}} maxLength={2000} rows={2}/>
   <label htmlFor="solar-reasoning">Vì sao bằng chứng đó liên quan đến dự đoán?</label>
   <textarea id="solar-reasoning" value={reasoning} onChange={e=>{setReasoning(e.target.value);setShowGuide(false);}} maxLength={2000} rows={2}/>
   <label htmlFor="solar-revision">Nếu đổi sang cùng vĩ độ ở bán cầu kia, rồi thử vĩ độ khác, em sẽ kiểm tiếp điều gì hoặc sửa kết luận ra sao?</label>
   <textarea id="solar-revision" value={revision} onChange={e=>{setRevision(e.target.value);setShowGuide(false);}} maxLength={2000} rows={2}/>
   <button type="button" className="ge-button ge-button-primary" disabled={!valid||![observation,reasoning,revision].every(x=>x.trim())} onClick={()=>setShowGuide(true)}>Đối chiếu cách lập luận</button>
   {showGuide&&<div className="ge-solar-review" role="status">
    <h3>Em tự kiểm bài làm</h3>
    <ul><li>Kết luận có đúng với vĩ độ và hai độ nghiêng em đã thử?</li><li>Em có dẫn số giờ ngày hoặc góc chiếu thay cho chỉ nói “nhiều hơn”?</li><li>Em đã giữ những biến nào và còn giả định nào của mô hình?</li><li>Bằng chứng mới khiến em giữ, giới hạn hay sửa dự đoán? Vì sao?</li></ul>
    <p>Ở mẫu gợi ý gần tháng 6, trục 0° cho ngày gần 12 giờ ở hai vĩ độ; trục 23,5° làm phía Bắc có ngày dài hơn phía Nam. Ở Xích đạo, độ dài ngày hình học vẫn gần 12 giờ; một phép thử chưa đại diện cho mọi nơi. Quan sát do mô hình tạo cần được đối chiếu nguồn độc lập khi giải thích thực tế.</p>
    <p>Đây là gợi ý tự đối chiếu, không tự chấm nội dung câu trả lời.</p>
   </div>}
  </>}
  <p className="ge-solar-note" role="status">{feedback}</p>
  <p className="ge-solar-note">Ghi chép chỉ giữ trong lượt mở trang này. Sao chép phần cần giữ trước khi tải lại hoặc rời trang.</p>
 </section>;
}
