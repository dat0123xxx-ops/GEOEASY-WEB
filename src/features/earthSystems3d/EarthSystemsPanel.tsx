import React,{useCallback,useEffect,useId,useLayoutEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,BookOpen,CheckCircle2,ChevronLeft,ChevronRight,Layers,Maximize2,Minimize2,Pause,Play,RotateCcw,ZoomIn,ZoomOut} from 'lucide-react';
import {BOUNDARY_TYPES,EARTH_LAYERS,EARTH_MODULES,EARTH_SYSTEM_SOURCES,NATURAL_SPHERES,PLATE_LABELS,SPHERE_INTERACTIONS} from '../../content/earthSystems';
import {EarthModuleId,SphereId,BoundaryKind,TectonicScenarioId} from '../../types/earthSystems';
import {getTectonicScenario} from '../../content/tectonicProcesses';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {EarthScene,EarthSceneHandle} from './EarthScene';
import {EarthSceneState} from './sceneBuilders';
import {useEarthSession} from './useEarthSession';
import {TectonicInspector,TectonicPlayback,TectonicScenarioTabs} from './TectonicSimulation';
import {getWeatherFeatures,getWeatherTopic,WEATHER_TOPICS} from '../../content/atmosphere';
import {WeatherControls,WeatherInspector,WeatherPlayback} from './WeatherLearning';
import {seasonLabel} from '../../utils/atmosphere';
import './earthSystems.css';
import {ModelPlaybackBar} from '../modelMotion/ModelPlaybackBar';

const QUESTIONS={
  structure:{question:'Nhận định nào đúng về man-ti?',options:['Toàn bộ man-ti là một biển magma lỏng.','Man-ti chủ yếu là đá rắn, có thể biến dạng chậm trong thời gian địa chất.','Man-ti là lớp mỏng ngoài cùng của Trái Đất.','Man-ti và nhân ngoài là cùng một lớp.'],answer:1,explanation:'Man-ti chủ yếu là đá rắn. Khả năng biến dạng chậm theo thời gian địa chất không có nghĩa toàn bộ lớp này ở trạng thái lỏng.'},
  spheres:{question:'Ví dụ nào thể hiện sự tương tác giữa các quyển?',options:['Đất hoàn toàn không chứa nước hay không khí.','Sinh vật chỉ tồn tại ở một lớp tách khỏi đất và nước.','Cây hút nước từ đất để sinh trưởng.','Nước biển không trao đổi với không khí.'],answer:2,explanation:'Cây thuộc sinh quyển, sống nhờ nước và điều kiện đất. Đó là sự liên hệ giữa sinh quyển, thủy quyển và thổ nhưỡng quyển.'},
  plates:{question:'Phát biểu nào đúng về một mảng kiến tạo?',options:['Ranh giới mảng luôn trùng đường bờ lục địa.','Mảng có thể gồm cả phần lục địa và phần đại dương.','Các mảng đều chuyển động cùng hướng và cùng tốc độ.','Mảng kiến tạo chỉ là lớp nước trên các đại dương.'],answer:1,explanation:'Mảng là một bộ phận của thạch quyển, có thể gồm phần lục địa và/hoặc đại dương. Ranh giới mảng không đồng nghĩa đường bờ lục địa.'},
};
function EarthCheck({module,scenario,questionOverride}:{module:EarthModuleId;scenario?:TectonicScenarioId;questionOverride?:typeof QUESTIONS['structure']}){
  const defaultQuestion = module === 'atmosphere' ? WEATHER_TOPICS[0].question : QUESTIONS[module];
  const scenarioQuestion = scenario ? getTectonicScenario(scenario)?.question : undefined;
  const question = questionOverride ?? scenarioQuestion ?? defaultQuestion;
  const [answer,setAnswer]=useState<number|null>(null),[checked,setChecked]=useState(false);
  return <section className="ge-earth-check" aria-label="Câu tự kiểm tra mô hình"><div><span className="ge-eyebrow">QUAN SÁT XONG, EM THỬ TRẢ LỜI</span><h3>{question.question}</h3><p>Câu tự luyện GEOEASY · chờ giáo viên duyệt</p></div><div className="ge-earth-answers" role="group" aria-label={question.question}>{question.options.map((option,index)=><button type="button" aria-pressed={answer===index} key={option} className={checked&&index===question.answer?'is-correct':checked&&answer===index?'is-incorrect':''} onClick={()=>{setAnswer(index);setChecked(false);}}><span>{'ABCD'[index]}</span>{option}</button>)}</div><button type="button" className="ge-button ge-button-primary" disabled={answer===null} onClick={()=>setChecked(true)}><CheckCircle2 size={15}/>Kiểm tra câu trả lời</button>{checked&&<p className="ge-earth-check-feedback" role="status"><strong>{answer===question.answer?'Đúng rồi!':'Em xem lại nhé.'}</strong> {question.explanation}</p>}</section>;
}

