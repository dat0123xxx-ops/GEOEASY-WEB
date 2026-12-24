import React,{lazy,Suspense,useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowRight,Compass,Play,Pause,RotateCcw} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {getLessonById} from '../../utils/curriculum';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {useAnimationClock} from '../modelMotion/useAnimationClock';
import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import {CoriolisDiagram,CORIOLIS_COLORS} from './CoriolisDiagram';
import {CORIOLIS_LESSONS,coriolisLessonHref} from './coriolisNavigation';
import {CORIOLIS_DIRECTIONS,CORIOLIS_SPEEDS,CORIOLIS_MAX_MINUTES,DEFAULT_CORIOLIS,coriolisSample,coriolisSide,latitudeLabel,normalizeCoriolis,type CoriolisConfig} from './coriolisModel';
import '../terrainLearning/terrainLearning.css';
import './coriolisLearning.css';
const loadScene=()=>import('./CoriolisScene').then(m=>({default:m.CoriolisScene}));
const format=(n:number,d=1)=>Math.abs(n).toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
const presets=[{latitude:45,label:'45° Bắc'},{latitude:0,label:'Xích đạo'},{latitude:-45,label:'45° Nam'}];
const quiz=[
 {q:'Một luồng khí đang chuyển động về phía Bắc ở bán cầu Bắc. Nó lệch về hướng nào?',options:['Tây','Đông','Bắc','Nam'],correct:1,why:'Khi nhìn theo hướng chuyển động về Bắc, phía phải là Đông.'},
 {q:'Cùng vận tốc, ở vĩ độ nào hiệu ứng Coriolis theo phương ngang bằng 0?',options:['45° Bắc','30° Nam','Xích đạo','90° Bắc'],correct:2,why:'sin 0° = 0. Đây là kết luận cho thành phần ngang của mô hình.'},
 {q:'Lực Coriolis, nếu là tác động duy nhất theo phương ngang, làm thay đổi điều gì?',options:['Hướng chuyển động','Khối lượng','Tốc độ tăng liên tục','Tốc độ giảm liên tục'],correct:0,why:'Gia tốc Coriolis vuông góc vận tốc nên chỉ đổi hướng, không đổi độ lớn vận tốc.'}
] as const;
function QuickCheck(){
 const [index,setIndex]=useState(0),[selected,setSelected]=useState<number|null>(null);
 const item=quiz[index],correct=selected===item.correct;
 return <section className="ge-terrain-card ge-coriolis-quiz" aria-labelledby="cor-quiz-heading">
 <h2 id="cor-quiz-heading">Tự kiểm tra</h2><p className="ge-terrain-note">Câu {index+1}/{quiz.length}</p><h3>{item.q}</h3>
 <div className="ge-coriolis-options" role="group" aria-label="Chọn một đáp án">{item.options.map((option,i)=><button className="ge-button ge-button-quiet" type="button" aria-pressed={selected===i} key={option} onClick={()=>setSelected(i)}><strong>{'ABCD'[i]}.</strong> {option}</button>)}</div>
 {selected!==null&&<p role="status" className={`ge-coriolis-feedback ${correct?'is-correct':'is-retry'}`}><strong>{correct?'Chính xác!':'Chưa đúng. Thử lại nhé!'}</strong> {correct?item.why:'Hãy đổi điều kiện trong mô hình và quan sát lại.'}</p>}
 <div className="ge-terrain-actions"><button type="button" className="ge-button ge-button-primary" disabled={!correct} onClick={()=>{setIndex(i=>(i+1)%quiz.length);setSelected(null);}}>{index===quiz.length-1?'Luyện lại':'Câu tiếp theo'}</button></div>
 </section>;
}
export function CoriolisLearningPage(){
 const [Scene,setScene]=useState(()=>lazy(loadScene)),[config,setConfig]=useState<CoriolisConfig>({...DEFAULT_CORIOLIS}),[minutes,setMinutes]=useState(120),[playing,setPlaying]=useState(false),[view,setView]=useState<'3d'|'2d'>('3d'),[ready,setReady]=useState(false),[failed,setFailed]=useState(false),[speed,setPlaybackSpeed]=useState(1);
 const viewport=useRef<HTMLElement>(null),timeRef=useRef(120);
 const {reducedMotion}=useFeedback(),[params]=useSearchParams(),back=coriolisLessonHref(params.get('from')??'');
 const sample=coriolisSample(config,minutes),side=coriolisSide(config);
 const clock=useAnimationClock({playing,reducedMotion,target:viewport,enabled:view==='2d'||ready,onFrame:seconds=>{
  const t=Math.min(CORIOLIS_MAX_MINUTES,timeRef.current+seconds*12*speed);timeRef.current=t;setMinutes(t);if(t===CORIOLIS_MAX_MINUTES)setPlaying(false);
 }});
 useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);
 const seek=(t:number)=>{setPlaying(false);timeRef.current=t;setMinutes(t);};
 const change=(patch:Partial<CoriolisConfig>)=>{setPlaying(false);setConfig(c=>normalizeCoriolis({...c,...patch}));};
 const toggle=()=>{if(reducedMotion||(!ready&&view==='3d'))return;if(playing)setPlaying(false);else{if(timeRef.current>=CORIOLIS_MAX_MINUTES){timeRef.current=0;setMinutes(0);}setPlaying(true);}};
 const error=()=>{setReady(false);setFailed(true);setView('2d');setPlaying(false);};
 const switchView=(v:'3d'|'2d')=>{if(v===view)return;setPlaying(false);if(v==='3d'){setReady(false);if(failed)setScene(()=>lazy(loadScene));setFailed(false);}setView(v);};
 const compare=[45,0,-45].map(latitude=>({latitude,c:coriolisSample({...config,latitude,rotating:true},CORIOLIS_MAX_MINUTES)}));
 return <div className="ge-terrain-page ge-coriolis-page">
 <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:'Lực Coriolis'}]}/>
 <header className="ge-terrain-header">
 <span className="ge-eyebrow">GEOEASY · CHUYỂN ĐỘNG CỦA TRÁI ĐẤT</span>
 <h1>Lực Coriolis</h1>
 <p>Vì sao các vật chuyển động trên bề mặt Trái Đất có xu hướng lệch hướng? Thay đổi vĩ độ và hướng chuyển động để tự tìm câu trả lời.</p>
 <div className="ge-terrain-actions">{back&&<Link to={back} className="ge-button ge-button-primary">Trở lại bài đang học</Link>}<Link to="/thu-vien-3d" className="ge-button ge-button-quiet">Thư viện 3D</Link><Link to="/mo-hinh-3d/trai-dat?modun=atmosphere" className="ge-button ge-button-quiet">Khí áp và gió mùa</Link></div>
 </header>
 <div className="ge-coriolis-layout">
 <section className="ge-terrain-card ge-coriolis-controls" aria-labelledby="cor-controls">
  <h2 id="cor-controls">Điều kiện chuyển động</h2>
  <div className="ge-coriolis-control"><label htmlFor="cor-lat">Vĩ độ <output>{latitudeLabel(config.latitude)}</output></label><input id="cor-lat" type="range" min="-90" max="90" step="5" value={config.latitude} onChange={e=>change({latitude:Number(e.target.value)})}/><div className="ge-coriolis-range-labels"><span>90° Nam</span><span>0°</span><span>90° Bắc</span></div></div>
  <div className="ge-coriolis-presets" role="group" aria-label="Chọn nhanh vĩ độ">{presets.map(p=><button type="button" key={p.latitude} aria-pressed={config.latitude===p.latitude} className="ge-button ge-button-quiet" onClick={()=>change({latitude:p.latitude})}>{p.label}</button>)}</div>
  <div className="ge-coriolis-control"><label htmlFor="cor-heading">Hướng chuyển động ban đầu</label><select id="cor-heading" value={config.bearing} onChange={e=>change({bearing:Number(e.target.value)})}>{CORIOLIS_DIRECTIONS.map(d=><option key={d.value} value={d.value}>{d.label}</option>)}</select></div>
  <div className="ge-coriolis-control"><label htmlFor="cor-speed">Vận tốc ban đầu</label><select id="cor-speed" value={config.speed} onChange={e=>change({speed:Number(e.target.value)})}>{CORIOLIS_SPEEDS.map(v=><option key={v} value={v}>{v} m/s ({v*3.6} km/h)</option>)}</select></div>
  <label className="ge-terrain-check ge-coriolis-toggle"><input type="checkbox" checked={config.rotating} onChange={e=>change({rotating:e.target.checked})}/> Trái Đất tự quay</label>
  <p className="ge-terrain-note">Khi tắt tự quay, mô hình loại bỏ gia tốc Coriolis; không phải dự đoán khí hậu của một Trái Đất ngừng quay.</p>
  <button type="button" className="ge-button ge-button-quiet" onClick={()=>{setConfig({...DEFAULT_CORIOLIS});setPlaybackSpeed(1);seek(120);}}><RotateCcw size={16}/> Đặt lại điều kiện</button>
  <div className="ge-coriolis-rule"><Compass size={22} aria-hidden="true"/><div><strong>Ghi nhớ</strong><ul><li>Bán cầu Bắc: lệch phải.</li><li>Bán cầu Nam: lệch trái.</li><li>Xích đạo: thành phần ngang bằng 0.</li></ul><p className="ge-terrain-note">Phải/trái tính theo hướng vật đang chuyển động, không phải cố định Đông/Tây.</p></div></div>
 </section>
 <section className="ge-terrain-card ge-coriolis-main" aria-labelledby="cor-view" ref={viewport}>
  <div className="ge-coriolis-view-header"><div><h2 id="cor-view">Quan sát đường chuyển động</h2><p className="ge-terrain-note">{latitudeLabel(config.latitude)} · {CORIOLIS_DIRECTIONS.find(d=>d.value===config.bearing)?.label} · {config.rotating?'Có tự quay':'Không tự quay'}</p></div>
   <div className="ge-coriolis-mode" role="group" aria-label="Chế độ quan sát"><button type="button" aria-pressed={view==='3d'} className="ge-button ge-button-quiet" onClick={()=>switchView('3d')}>Không gian 3D</button><button type="button" aria-pressed={view==='2d'} className="ge-button ge-button-quiet" onClick={()=>switchView('2d')}>Nhìn từ trên 2D</button></div>
  </div>
  {view==='3d'?<ModelSceneBoundary onError={error}><Suspense fallback={<div className="ge-coriolis-loading" role="status">Đang chuẩn bị Trái Đất và đường chuyển động…</div>}><Scene config={config} minutes={minutes} onError={error} onReady={setReady} onToggle={toggle}/></Suspense></ModelSceneBoundary>:<div className="ge-coriolis-2d" tabIndex={0} onKeyDown={e=>{if(e.code==='Space'&&e.target===e.currentTarget){e.preventDefault();toggle();}}}><CoriolisDiagram config={config} minutes={minutes}/></div>}
  {failed&&<p className="ge-terrain-note" role="status">Thiết bị chưa mở được WebGL. Mô hình 2D dùng cùng dữ liệu và vẫn phát chuyển động; có thể thử lại chế độ 3D.</p>}
  <div className="ge-coriolis-legend"><span><i style={{background:CORIOLIS_COLORS.path}}/>Đường chuyển động</span><span><i className="is-dashed"/>Đường thẳng nếu không có Coriolis</span><span><i style={{background:CORIOLIS_COLORS.velocity}}/>Hướng vận tốc tức thời</span><span><i style={{background:CORIOLIS_COLORS.force}}/>Gia tốc Coriolis</span></div>
  <p className="ge-terrain-note ge-coriolis-legend-note">{side==='không lệch'?'Hai đường trùng nhau; không có gia tốc Coriolis ngang.':'Mũi tên tím vuông góc với mũi tên vận tốc; độ dài được phóng đại để dễ quan sát.'}</p>
  <div className="ge-coriolis-playback">
   <div className="ge-coriolis-playrow"><button type="button" className="ge-button ge-button-primary" aria-pressed={playing} disabled={reducedMotion||(view==='3d'&&!ready)} onClick={toggle}>{playing?<Pause size={17}/>:<Play size={17}/>} {playing?'Tạm dừng':minutes===120?'Phát lại':'Phát tiếp'}</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>seek(0)}><RotateCcw size={16}/> Về đầu</button><label htmlFor="cor-time-speed" className="ge-coriolis-speed-label">Tốc độ phát</label><select id="cor-time-speed" value={speed} onChange={e=>setPlaybackSpeed(Number(e.target.value))}><option value="0.5">0,5×</option><option value="1">1×</option><option value="2">2×</option></select></div>
   <label htmlFor="cor-time">Thời gian mô hình <output>{Math.round(minutes)} / 120 phút</output></label>
   <input id="cor-time" type="range" min="0" max="120" step="1" value={Math.round(minutes)} onChange={e=>seek(Number(e.target.value))}/>
   <details className="ge-coriolis-step"><summary>Quan sát theo từng mốc thời gian</summary><div className="ge-coriolis-presets">{[0,30,60,90,120].map(t=><button type="button" key={t} className="ge-button ge-button-quiet" onClick={()=>seek(t)} aria-pressed={Math.round(minutes)===t}>{t} phút</button>)}</div></details>
   {reducedMotion&&<p className="ge-terrain-note">Chế độ giảm chuyển động đang bật. Dùng thanh thời gian hoặc các mốc để quan sát.</p>}
   {playing&&!clock.running&&<p className="ge-terrain-note" role="status">Tạm ngừng khi mô hình ngoài màn hình hoặc tab đang ẩn.</p>}
  </div>
  <div className="ge-coriolis-metrics" aria-label="Kết quả tại mốc thời gian">
   <div><span>Xu hướng lệch</span><strong className={side==='không lệch'?'':'is-emphasis'}>{side==='không lệch'?'Không lệch':'Lệch '+side}</strong></div>
   <div><span>Góc đổi hướng</span><strong>{format(sample.turnDegrees)}°</strong></div>
   <div><span>Lệch ngang khỏi đường ban đầu</span><strong>{format(sample.sideKm)} km</strong></div>
   <div><span>Độ lớn vận tốc</span><strong>{format(sample.speed)} m/s</strong></div><div><span>Gia tốc Coriolis ngang</span><strong>{format(sample.acceleration*1000,2)} mm/s²</strong></div>
  </div>
 </section>
 </div>
 <section className="ge-terrain-card" aria-labelledby="cor-compare">
 <h2 id="cor-compare">So sánh hai bán cầu và Xích đạo</h2><p>Giữ nguyên hướng, vận tốc và thời gian 120 phút, bật tự quay rồi đổi vĩ độ.</p>
 <div className="ge-coriolis-comparison">{compare.map(({latitude,c})=><button type="button" key={latitude} className="ge-coriolis-compare-card" onClick={()=>{change({latitude,rotating:true});seek(120);}}><span>{latitudeLabel(latitude)}</span><strong>{latitude>0?'Lệch phải':latitude<0?'Lệch trái':'Không lệch'}</strong><small>{format(c.sideKm)} km lệch ngang</small><ArrowRight size={18} aria-hidden="true"/></button>)}</div>
 </section>
 <section className="ge-terrain-card ge-coriolis-knowledge" aria-labelledby="cor-knowledge"><h2 id="cor-knowledge">Từ mô hình đến kiến thức</h2><div className="ge-coriolis-knowledge-grid">
 <div><h3>Vì sao có lực Coriolis?</h3><p>Trái Đất tự quay từ Tây sang Đông. Khi quan sát chuyển động trong hệ quy chiếu gắn với Trái Đất, vật chuyển động có gia tốc biểu kiến làm đổi hướng.</p></div>
 <div><h3>Ảnh hưởng trong tự nhiên</h3><p>Coriolis làm lệch hướng gió và góp phần chi phối dòng biển, hoàn lưu khí quyển. Nó không tự tạo gió; còn phải xét khí áp, ma sát và các tác động khác.</p></div>
 </div><details><summary>Mở rộng THPT: công thức và giới hạn</summary><p>Tham số Coriolis ngang: f = 2Ω sin φ, với Ω ≈ 7,292 × 10⁻⁵ rad/s và φ là vĩ độ. Gia tốc ngang trong mặt phẳng địa phương có các thành phần aₓ = fv, aᵧ = −fu (u hướng Đông, v hướng Bắc). Khi chỉ xét gia tốc này, độ lớn vận tốc không đổi. Với cùng tốc độ, |f| tăng theo độ lớn vĩ độ.</p></details>
 <p className="ge-terrain-note">Mô hình tách riêng chuyển động ngang tại một vĩ độ cố định, giả định không có ma sát hoặc chênh lệch khí áp. Quỹ đạo trên bản phẳng không phải đường đi thật trên địa cầu. Ở hai cực, hướng Bắc/Đông trên mặt phẳng là các trục quy ước. Địa cầu 3D chỉ xác định vĩ độ và minh họa tự quay; hai khung không cùng tỉ lệ. Không dùng để dự báo thời tiết, đường bão hoặc hải lưu. Ở Xích đạo, thành phần Coriolis ngang bằng 0; không khẳng định mọi thành phần 3D bằng 0.</p>
 <p className="ge-terrain-note">Nguồn: <a href="https://oceanservice.noaa.gov/education/tutorial_currents/04currents1.html" target="_blank" rel="noreferrer">NOAA · The Coriolis Effect</a> · <a href="https://web.ics.purdue.edu/~dchavas/download/teaching/EAPS53600_S20/EAPS53600_S20_Lec03_EquationsOfMotion.pdf" target="_blank" rel="noreferrer">Purdue University · Phương trình chuyển động</a>. Nội dung chờ giáo viên duyệt.</p></section>
 <QuickCheck/>
 <section className="ge-terrain-card"><h2>Bài học liên quan</h2><div className="ge-terrain-related">{CORIOLIS_LESSONS.map(id=><Link key={id} to={coriolisLessonHref(id)!}>Lớp {getLessonById(id)?.grade} · {getLessonById(id)?.title}</Link>)}</div></section>
 </div>;
}
