import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import React,{lazy,Suspense,useEffect,useMemo,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {getLessonById} from '../../utils/curriculum';
import {earthModuleUrl,EARTH_LESSON_MODULES} from '../../content/earthSystems';
import {WaterMap,WaterBudget} from './WaterDiagrams';
import {WaterExperiment} from './WaterExperiment';
import {WaterCouncil} from './WaterCouncil';
import {WATER_LESSONS,waterLessonHref} from './waterNavigation';
import {DEFAULT_WATER,COVERS,MEASURES,FLOW_CELLS,OUTLETS,normalizeWater,simulateWater,waterNumber as fmt,type WaterConfig} from './waterModel';
import '../terrainLearning/terrainLearning.css';
import './waterLearning.css';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {useAnimationClock} from '../modelMotion/useAnimationClock';
import {ModelPlaybackBar} from '../modelMotion/ModelPlaybackBar';

const loadWaterScene=()=>import('./WaterScene').then(m=>({default:m.WaterScene}));
export function WaterLearningPage(){
 const [WaterScene,setWaterScene]=useState(()=>lazy(loadWaterScene));
 const {reducedMotion}=useFeedback(),[playing,setPlaying]=useState(()=>!reducedMotion),[sceneReady,setSceneReady]=useState(false),viewport=useRef<HTMLElement>(null),frame=useRef<(seconds:number)=>void>(()=>{}),phase=useRef(0);
 const [params]=useSearchParams(),from=params.get('from')??'',back=waterLessonHref(from);
 const [config,setConfig]=useState<WaterConfig>({...DEFAULT_WATER}),[stepIndex,setStepIndex]=useState(0),[view,setView]=useState<'3d'|'map'>('3d'),[error,setError]=useState(false),[exaggeration,setExaggeration]=useState(1);
 const result=useMemo(()=>simulateWater(config),[config]),step=result.steps[stepIndex],raining=step.stepRain>0,flowing=step.stepOutflow>0;
 const clock=useAnimationClock({playing,reducedMotion,target:viewport,enabled:view!=='3d'||(sceneReady&&!error),onFrame:seconds=>{phase.current=(phase.current+seconds*.5)%9;setStepIndex(Math.min(8,Math.floor(phase.current)));frame.current(seconds);}});
 useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);
 const seek=(index:number)=>{setPlaying(false);phase.current=index;setStepIndex(index);};
 const change=(patch:Partial<WaterConfig>)=>{setPlaying(false);setConfig(c=>normalizeWater({...c,...patch}));};
 const spheresContext=EARTH_LESSON_MODULES.some(l=>l.lessonId===from&&l.module==='spheres')?from:undefined;
 const failScene=()=>{setSceneReady(false);setError(true);setView('map');};
 return <div className="ge-terrain-page ge-water-page">
  <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:'Lưu vực và dòng chảy'}]}/>
  <header className="ge-terrain-header"><span className="ge-eyebrow">GEOEASY · THEO DẤU NƯỚC BẰNG DỮ KIỆN</span><h1>Cùng một trận mưa.<br/>Nước đi về đâu?</h1><p>Đọc đường phân thủy và hướng xuống thấp, theo dõi cân bằng nước, rồi thử một thay đổi và bảo vệ lựa chọn bằng chứng cứ.</p><div className="ge-terrain-actions">{back&&<Link className="ge-button ge-button-primary" to={back}>← Trở lại bài đang học</Link>}<Link className="ge-button ge-button-quiet" to="/thu-vien-3d">Thư viện 3D</Link><Link className="ge-button ge-button-quiet" to={earthModuleUrl('spheres',spheresContext)}>Nối với mô-đun Các quyển ↗</Link></div></header>
  <div className="ge-terrain-layout">
   <section className="ge-terrain-card" aria-labelledby="water-controls-heading"><h2 id="water-controls-heading">Đặt điều kiện giả định</h2>
    <label htmlFor="water-basin">Lưu vực nhận mưa</label><select id="water-basin" value={config.basin} onChange={e=>change({basin:e.target.value==='east'?'east':'west'})}><option value="west">Tây · cửa ra phía nam</option><option value="east">Đông · cửa ra phía nam</option></select>
    <p className="ge-terrain-note">Mỗi lưu vực 18 ô × 10.000 m² = {fmt(result.area)} m² (0,18 km²). Mưa đều trên lưu vực được chọn, không gộp cả hai diện tích.</p>
    <label htmlFor="water-rain">Tổng mưa: <output>{fmt(config.rainMm)}</output> mm</label><input id="water-rain" type="range" min="0" max="120" step="5" value={config.rainMm} onChange={e=>change({rainMm:Number(e.target.value)})}/>
    <label htmlFor="water-duration">Thời gian mưa: <output>{fmt(config.durationMinutes)}</output> phút</label><input id="water-duration" type="range" min="30" max="120" step="10" value={config.durationMinutes} onChange={e=>change({durationMinutes:Number(e.target.value)})}/>
    <label htmlFor="water-cover">Mặt phủ trước khi bổ sung giải pháp</label><select id="water-cover" value={config.cover} onChange={e=>change({cover:e.target.value as WaterConfig['cover']})}>{Object.entries(COVERS).map(([id,c])=><option key={id} value={id}>{c.label}</option>)}</select>
    <label htmlFor="water-wetness">Độ đầy kho đất ban đầu: <output>{fmt(config.wetness*100)}</output>%</label><input id="water-wetness" type="range" min="0" max="1" step="0.1" value={config.wetness} onChange={e=>change({wetness:Number(e.target.value)})}/>
    <label htmlFor="water-measure">Giải pháp đang thử</label><select id="water-measure" value={config.measure} onChange={e=>change({measure:e.target.value as WaterConfig['measure']})}>{Object.entries(MEASURES).map(([id,m])=><option key={id} value={id}>{m.label}</option>)}</select>
    <p className="ge-terrain-note">Kho đất giả định tối đa 80 mm, đang có {fmt(result.soilInitialMm)} mm lúc đầu. Phần này nằm ngoài hộp nước mặt, không cộng vào lượng mưa mới. “100%” là đầy kho giả định, không phải phép đo độ ẩm đất thực.</p>
    <button type="button" className="ge-button ge-button-quiet" onClick={()=>{setConfig({...DEFAULT_WATER});seek(0);setExaggeration(1);}}>Đặt lại điều kiện</button>
   </section>
   <section ref={viewport} className="ge-terrain-card" aria-labelledby="water-view-heading"><h2 id="water-view-heading">Đường phân thủy chia hai hướng thoát</h2><ModelPlaybackBar playing={playing} onToggle={()=>{if(!reducedMotion)setPlaying(v=>!v);}} reducedMotion={reducedMotion} running={clock.running} available={view!=='3d'||(sceneReady&&!error)} label="Mưa và dòng chảy · Lặp lượt minh hoạ"/>
    <div className="ge-terrain-actions" role="group" aria-label="Cách xem lưu vực"><button type="button" className="ge-button ge-button-quiet" aria-pressed={view==='3d'} onClick={()=>{if(view!=='3d'||error)setSceneReady(false);if(error)setWaterScene(()=>lazy(loadWaterScene));setError(false);setView('3d');}}>Không gian 3D</button><button type="button" className="ge-button ge-button-quiet" aria-pressed={view==='map'} onClick={()=>{setSceneReady(false);setView('map');}}>Bản đồ 2D</button></div>
    {view==='3d'?<ModelSceneBoundary onError={failScene}><Suspense fallback={<p role="status">Đang mở lưu vực…</p>}><WaterScene basin={config.basin} raining={raining} flowing={flowing} exaggeration={exaggeration} frameRef={frame} onPause={()=>setPlaying(false)} onToggle={()=>{if(!reducedMotion)setPlaying(v=>!v);}} onError={failScene} onReady={setSceneReady}/></Suspense></ModelSceneBoundary>:<div className="ge-terrain-scroll" role="region" tabIndex={0} data-flow={clock.running?'play':'hold'} onKeyDown={e=>{if(e.code==='Space'&&!reducedMotion){e.preventDefault();if(!e.repeat)setPlaying(v=>!v);}}} aria-label="Bản đồ hai lưu vực"><WaterMap basin={config.basin} raining={raining} flowing={flowing}/></div>}
    {error&&<p role="status">Chưa mở được 3D. Em đang xem bản đồ 2D. Chọn Không gian 3D để thử lại.</p>}
    <label htmlFor="water-exaggeration">Phóng đại chiều cao: <output>{exaggeration}</output>×</label><input id="water-exaggeration" type="range" min="1" max="3" step="0.5" value={exaggeration} onChange={e=>setExaggeration(Number(e.target.value))}/>
    <p className="ge-terrain-note">Vùng tô xanh trên bản đồ 2D là lưu vực được chọn. Nét đứt: đường phân thủy X = 300 m. Mũi tên xanh: hướng từ ô cao xuống ô thấp; hai nét xanh dài: rãnh thoát ở X = 150/450 m. Vệt sáng chỉ xuất hiện ở bước có nước thoát khỏi hộp bề mặt. Tốc độ vệt minh họa chiều chảy, không cho biết thể tích hay thời gian nước đến cửa ra. Mỗi vòng phát lặp lại cùng lượt mưa giả định, không cộng thêm mưa vào bảng. Phóng đại chỉ thay hình vẽ.</p>
    <p>Địa hình và lưới ô xác định hướng chảy, không tính thời gian nước đi dọc sông. Bảng cân bằng dưới đây là một hộp bề mặt gộp cho lưu vực đã chọn; lượng ra khỏi hộp chưa phải lưu lượng tại cửa sông.</p>
   </section>
  </div>
  <section className="ge-terrain-card" aria-labelledby="water-balance-heading"><span className="ge-eyebrow">CÂN BẰNG LƯỢNG NƯỚC · M³</span><h2 id="water-balance-heading">Mưa = đã thấm + còn trữ mặt + đã ra</h2>
   <label htmlFor="water-step">Bước xem: <output>{stepIndex}/8 · phút {fmt(step.minute)}</output></label><input id="water-step" type="range" min="0" max="8" step="1" value={stepIndex} onChange={e=>seek(Number(e.target.value))}/>
   <div className="ge-terrain-actions"><button type="button" className="ge-button ge-button-quiet" disabled={stepIndex===0} onClick={()=>seek(Math.max(0,stepIndex-1))}>Bước trước</button><button type="button" className="ge-button ge-button-quiet" disabled={stepIndex===8} onClick={()=>seek(Math.min(8,stepIndex+1))}>Bước tiếp</button></div>
   <p role="status" aria-live={playing?'off':'polite'}>{stepIndex===0?'Ban đầu hộp mặt chưa có nước.':raining?'Bước có mưa đều.':'Không có mưa mới ở bước đang xem.'} Mỗi bước {fmt(result.dtMinutes)} phút; 6 bước mưa và 2 bước theo dõi sau mưa.</p><WaterBudget step={step}/>
   <div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label="Bảng cân bằng nước theo thời gian"><table><caption>Tích luỹ từ đầu lượt (m³), trừ cột trữ là lượng còn tại thời điểm đó</caption><thead><tr><th scope="col">Bước / phút</th><th scope="col">Mưa tích luỹ</th><th scope="col">Thấm tích luỹ</th><th scope="col">Trữ mặt hiện tại</th><th scope="col">Ra tích luỹ</th><th scope="col">Sai số cân bằng</th></tr></thead><tbody>{result.steps.map((s,i)=><tr key={i} aria-current={i===stepIndex?'step':undefined}><th scope="row">{i} / {fmt(s.minute)}</th><td>{fmt(s.rain)}</td><td>{fmt(s.infiltration)}</td><td>{fmt(s.stored)}</td><td>{fmt(s.outflow)}</td><td>{fmt(Math.abs(s.rain-s.infiltration-s.stored-s.outflow))}</td></tr>)}</tbody></table></div>
   <p className="ge-terrain-note">1 mm trên 1 m² = 0,001 m³. Lượng ra trong bước đang xem: {fmt(step.stepOutflow)} m³; chia cho {fmt(result.dtMinutes*60)} giây được tốc độ ra trung bình của hộp {fmt(step.meanSurfaceOutflow)} m³/s. Đại lượng này chưa có thời gian tập trung nước, không là dự báo lưu lượng sông/đỉnh lũ.</p>
  </section>
  <WaterExperiment config={config} onPreset={c=>{setPlaying(false);setConfig(normalizeWater(c));}}/>
  <WaterCouncil key={JSON.stringify(config)} config={config}/>
  <section className="ge-terrain-card" aria-labelledby="water-assumptions-heading"><h2 id="water-assumptions-heading">Giả định để kiểm lại kết quả</h2>
   <p>Địa hình giả định ghép tam giác từ lưới 50 m; hướng thoát chọn ô thấp hơn theo độ dốc lớn nhất trong 8 ô kề trên lưới 100 m. Hai lưu vực đối xứng có cùng diện tích, đổi tây/đông chưa tự làm khác lượng nước. Không có địa điểm hay số liệu đo thực tế.</p>
   <details><summary>Hệ số học tập và cách tính mỗi bước</summary><div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label="Hệ số mặt phủ"><table><caption>Giá trị do GEOEASY đặt; không lấy từ đo thực địa</caption><thead><tr><th scope="col">Mặt phủ</th><th scope="col">Khả năng thấm cơ sở (mm/giờ)</th><th scope="col">Dung tích trữ mặt (mm)</th></tr></thead><tbody>{Object.values(COVERS).map(c=><tr key={c.label}><th scope="row">{c.label}</th><td>{c.capacity}</td><td>{c.storage}</td></tr>)}</tbody></table></div>
    <p>Giải pháp thêm khả năng thấm/dung tích trữ (mm/giờ; mm): A +12/+2, B +0/+10, C +10/+6. Đây là hiệu ứng gộp giả định của việc đổi một phần bề mặt và bố trí nơi trữ, kể cả khi nền ban đầu không thấm; không phải nước thấm xuyên mặt lát kín nguyên vẹn.</p>
    <p>Trong mỗi bước: nước sẵn có = trữ mặt bước trước + mưa mới. Thấm không vượt nước sẵn có, dung tích đất còn lại hoặc (khả năng thấm cơ sở + bổ sung) × (1 − 0,5 × độ đầy kho đất hiện tại) × thời gian bước theo giờ. Sau thấm, trữ mặt tối đa bằng dung tích mặt phủ + bổ sung; phần dư đi ra. Độ đầy đất được cập nhật từng bước.</p>
    <p>Ban đầu trữ mặt bằng 0. Nước thấm rời hộp mặt và tăng kho đất, không cộng lần nữa vào cột trữ mặt. Ví dụ cân bằng riêng 100 m³ mưa = 60 m³ thấm + 10 m³ trữ mặt + 30 m³ ra; không cộng thêm 60 m³ vào vế phải.</p>
   </details>
   <details><summary>Cao độ và hướng thoát từng ô</summary><div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label="Nguồn cao độ và hướng chảy"><table><caption>Tâm ô theo X hướng đông, Y hướng bắc; cao độ theo mốc giả định, đơn vị m</caption><thead><tr><th scope="col">Ô</th><th scope="col">X / Y</th><th scope="col">Cao độ</th><th scope="col">Chảy sang</th><th scope="col">Cửa ra</th></tr></thead><tbody>{FLOW_CELLS.map(c=><tr key={c.id}><th scope="row">{c.id+1}</th><td>{c.x} / {c.y}</td><td>{fmt(c.height)}</td><td>{c.next===null?'Biên phía nam':`Ô ${c.next+1}`}</td><td>{c.outlet===OUTLETS[0]?'Tây':'Đông'}</td></tr>)}</tbody></table></div></details>
   <p>Mô hình bỏ qua bốc/thoát hơi, nước ngầm chảy về sông, dòng đến từ ngoài và sự lan truyền trên mạng sông. Thấm không đồng nghĩa nạp ngay tầng nước ngầm. Chưa tính thiệt hại, chất lượng nước hoặc an toàn công trình; mưa, đất đá, địa hình và vận hành thực tế phức tạp hơn.</p>
   <p>Nguyên lí đối chiếu USGS: <a target="_blank" rel="noreferrer" href="https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins">lưu vực</a>, <a target="_blank" rel="noreferrer" href="https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle">dòng chảy mặt</a>, <a target="_blank" rel="noreferrer" href="https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle">thấm</a>. Các nguồn hỗ trợ nguyên lí, không xác nhận hệ số giả định của GEOEASY. Nội dung còn chờ giáo viên duyệt; dùng cảnh báo hiện tại của cơ quan chức năng khi cần ứng phó thiên tai.</p>
   <div className="ge-terrain-related">{WATER_LESSONS.map(id=><Link key={id} to={waterLessonHref(id)!}>Lớp {getLessonById(id)?.grade} · {getLessonById(id)?.title} ↗</Link>)}</div>
  </section>
 </div>;
}