export function EarthSystemsPanel({module,focus,compact=false,lessonId,afterPractice}:{module:EarthModuleId;focus?:string;compact?:boolean;lessonId?:string;afterPractice?:React.ReactNode}){
  const info=EARTH_MODULES.find(item=>item.id===module)!,{notify,reducedMotion}=useFeedback();
  const {state,setState,reset:resetSession,remembered}=useEarthSession(module,focus,lessonId);
  const [autoRotate,setAutoRotate]=useState(()=>!reducedMotion),[expanded,setExpanded]=useState(false),[resetCount,setResetCount]=useState(0),[placeholderHeight,setPlaceholderHeight]=useState(0),[panelNotice,setPanelNotice]=useState('');
  const [sceneAvailable,setSceneAvailable]=useState(false),[sceneRunning,setSceneRunning]=useState(false),[processRunning,setProcessRunning]=useState(false);
  const motionViewport=useRef<HTMLDivElement>(null);
  const scene=useRef<EarthSceneHandle>(null),panel=useRef<HTMLDialogElement>(null),closeButton=useRef<HTMLButtonElement>(null),pause=useCallback(()=>setAutoRotate(false),[]),titleId=useId();
  const previousView=useRef<{opener:HTMLElement|null;scroll:number}|null>(null);
  const patch=(values:Partial<EarthSceneState>)=>setState(previous=>({...previous,...values}));
  const select=useCallback((id:string)=>{setAutoRotate(false);setState(previous=>{
    if(module==='structure'){const index=EARTH_LAYERS.findIndex(item=>item.id===id);if(index<0)return previous;return {...previous,selected:id,peel:Math.min(index,previous.peel),cutaway:index>0?true:previous.cutaway};}
    if(module==='spheres'){if(!NATURAL_SPHERES.some(item=>item.id===id))return previous;return {...previous,selected:id,spheres:previous.spheres.includes(id as SphereId)?previous.spheres:[...previous.spheres,id as SphereId],interaction:''};}
    if (module === 'atmosphere') {
      if (!getWeatherFeatures(previous.weather.view).some(item => item.id === id)) return previous;
      const thermal = id === 'warm-column' ? 'warm' : id === 'cold-column' ? 'cold' : previous.weather.thermal;
      return { ...previous, weather: { ...previous.weather, feature: id, thermal } };
    }
    if(previous.plateView==='contact')return getTectonicScenario(previous.tectonicScenario)?.features.some(item=>item.id===id)?{...previous,tectonicFeature:id}:previous;
    return PLATE_LABELS.some(item=>item.id===id)?{...previous,selected:id}:previous;
  });},[module]);
  const selectBoundary=useCallback((id:string)=>{if(BOUNDARY_TYPES.some(item=>item.id===id))setState(previous=>({...previous,boundary:id as BoundaryKind}));},[]);
  useEffect(()=>{if(reducedMotion)setAutoRotate(false);},[reducedMotion]);
  useLayoutEffect(()=>{
    if(expanded){const previous=document.body.style.overflow;document.body.style.overflow='hidden';closeButton.current?.focus({preventScroll:true});return()=>{document.body.style.overflow=previous;};}
    const view=previousView.current;
    if(view){window.scrollTo({top:view.scroll,behavior:'instant'});if(view.opener?.isConnected)view.opener.focus({preventScroll:true});previousView.current=null;}
  },[expanded]);
  const closeExpanded=()=>{
    const dialog=panel.current;if(!dialog)return;
    dialog.close();dialog.show();setExpanded(false);setPanelNotice('');
  };
  const toggleExpanded=()=>{
    const dialog=panel.current;if(!dialog)return;
    if(expanded){closeExpanded();return;}
    pause();previousView.current={opener:document.activeElement instanceof HTMLElement?document.activeElement:null,scroll:window.scrollY};setPlaceholderHeight(dialog.getBoundingClientRect().height);
    try{dialog.close();dialog.showModal();setExpanded(true);}catch{if(!dialog.open)dialog.show();previousView.current=null;notify('Trình duyệt chưa mở được chế độ xem rộng. Các điều khiển 3D vẫn dùng được.');}
  };
  const part=module==='structure'?EARTH_LAYERS.find(item=>item.id===state.selected):module==='spheres'?NATURAL_SPHERES.find(item=>item.id===state.selected):null;
  const interaction=SPHERE_INTERACTIONS.find(item=>item.id===state.interaction),boundary=BOUNDARY_TYPES.find(item=>item.id===state.boundary),selectedPlate=PLATE_LABELS.find(item=>item.id===state.selected);
  const isTectonic=module==='plates'&&state.plateView==='contact',tectonic=getTectonicScenario(state.tectonicScenario)!;
  const weatherTopic = module === 'atmosphere' ? getWeatherTopic(state.weather.view)! : undefined;
  const isWeather = !!weatherTopic;
  let modelTag = 'CẢNH QUAN GẦN BỀ MẶT';
  if (module === 'structure') modelTag = state.cutaway ? 'MẶT CẮT MỞ' : 'QUAN SÁT BÊN NGOÀI';
  if (module === 'plates') modelTag = isTectonic ? tectonic.name.toLocaleUpperCase('vi') + ' · MẶT CẮT' : 'ĐỊA CẦU RANH GIỚI MẢNG';
  if (weatherTopic) {
    modelTag = weatherTopic.name.toLocaleUpperCase('vi');
    if (state.weather.view === 'monsoon' || state.weather.view === 'belts') modelTag += ' · ' + seasonLabel(state.weather.season);
  }
  const togglePlayback=()=>{if(reducedMotion||!sceneAvailable)return;if(!autoRotate){if(isTectonic&&state.progress>=1)setState(p=>({...p,progress:0}));if(isWeather&&state.weather.view==='formation'&&state.progress>=1)setState(p=>({...p,progress:0}));if(isWeather&&state.weather.view==='belts'&&state.weather.season>=1)setState(p=>({...p,weather:{...p.weather,season:0}}));}setAutoRotate(v=>!v);};
  const sourceIds = weatherTopic?.sourceIds ?? (isTectonic ? tectonic.sourceIds : info.sourceIds);
  const questionKey = weatherTopic?.id ?? (isTectonic ? state.tectonicScenario : 'general');
  const reset=()=>{resetSession();setAutoRotate(false);setResetCount(value=>value+1);scene.current?.reset();if(expanded)setPanelNotice('Đã khôi phục mô hình và các lựa chọn ban đầu.');else notify('Đã khôi phục mô hình và các lựa chọn ban đầu.');};
  return <div className="ge-earth-panel-shell" style={expanded?{minHeight:placeholderHeight}:undefined}><dialog open aria-labelledby={titleId} aria-modal={expanded?true:undefined} className={`ge-earth-panel ${compact?'is-compact':''} ${expanded?'is-expanded':''} ${isTectonic?'has-tectonic':''} ${isWeather?'has-weather':''}`} ref={panel} onCancel={event=>{event.preventDefault();closeExpanded();}}>
    <div className="ge-earth-panel-heading"><div><span className="ge-eyebrow"><Layers size={14}/>KHÁM PHÁ BẰNG MÔ HÌNH 3D</span><h2 id={titleId}>{info.name}</h2></div><div className="ge-earth-panel-actions"><button type="button" className="ge-button ge-button-quiet" onClick={reset}><RotateCcw size={15}/>Làm lại</button>{expanded&&<button type="button" ref={closeButton} className="ge-button ge-button-primary" aria-label="Đóng chế độ xem rộng" onClick={closeExpanded}><Minimize2 size={15}/>Thu gọn</button>}</div></div>
    {expanded&&<p className="ge-earth-expanded-hint">Nhấn Esc hoặc Thu gọn để trở lại bài học.</p>}
    {panelNotice&&<p className="ge-earth-panel-status" role="status">{panelNotice}</p>}
    <p className="ge-earth-notice">{info.notice}</p>
    {module==='plates'&&<div className="ge-earth-view-switch" role="group" aria-label="Cách quan sát mảng"><button type="button" aria-pressed={state.plateView==='globe'} onClick={()=>patch({plateView:'globe'})}>Địa cầu ranh giới</button><button type="button" aria-pressed={isTectonic} onClick={()=>patch({plateView:'contact',boundary:tectonic.boundary})}><Layers size={15}/>Tạo núi & hệ quả</button></div>}
    {isTectonic&&<TectonicScenarioTabs state={state} onChange={setState}/>}
    {isWeather && <WeatherControls state={state} onChange={setState}/>}
    <ModelPlaybackBar playing={autoRotate} onToggle={togglePlayback} reducedMotion={reducedMotion} available={sceneAvailable} running={isWeather||isTectonic?processRunning:sceneRunning} label={isWeather?'Diễn biến khí áp và gió':isTectonic?'Diễn biến kiến tạo · Tốc độ quy ước':module==='spheres'&&interaction?interaction.name+' · Theo chiều vệt sáng':module==='structure'?'Xoay chậm · Lớp đang chọn sáng dần rồi dịu lại':'Xoay chậm để quan sát mô hình'}/><div className="ge-earth-workspace"><div className="ge-earth-view-column"><div className="ge-earth-view-frame" ref={motionViewport}>
      <div className="ge-earth-model-tag">{modelTag}</div>
      <EarthScene ref={scene} state={state} autoRotate={autoRotate&&!isTectonic&&!isWeather} reducedMotion={reducedMotion} onSelect={select} onBoundary={selectBoundary} onPause={pause} onTogglePlayback={togglePlayback} onAvailabilityChange={setSceneAvailable} onRunningChange={setSceneRunning}/>
      {module==='spheres'&&state.spheres.length===0&&<div className="ge-earth-empty"><p>Em đang ẩn tất cả các thành phần trong cảnh.</p><button type="button" onClick={()=>patch({spheres:NATURAL_SPHERES.map(item=>item.id)})}>Hiện lại các quyển</button></div>}
      <div className="ge-earth-toolbar" role="group" aria-label="Điều khiển mô hình 3D"><button type="button" aria-label="Xoay mô hình sang trái" title="Xoay trái" onClick={()=>scene.current?.rotate(-1)}><ChevronLeft size={18}/></button><button type="button" aria-label="Xoay mô hình sang phải" title="Xoay phải" onClick={()=>scene.current?.rotate(1)}><ChevronRight size={18}/></button><span/><button type="button" aria-label="Phóng to mô hình" title="Phóng to" onClick={()=>scene.current?.zoom(true)}><ZoomIn size={18}/></button><button type="button" aria-label="Thu nhỏ mô hình" title="Thu nhỏ" onClick={()=>scene.current?.zoom(false)}><ZoomOut size={18}/></button><button type="button" aria-label="Góc nhìn ban đầu" title="Góc nhìn ban đầu" onClick={()=>scene.current?.reset()}><RotateCcw size={17}/></button><span/><button type="button" aria-label={autoRotate?'Tạm dừng mô hình':'Phát tiếp mô hình'} aria-pressed={autoRotate} title={reducedMotion?'Đang giảm chuyển động':autoRotate?'Tạm dừng':'Phát tiếp'} disabled={reducedMotion||!sceneAvailable} onClick={togglePlayback}>{autoRotate?<Pause size={17}/>:<Play size={17}/>}</button><button type="button" aria-label={expanded?'Thu gọn vùng quan sát':'Mở rộng vùng quan sát'} title={expanded?'Thu gọn':'Xem rộng'} aria-pressed={expanded} onClick={toggleExpanded}>{expanded?<Minimize2 size={17}/>:<Maximize2 size={17}/>}</button></div>
    </div><p className="ge-earth-keyboard-note">Kéo để xoay, chụm để thu phóng. Em cũng có thể chọn bằng chú giải, dùng phím mũi tên để xoay, +/− để thu phóng và Home để về góc nhìn đầu.{reducedMotion?' Chế độ giảm chuyển động đang bật.':''}</p>{remembered&&<p className="ge-earth-session-note">Lựa chọn quan sát được nhớ trong phiên học này.</p>}
    {module==='structure'&&<div className="ge-earth-under-controls"><label className="ge-earth-switch"><input type="checkbox" checked={state.cutaway} onChange={event=>patch({cutaway:event.target.checked})}/>Mở mặt cắt</label><label>Bóc lớp để quan sát<select value={state.peel} onChange={event=>{const peel=Number(event.target.value);patch({peel,selected:EARTH_LAYERS[peel].id});}}><option value="0">Đủ các lớp</option><option value="1">Ẩn lớp vỏ</option><option value="2">Chỉ còn phần nhân</option><option value="3">Chỉ nhân trong</option></select></label></div>}
    {module==='spheres'&&<div className="ge-earth-interactions"><h3>Thử một mối liên hệ</h3><div role="group" aria-label="Tương tác giữa các quyển">{SPHERE_INTERACTIONS.map(item=><button type="button" key={item.id} aria-pressed={state.interaction===item.id} onClick={()=>patch({interaction:state.interaction===item.id?'':item.id,spheres:Array.from(new Set([...state.spheres,item.from,item.to]))})}>{item.name}<ArrowRight size={13}/></button>)}</div>{interaction&&<p role="status">{interaction.text}</p>}</div>}
    {isTectonic&&<TectonicPlayback key={resetCount} state={state} onChange={setState} reducedMotion={reducedMotion} playing={autoRotate} onPlayingChange={setAutoRotate} viewport={motionViewport} enabled={sceneAvailable} onRunningChange={setProcessRunning}/>}
    {isWeather && <WeatherPlayback key={resetCount} previewWind={progress=>scene.current?.previewWind?.(progress)} state={state} onChange={setState} reducedMotion={reducedMotion} playing={autoRotate} onPlayingChange={setAutoRotate} viewport={motionViewport} enabled={sceneAvailable} onRunningChange={setProcessRunning}/>}
    </div>
    <aside className={`ge-earth-inspector ${isTectonic?'is-tectonic-inspector':''} ${isWeather?'is-weather-inspector':''}`} aria-label="Chú giải và nội dung mô hình">
      {isWeather && <WeatherInspector state={state} onSelect={select}/>}
      {module==='structure'&&<><h3>Từ ngoài vào trong</h3><div className="ge-earth-part-list" role="group" aria-label="Các lớp Trái Đất">{EARTH_LAYERS.map((item,index)=><button type="button" key={item.id} aria-pressed={state.selected===item.id} onClick={()=>select(item.id)}><span className="ge-earth-part-number" style={{background:item.color}}>{index+1}</span><span><strong>{item.name}</strong><small>{item.short}</small></span></button>)}</div><p className="ge-earth-inspector-note">SGK chia ba lớp chính: <b>vỏ → man-ti → nhân</b>. Mô hình tách phần nhân thành nhân ngoài và nhân trong để em quan sát.</p></>}
      {module==='spheres'&&<><h3>Chọn quyển để tìm hiểu</h3><div className="ge-earth-part-list ge-earth-sphere-list">{NATURAL_SPHERES.map((item,index)=><div key={item.id}><button type="button" aria-pressed={state.selected===item.id} onClick={()=>select(item.id)}><span className="ge-earth-part-number" style={{background:item.color}}>{index+1}</span><strong>{item.name}</strong></button><input type="checkbox" aria-label={`Hiện ${item.name.toLowerCase()}`} checked={state.spheres.includes(item.id)} onChange={event=>patch({spheres:event.target.checked?[...state.spheres,item.id]:state.spheres.filter(id=>id!==item.id),interaction:''})}/></div>)}</div><p className="ge-earth-inspector-note">Dấu chọn giúp ẩn/hiện thành phần. Không khí, nước, đất và sinh vật cùng tồn tại và tác động lẫn nhau.</p></>}
      {isTectonic?<TectonicInspector state={state} onSelect={select}/>:module==='plates'&&<><h3>Đọc chú giải ranh giới</h3><div className="ge-earth-boundary-list" role="group" aria-label="Kiểu ranh giới mảng"><button type="button" aria-pressed={state.boundary==='all'} onClick={()=>patch({boundary:'all'})}><span className="ge-earth-all-symbol"/>Tất cả ranh giới</button>{BOUNDARY_TYPES.map(item=><button type="button" key={item.id} aria-pressed={state.boundary===item.id} onClick={()=>patch({boundary:item.id})}><i style={{background:item.color}}/>{item.name}</button>)}</div><label className="ge-earth-plate-select">Tìm một mảng<select value={state.selected} onChange={event=>patch({selected:event.target.value})}><option value="">Nhìn tổng thể</option>{PLATE_LABELS.map(plate=><option key={plate.id} value={plate.id}>Mảng {plate.name}</option>)}</select></label><p className="ge-earth-inspector-note">Chọn tên mảng để làm sáng các đoạn ranh giới liên quan. Đường bờ đất liền giúp em đối chiếu vị trí.</p></>}
      {!isTectonic&&!isWeather&&<div className="ge-earth-part-detail" role="status">{part?<><span className="ge-eyebrow">{module==='spheres'&&!state.spheres.includes(state.selected as SphereId)?'THÀNH PHẦN ĐANG ẨN':'EM ĐANG QUAN SÁT'}</span><h3>{part.name}</h3><p>{part.detail}</p><div><BookOpen size={16}/><p>{part.remember}</p></div></>:<><span className="ge-eyebrow">RANH GIỚI TRÊN ĐỊA CẦU</span><h3>{boundary?.name??(selectedPlate?`Mảng ${selectedPlate.name}`:'Mảng và ranh giới')}</h3><p>{boundary?.text??'Mảng là các phần của thạch quyển, có thể gồm lục địa và/hoặc đại dương. Hãy xoay địa cầu để tìm ranh giới dưới đại dương.'}</p><div><BookOpen size={16}/><p>SGK lớp 6 thường gộp mảng Ấn Độ–Ô-xtrây-li-a. Bộ dữ liệu này thể hiện chi tiết hơn và tách các mảng đó.</p></div></>}</div>}
    </aside></div>
    {isTectonic&&<p className="ge-tectonic-common-note">Mặt cắt phóng đại phần gần bề mặt. Mảng gồm cả vỏ và phần trên cùng cứng của man-ti. Động đất có thể xảy ra ở cả ba kiểu ranh giới; các cảnh không dùng dự báo.</p>}
    <EarthCheck key={`${resetCount}-${questionKey}`} module={module} scenario={isTectonic?state.tectonicScenario:undefined} questionOverride={weatherTopic?.question}/>
    {afterPractice&&<div onClickCapture={event=>{if(expanded&&event.target instanceof Element&&event.target.closest('a[href]'))closeExpanded();}}>{afterPractice}</div>}
    <details className="ge-earth-sources"><summary>Nguồn kiến thức và dữ liệu mô hình</summary><p>Ảnh bề mặt Trái Đất: Earth — Akshat (CC BY 4.0), trích từ mô hình GLB hiện có; mây trong ảnh không phải thời tiết trực tiếp. <a href="/assets/geoeasy/3d/NOTICE.txt" target="_blank" rel="noreferrer" className="underline">Nguồn ảnh và bản quyền</a>. Chất liệu và viền ánh sáng là hiệu ứng minh họa, không thể hiện độ dày hoặc thành phần đo được.</p><p>{isWeather?'GEOEASY dựng sơ đồ theo tài liệu khí tượng chính thức. Màu sắc, vị trí và chuyển động được quy ước để quan sát. Địa cầu sử dụng đường bờ Natural Earth 1:110 triệu.':isTectonic?'Mô phỏng GEOEASY biên soạn từ tài liệu NPS và USGS để hỗ trợ bài học. Thứ tự các bước và kích thước được rút gọn, không quy đổi thành thời gian địa chất.':'Hình học và màu là quy ước phục vụ quan sát. Nội dung liên hệ bài học Kết nối tri thức.'}</p><ul>{EARTH_SYSTEM_SOURCES.filter(source=>sourceIds.includes(source.id)).map(source=><li key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.title}<ArrowRight size={12}/></a></li>)}</ul>{module==='plates'&&!isTectonic&&<p>Dữ liệu ranh giới đầy đủ theo truy vấn lớp Plates của USGS: 1.175 đoạn, lấy ngày 08/11/2026; không gồm lớp vi mảng riêng. Đường bờ khái quát: Natural Earth 1:110 triệu. Việc phân loại ranh giới được giữ theo nguồn.</p>}</details>
    <p className="ge-earth-review-status">Mô hình và câu tự luyện GEOEASY · chờ giáo viên duyệt</p>
  </dialog></div>;
}
