import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import React,{lazy,Suspense,useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {Pause,Play} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {getLessonById} from '../../utils/curriculum';
import {DEFAULT_SOLAR_CONFIG,SOLAR_LESSONS,solarState,normalizeSolar,solarLessonHref,latitudeLabel,dayHoursLabel,type SolarConfig} from './solarGeometry';
import {SolarDiagram} from './SolarDiagram';
import {SolarInvestigation} from './SolarInvestigation';
import './solarLearning.css';

const loadSolarScene=()=>import('./SolarScene').then(m=>({default:m.SolarScene}));
const SEASONS=[{angle:270,label:'Gần tháng 3'},{angle:0,label:'Gần tháng 6'},{angle:90,label:'Gần tháng 9'},{angle:180,label:'Gần tháng 12'}];
export function SolarLearningPage(){
 const [SolarScene,setSolarScene]=useState(()=>lazy(loadSolarScene));
 const [params,setParams]=useSearchParams(),mode=params.get('che-do')==='mua'?'mua':'tu-quay';
 const {reducedMotion}=useFeedback();
 const [config,setConfig]=useState<SolarConfig>({...DEFAULT_SOLAR_CONFIG});
 const [view,setView]=useState<'3d'|'2d'>('3d'),[sceneError,setSceneError]=useState(false),[playing,setPlaying]=useState(()=>!reducedMotion);
 const [sceneReady,setSceneReady]=useState(false);
 const [visible,setVisible]=useState(true),viewport=useRef<HTMLDivElement>(null);
 const s=solarState(config),back=solarLessonHref(params.get('from')??'');
 const stop=()=>setPlaying(false);
 const failScene=()=>{setSceneReady(false);setSceneError(true);setView('2d');stop();};
 const available=!sceneError&&(view==='2d'||sceneReady);
 const apply=(next:SolarConfig)=>{stop();setConfig(normalizeSolar(next));};
 const change=(key:keyof SolarConfig,value:number)=>apply({...config,[key]:value});
 useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);
 useEffect(()=>{
  const hidden=()=>{if(document.hidden)setPlaying(false);};document.addEventListener('visibilitychange',hidden);hidden();
  const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>setVisible(entries[0]?.isIntersecting??true)):null;
  if(viewport.current)observer?.observe(viewport.current);
  return()=>{document.removeEventListener('visibilitychange',hidden);observer?.disconnect();};
 },[]);
 useEffect(()=>{
  if(!playing||reducedMotion||!visible||!available)return;
  let frame=0,last:number|undefined,closed=false;
  const tick=(time:number)=>{
   if(closed)return;
   if(document.hidden){setPlaying(false);return;}
   if(last===undefined)last=time;
   // The two visual clocks are scaled separately, not as a real day/year calendar.
   if(time-last>=50){const dt=Math.min((time-last)/1000,.15);last=time;setConfig(c=>normalizeSolar({...c,solarHour:c.solarHour+dt*4,orbitDeg:c.orbitDeg+dt*15}));}
   frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);return()=>{closed=true;cancelAnimationFrame(frame);};
 },[playing,reducedMotion,visible,available]);
 const latitude=Math.abs(config.latitudeDeg);
 const minute=Math.round(config.solarHour*60)%1440;
 const hourLabel=`${Math.floor(minute/60).toString().padStart(2,'0')}:${(minute%60).toString().padStart(2,'0')}`;
 return <div className="ge-solar-page">
  <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:'Trái Đất và Mặt Trời'}]}/>
  <header className="ge-solar-header"><span className="ge-eyebrow">GEOEASY · QUAN SÁT VÀ GIẢI THÍCH</span><h1>Một Trái Đất.<br/>Những nhịp ngày và mùa.</h1><p>Đổi góc nhìn, theo dõi một điểm qua vùng sáng và tối. Giữ các điều kiện khác rồi thử thay độ nghiêng của trục.</p>
   <div className="ge-solar-actions">{back&&<Link to={back} className="ge-button ge-button-primary">← Trở lại bài đang học</Link>}<Link to="/thu-vien-3d" className="ge-button ge-button-quiet">Thư viện mô hình</Link></div>
  </header>
  <div className="ge-solar-layout">
   <section className="ge-solar-card ge-solar-controls" aria-labelledby="solar-controls-heading">
    <h2 id="solar-controls-heading">Em muốn quan sát gì?</h2>
    <div className="ge-solar-actions" role="group" aria-label="Chuyển động đang quan sát">{(['tu-quay','mua'] as const).map(value=><button key={value} type="button" className="ge-button ge-button-quiet" aria-pressed={mode===value} onClick={()=>{stop();const next=new URLSearchParams(params);next.set('che-do',value);setParams(next,{replace:true});}}>{value==='tu-quay'?'Ngày và đêm':'Các mùa'}</button>)}</div>
    <label htmlFor="solar-hour">Giờ Mặt Trời tại điểm A <output aria-live="off">{hourLabel}</output></label>
    <input id="solar-hour" type="range" min="0" max="23.5" step="0.5" value={config.solarHour} onChange={e=>change('solarHour',Number(e.target.value))}/>
    <p className="ge-solar-note">Giờ dùng để quan sát sáng–tối, không phải giờ múi UTC của một quốc gia.</p>
    <label htmlFor="solar-latitude">Vĩ độ điểm A <output aria-live="off">{latitudeLabel(config.latitudeDeg)}</output></label>
    <input id="solar-latitude" type="range" min="-75" max="75" step="5" value={config.latitudeDeg} onChange={e=>change('latitudeDeg',Number(e.target.value))}/>
    <label htmlFor="solar-tilt">Độ nghiêng giả định <output aria-live="off">{config.tiltDeg}°</output></label>
    <input id="solar-tilt" type="range" min="0" max="30" step="0.5" value={config.tiltDeg} onChange={e=>change('tiltDeg',Number(e.target.value))}/>
    <p className="ge-solar-note">Đo với phương vuông góc mặt phẳng quỹ đạo. Mẫu 23,5° tương đương khoảng 66,5° với mặt phẳng đó; đổi thanh này là phép thử giả định.</p>
    <label htmlFor="solar-orbit">Vị trí trên quỹ đạo tròn <output aria-live="off">{Math.round(config.orbitDeg)}°</output></label>
    <input id="solar-orbit" type="range" min="0" max="360" step="1" value={config.orbitDeg} onChange={e=>change('orbitDeg',Number(e.target.value))}/>
    <div className="ge-solar-presets">{SEASONS.map(p=><button key={p.angle} type="button" aria-pressed={config.orbitDeg===p.angle} onClick={()=>change('orbitDeg',p.angle)}>{p.label}</button>)}</div>
    <p className="ge-solar-note">0° gần tháng 6, các mốc cách nhau một phần tư vòng. Trục giữ hướng trong năm; hình không dùng làm lịch thiên văn chính xác.</p>
    <div className="ge-solar-actions"><button type="button" className="ge-button ge-button-quiet" onClick={()=>apply({...config,...(mode==='tu-quay'?{solarHour:config.solarHour+1}:{orbitDeg:config.orbitDeg+15})})}>Tiến một bước</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>apply({...DEFAULT_SOLAR_CONFIG})}>Đặt lại mô hình</button></div>
    {reducedMotion&&<p className="ge-solar-note">Giảm chuyển động đang bật. Em dùng từng bước để đọc trạng thái.</p>}
   </section>
   <div className="ge-solar-observation">
    <section ref={viewport} className="ge-solar-card ge-solar-view" aria-label="Khung quan sát">
     <div className="ge-solar-playback"><button type="button" className="ge-button ge-button-primary" disabled={reducedMotion||!available} aria-describedby="solar-playback-status" onClick={()=>setPlaying(v=>!v)}>{playing?<Pause size={20} aria-hidden="true"/>:<Play size={20} aria-hidden="true"/>}{playing?'Tạm dừng':'Phát tiếp'}</button><span id="solar-playback-status" role="status">{reducedMotion?'Giảm chuyển động · Dùng nút Tiến một bước':!available?(sceneError?'Khung 3D chưa hoạt động · Chọn Sơ đồ 2D hoặc thử mở lại 3D':'Đang chuẩn bị khung 3D · Chuyển động sẽ bắt đầu khi sẵn sàng'):playing?(visible?'Đang phát · Quỹ đạo và tự quay':'Tạm ngừng khi khung mô hình ở ngoài màn hình'):'Đã tạm dừng · Phát tiếp từ vị trí hiện tại · Space trong khung3D để phát/tạm dừng'}</span></div>
     <div className="ge-solar-actions" role="group" aria-label="Cách quan sát"><button type="button" className="ge-button ge-button-quiet" aria-pressed={view==='3d'} onClick={()=>{if(view!=='3d'||sceneError){setSolarScene(()=>lazy(loadSolarScene));setSceneReady(false);}setSceneError(false);setView('3d');}}>Không gian 3D</button><button type="button" className="ge-button ge-button-quiet" aria-pressed={view==='2d'} onClick={()=>{setView('2d');setSceneError(false);}}>Sơ đồ 2D</button></div>
     {view==='3d'?<ModelSceneBoundary onError={failScene}><Suspense fallback={<p role="status">Đang mở không gian quan sát…</p>}><SolarScene config={config} onReady={()=>setSceneReady(true)} onInteract={stop} onToggle={()=>{if(!reducedMotion&&available)setPlaying(v=>!v);}} onError={failScene}/></Suspense></ModelSceneBoundary>:<SolarDiagram config={config}/>}
     {sceneError&&<p role="status">Chưa mở được khung 3D. Em vẫn có thể dùng sơ đồ và bảng; chọn Không gian 3D để thử lại.</p>}
     <p className="ge-solar-note">Màu vàng biểu thị Mặt Trời, đường xanh là trục Bắc–Nam. {view==='3d'?'Các vệt vàng chỉ chiều chiếu sáng. Chấm sáng là vị trí quan sát.':'Điểm A là vị trí quan sát.'} Kích thước, khoảng cách và tốc độ là quy ước; lưới là sơ đồ, không phải bản đồ địa lí.</p>
     <p className="ge-solar-note">Tốc độ tự quay và quỹ đạo được điều chỉnh riêng để dễ quan sát, không theo tỉ lệ ngày–năm thực tế. Space trong khung3D: phát/tạm dừng; kéo hoặc dùng phím đổi góc nhìn sẽ tạm dừng để em quan sát.</p>
    </section>
    <section className="ge-solar-card" aria-labelledby="solar-data-heading"><h2 id="solar-data-heading">Đọc điều đang xảy ra</h2>
     <p><strong>Điểm A · {latitudeLabel(config.latitudeDeg)}:</strong> {s.illumination==='day'?'đang ở vùng sáng':s.illumination==='night'?'đang ở vùng tối':'đang sát đường phân chia sáng–tối'}. Góc cao Mặt Trời: {s.altitudeDeg.toFixed(1)}° {s.altitudeDeg<0?'(dưới chân trời)':''}.</p>
     <div className="ge-solar-table-wrap" role="region" aria-label="So sánh độ dài ngày hai bán cầu" tabIndex={0}><table><caption>Độ dài ngày hình học · cùng độ lớn vĩ độ, cùng vị trí quỹ đạo</caption><thead><tr><th scope="col">Vị trí</th><th scope="col">Ngày</th><th scope="col">Đêm</th></tr></thead><tbody>
      <tr><th scope="row">{latitudeLabel(latitude)}</th><td>{dayHoursLabel(s.northDayHours)}</td><td>{dayHoursLabel(s.northDayHours===null?null:24-s.northDayHours)}</td></tr>
      {latitude!==0&&<tr><th scope="row">{latitudeLabel(-latitude)}</th><td>{dayHoursLabel(s.southDayHours)}</td><td>{dayHoursLabel(s.southDayHours===null?null:24-s.southDayHours)}</td></tr>}
     </tbody></table></div>
     <p className="ge-solar-note">Tính theo tâm Mặt Trời, chưa xét khúc xạ khí quyển hoặc kích thước đĩa Mặt Trời. Đây không phải giờ mọc/lặn hay dự báo thời tiết thực tế.</p>
    </section>
   </div>
  </div>
  <SolarInvestigation config={config} onApply={apply}/>
  <section className="ge-solar-card" aria-labelledby="solar-related"><h2 id="solar-related">Trở lại kiến thức để tự giải thích</h2><div className="ge-solar-related">{SOLAR_LESSONS.map(id=><Link key={id} to={solarLessonHref(id)!}>Lớp {id.startsWith('geo6')?6:10} · {getLessonById(id)?.title} ↗</Link>)}</div>
   <details><summary>Nguồn và quy ước của mô hình</summary><p>Ảnh bề mặt Trái Đất: Earth — Akshat (CC BY 4.0), trích từ mô hình GLB hiện có; mây trong ảnh không phải thời tiết trực tiếp. <a href="/assets/geoeasy/3d/NOTICE.txt" target="_blank" rel="noreferrer" className="underline">Nguồn ảnh và bản quyền</a>. Bề mặt chỉ minh họa, không xác định kinh độ của điểm quan sát.</p><p>Hình học chiếu sáng tham khảo <a href="https://gml.noaa.gov/grad/solcalc/solareqns.PDF" target="_blank" rel="noreferrer">NOAA — Solar Position Calculations</a>. Cơ chế mùa đối chiếu <a href="https://spaceplace.nasa.gov/seasons/en/" target="_blank" rel="noreferrer">NASA — What Causes the Seasons?</a>.</p><p>Quỹ đạo tròn, hướng trục giữ nguyên; công thức hình học không xét khí quyển. Nguồn NOAA có hiệu chỉnh mọc/lặn thực tế, còn mô hình này dùng đường chân trời hình học. Độ nghiêng ngoài 23,5° là giả định để thử. Nội dung đang chờ giáo viên duyệt; bằng chứng do mô hình tạo cần được đối chiếu nguồn độc lập.</p></details>
  </section>
 </div>;
}
