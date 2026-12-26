import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import React,{lazy,Suspense,useEffect,useMemo,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {getLessonById} from '../../utils/curriculum';
import {TERRAIN_DATASETS,TERRAIN_LESSONS,terrainById,terrainBounds,terrainNodes,terrainNode,terrainContours,terrainRoute,terrainLessonHref,terrainColor,formatTerrainNumber as fmt} from './terrainGeometry';
import {TerrainMap,TerrainProfiles} from './TerrainDiagrams';
import {TerrainInvestigation} from './TerrainInvestigation';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {useAnimationClock} from '../modelMotion/useAnimationClock';
import {ModelPlaybackBar} from '../modelMotion/ModelPlaybackBar';
import './terrainLearning.css';

const loadTerrainScene=()=>import('./TerrainScene').then(m=>({default:m.TerrainScene}));
export function TerrainLearningPage(){
 const [TerrainScene,setTerrainScene]=useState(()=>lazy(loadTerrainScene));
 const {reducedMotion}=useFeedback(),[playing,setPlaying]=useState(()=>!reducedMotion),[sceneReady,setSceneReady]=useState(false),viewport=useRef<HTMLElement>(null),frame=useRef<(seconds:number)=>void>(()=>{});
 const [params]=useSearchParams(),back=terrainLessonHref(params.get('from')??'');
 const [dataId,setDataId]=useState('hill'),[interval,setInterval]=useState(100),[exaggeration,setExaggeration]=useState(1),[showContours,setShowContours]=useState(true);
 const [aIndex,setAIndex]=useState(21),[bIndex,setBIndex]=useState(27),[view,setView]=useState<'3d'|'map'>('3d'),[error,setError]=useState(false);
 const clock=useAnimationClock({playing,reducedMotion,target:viewport,enabled:view!=='3d'?aIndex!==bIndex:sceneReady&&!error,onFrame:view==='3d'?seconds=>frame.current(seconds):undefined});
 useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);
 const data=terrainById(dataId),bounds=terrainBounds(data),nodes=useMemo(()=>terrainNodes(data),[data]);
 const a=terrainNode(data,aIndex),b=terrainNode(data,bIndex),different=aIndex!==bIndex;
 const contours=useMemo(()=>terrainContours(data,interval),[data,interval]);
 const routes=useMemo(()=>[terrainRoute(data,'direct',terrainNode(data,aIndex),terrainNode(data,bIndex)),terrainRoute(data,'rim',terrainNode(data,aIndex),terrainNode(data,bIndex))],[data,aIndex,bIndex]);
 const pick=(slot:'A'|'B',value:string)=>{const index=Number(value),safe=Number.isInteger(index)&&index>=0&&index<nodes.length?index:0;(slot==='A'?setAIndex:setBIndex)(safe);};
 const selectData=(id:string)=>{const next=terrainById(id);setDataId(next.id);setAIndex(Math.floor(next.heights.length/2)*next.heights[0].length);setBIndex(Math.floor(next.heights.length/2)*next.heights[0].length+next.heights[0].length-1);};
 const reset=()=>{selectData('hill');setInterval(100);setExaggeration(1);setShowContours(true);};
 const failScene=()=>{setSceneReady(false);setError(true);setView('map');};
 return <div className="ge-terrain-page">
  <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:'Địa hình, đồng mức và lát cắt'}]}/>
  <header className="ge-terrain-header"><span className="ge-eyebrow">GEOEASY · ĐỌC ĐỊA HÌNH BẰNG DỮ KIỆN</span><h1>Một địa hình.<br/>Nhiều cách để hiểu.</h1><p>Xoay bề mặt, nhìn đường đồng mức, rồi đọc lát cắt. So hai tuyến cùng điểm đầu–cuối và giải thích lựa chọn bằng số liệu.</p><div className="ge-terrain-actions">{back&&<Link className="ge-button ge-button-primary" to={back}>← Trở lại bài đang học</Link>}<Link className="ge-button ge-button-quiet" to="/thu-vien-3d">Thư viện 3D</Link></div></header>
  <div className="ge-terrain-layout">
   <section className="ge-terrain-card ge-terrain-controls" aria-labelledby="terrain-controls-heading"><h2 id="terrain-controls-heading">Chọn cách quan sát</h2>
    <label htmlFor="terrain-dataset">Mẫu địa hình giả định</label><select id="terrain-dataset" value={data.id} onChange={e=>selectData(e.target.value)}>{TERRAIN_DATASETS.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select><p className="ge-terrain-note">{data.description}</p>
    <label className="ge-terrain-check"><input type="checkbox" checked={showContours} onChange={e=>setShowContours(e.target.checked)}/> Hiện đường đồng mức</label>
    <label htmlFor="terrain-interval">Khoảng cao đều</label><select id="terrain-interval" value={interval} onChange={e=>setInterval([50,100,200].includes(Number(e.target.value))?Number(e.target.value):100)}>{[50,100,200].map(n=><option key={n} value={n}>{n} m</option>)}</select>
    <label htmlFor="terrain-exaggeration">Phóng đại chiều cao 3D: <output>{exaggeration}×</output></label><input id="terrain-exaggeration" type="range" min="1" max="3" step="0.5" value={exaggeration} onChange={e=>setExaggeration(Math.max(1,Math.min(3,Number(e.target.value)||1)))}/>
    <p className="ge-terrain-note">Chỉ thay cách vẽ chiều cao. Cao độ, cự li và độ dốc trong bảng giữ theo dữ liệu gốc; không đo góc dốc từ hình phóng đại.</p>
    {([['A',aIndex],['B',bIndex]] as const).map(([slot,index])=><React.Fragment key={slot}><label htmlFor={`terrain-point-${slot}`}>Điểm {slot}</label><select id={`terrain-point-${slot}`} value={index} onChange={e=>pick(slot,e.target.value)}>{nodes.map((p,i)=><option key={i} value={i}>X {p.x} m · Y {p.y} m · cao {fmt(p.height)} m</option>)}</select></React.Fragment>)}
    <div className="ge-terrain-actions"><button type="button" className="ge-button ge-button-quiet" onClick={()=>selectData(data.id)}>Tuyến qua giữa mẫu</button><button type="button" className="ge-button ge-button-quiet" onClick={reset}>Đặt lại</button></div>
    <p className="ge-terrain-note">Các mốc nằm trên lưới cách nhau {data.spacing} m. X hướng đông, Y hướng bắc theo quy ước của mẫu; không là tọa độ địa lí thực.</p>
   </section>
   <section ref={viewport} className="ge-terrain-card" aria-labelledby="terrain-view-heading"><h2 id="terrain-view-heading">Bề mặt và đường đồng mức</h2>
    <ModelPlaybackBar playing={playing} onToggle={()=>{if(!reducedMotion)setPlaying(v=>!v);}} reducedMotion={reducedMotion} running={clock.running} available={view!=='3d'?different:sceneReady&&!error} unavailableMessage={view!=='3d'?'Hai điểm đang trùng nhau.':undefined} label={different?'Theo hai tuyến từ A đến B':'A và B trùng nhau · Chọn mốc khác để xem tuyến'}/>
    <div className="ge-terrain-actions" role="group" aria-label="Cách xem địa hình"><button type="button" className="ge-button ge-button-quiet" aria-pressed={view==='3d'} onClick={()=>{if(view!=='3d'||error)setSceneReady(false);if(error)setTerrainScene(()=>lazy(loadTerrainScene));setError(false);setView('3d');}}>Không gian 3D</button><button type="button" className="ge-button ge-button-quiet" aria-pressed={view==='map'} onClick={()=>{setSceneReady(false);setView('map');}}>Bản đồ 2D</button></div>
    {view==='3d'?<ModelSceneBoundary onError={failScene}><Suspense fallback={<p role="status">Đang mở địa hình…</p>}><TerrainScene data={data} contours={contours} routes={routes} exaggeration={exaggeration} showContours={showContours} frameRef={frame} orbit onPause={()=>setPlaying(false)} onToggle={()=>{if(!reducedMotion)setPlaying(v=>!v);}} onError={failScene} onReady={setSceneReady}/></Suspense></ModelSceneBoundary>:<div className="ge-terrain-scroll" role="region" tabIndex={0} data-flow={clock.running?'play':'hold'} onKeyDown={e=>{if(e.code==='Space'&&!reducedMotion){e.preventDefault();if(!e.repeat)setPlaying(v=>!v);}}} aria-label="Bản đồ địa hình 2D"><TerrainMap data={data} contours={contours} routes={routes} a={a} b={b} showContours={showContours}/></div>}
    {error&&<p role="status">Chưa mở được 3D. Bản đồ, lát cắt và bảng vẫn dùng được; chọn Không gian 3D để thử lại.</p>}
    <p className="ge-terrain-note">Nét liền: tuyến thẳng · nét đứt: tuyến qua rìa phía nam · chấm đen: A, chấm nâu: B. {different&&'Vệt xanh ngọc theo tuyến thẳng, vệt cam theo tuyến qua rìa. Hai vệt minh họa hướng đi, không dùng để so thời gian. '}Đồng mức được cắt từ cùng các tam giác tạo bề mặt.</p>
    <div className="ge-terrain-legend" aria-label="Màu cao độ">{[100,200,300,400,500,600].map(h=><span key={h}><i style={{background:terrainColor(h)}} aria-hidden="true"/>{h} m</span>)}</div>
    <p className="ge-terrain-note">Mặt phẳng cùng cao độ không có một đường đồng mức duy nhất nên không vẽ đường giả. Sơ đồ và bảng rộng có thể cuộn ngang.</p>
   </section>
  </div>
  <section className="ge-terrain-card" aria-labelledby="terrain-comparison-heading"><span className="ge-eyebrow">CÙNG A–B · HAI CÁCH ĐI</span><h2 id="terrain-comparison-heading">Đọc lát cắt trước khi chọn tuyến</h2>
   {!different?<p role="status">A và B đang trùng nhau. Em hãy chọn hai mốc khác nhau để so tuyến.</p>:<>
    <div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label="Lát cắt hai tuyến"><TerrainProfiles data={data} routes={routes}/></div>
    <p className="ge-terrain-note">Hai trục dùng thang riêng: ngang là cự li ngang tích lũy dọc từng tuyến (m), đứng là cao độ (m). Lát cắt chỉ mô tả tuyến đã chọn, không đại diện toàn khu vực.</p>
    <div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label="Bảng so sánh hai tuyến"><table><caption>Số đo từ dữ liệu gốc · không theo mức phóng đại 3D</caption><thead><tr><th scope="col">Tuyến</th><th scope="col">Cự li ngang (m)</th><th scope="col">Dài trên bề mặt (m)</th><th scope="col">Tổng đi lên (m)</th><th scope="col">Dốc lớn nhất (%)</th></tr></thead><tbody>{routes.map(route=><tr key={route.id}><th scope="row">{route.label}</th><td>{fmt(route.horizontalLength)}</td><td>{fmt(route.surfaceLength)}</td><td>{fmt(route.ascent)}</td><td>{fmt(route.maxGrade)}</td></tr>)}</tbody></table></div>
    <p className="ge-terrain-note">Dốc từng đoạn = |chênh cao| ÷ cự li ngang × 100%. Bảng lấy giá trị lớn nhất; dài trên bề mặt cộng các đoạn nghiêng, khác cự li ngang. Các số hiển thị làm tròn tối đa một chữ số thập phân; đây không phải thời gian đi hoặc đánh giá an toàn.</p>
    {routes.map(route=><details key={route.id}><summary>Dữ liệu lát cắt · {route.label}</summary><div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label={`Dữ liệu ${route.label}`}><table><caption>Các điểm đổi tam giác hoặc hướng tuyến, cùng dữ liệu bề mặt</caption><thead><tr><th scope="col">Cự li tích lũy (m)</th><th scope="col">X (m)</th><th scope="col">Y (m)</th><th scope="col">Cao độ (m)</th></tr></thead><tbody>{route.samples.map((p,i)=><tr key={i}><td>{fmt(p.distance)}</td><td>{fmt(p.x)}</td><td>{fmt(p.y)}</td><td>{fmt(p.height)}</td></tr>)}</tbody></table></div></details>)}
   </>}
  </section>
  {different&&<TerrainInvestigation key={`${data.id}:${aIndex}:${bIndex}`} routes={routes}/>}
  <section className="ge-terrain-card" aria-labelledby="terrain-source-heading"><h2 id="terrain-source-heading">Dữ liệu và giới hạn để tự kiểm</h2><p>Mẫu {bounds.width} × {bounds.depth} m có cao độ {fmt(bounds.min)}–{fmt(bounds.max)} m theo mốc giả định. Bề mặt ghép tam giác tuyến tính; bản đồ, đồng mức, lát cắt và bảng đều lấy từ lưới này.</p>
   <details><summary>Xem bảng cao độ nguồn (m)</summary><div className="ge-terrain-scroll" role="region" tabIndex={0} aria-label="Lưới cao độ nguồn"><table><caption>Hàng Y tăng về bắc · cột X tăng về đông · đơn vị mét</caption><thead><tr><th scope="col">Y / X</th>{data.heights[0].map((_,c)=><th key={c} scope="col">{c*data.spacing}</th>)}</tr></thead><tbody>{[...data.heights].map((_,i)=>data.heights.length-1-i).map(row=><tr key={row}><th scope="row">{row*data.spacing}</th>{data.heights[row].map((h,c)=><td key={c}>{fmt(h)}</td>)}</tr>)}</tbody></table></div></details>
   <p>Nguyên lí bản đồ đối chiếu <a href="https://www.usgs.gov/faqs/what-a-topographic-map" target="_blank" rel="noreferrer">USGS — What is a topographic map?</a>. Dữ liệu do GEOEASY đặt để học, không thuộc địa điểm thật và không dùng để tìm đường. Không suy toàn bộ châu Á hay Việt Nam từ mẫu này; nội dung còn chờ giáo viên duyệt.</p>
   <div className="ge-terrain-related">{TERRAIN_LESSONS.map(id=><Link key={id} to={terrainLessonHref(id)!}>{getLessonById(id)?.title} ↗</Link>)}</div>
  </section>
 </div>;
}
