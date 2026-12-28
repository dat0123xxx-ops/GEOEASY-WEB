import React,{useCallback,useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {BookOpen,Box,Eye,EyeOff,Layers,Pause,Play,RotateCcw,RotateCw,ScanSearch,SkipBack} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {getLessonById} from '../../utils/curriculum';
import {ModelPractice} from '../modelMotion/ModelPractice';
import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import {Cutaway} from './Cutaway';
import {lessons,phaseInfo} from './learning';
import {lessonUrl,titles,sections,type Geology} from './navigation';
import {clamp,phaseAt,rotate,startView,type Mode} from './geometry';
import '../waterCycle/waterCycle.css';
import './geology.css';

function Studio({kind}:{kind:Geology}){
  const {reducedMotion}=useFeedback();
  const lesson=lessons[kind],karst=kind==='karst';
  const [mode,setMode]=useState<Mode>('block'),[view,turn]=useState(startView);
  const [playing,setPlaying]=useState(!reducedMotion),[failed,setFailed]=useState(false);
  const [alternate,setAlternate]=useState(false),[showLabels,setLabels]=useState(true);
  const [rate,setRate]=useState(1),[ended,setEnded]=useState(false),[phase,setPhase]=useState(0);
  const progress=useRef(reducedMotion?lesson.phases[0].at:0);
  const slider=useRef<HTMLInputElement>(null);
  const panel=useRef<HTMLDivElement>(null);
  const [,refresh]=useState(0);
  const active=phaseInfo(kind,phase,alternate);
  const onError=useCallback(()=>{setFailed(true);setPlaying(false);},[]);
  useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);

  function move(value:number){
    const t=clamp(value);
    progress.current=t;
    if(slider.current)slider.current.value=String(Math.round(t*1000));
    if(phase!==phaseAt(t))setPhase(phaseAt(t));
    if(t===1)setPlaying(false);
    if(ended!==(t===1))setEnded(t===1);
  }
  function seek(value:number){
    setPlaying(false);move(value);refresh(n=>n+1);
    if(mode==='inside'&&value<.5)setMode('block');
  }
  function stopAt(t:number){
    seek(t);
    const el=panel.current;
    if(!el||el.getBoundingClientRect().top>=0)return;
    // On narrow screens the phase buttons sit below the picture.
    if(window.matchMedia('(max-width:1020px)').matches)el.scrollIntoView({block:'start',behavior:'instant'});
  }
  function toggle(){
    if(failed||reducedMotion)return;
    if(ended){move(0);if(mode==='inside')setMode('block');}
    setPlaying(v=>!v);
  }
  function reset(){
    turn(startView);setMode('block');setRate(1);setLabels(true);setAlternate(false);
    seek(reducedMotion?lesson.phases[0].at:0);
  }
  function compare(alt:boolean){
    if(alt===alternate)return;
    setAlternate(alt);
    // Move to an observable result on early changes. Preserve time when comparing later stages.
    seek(progress.current<.61?lesson.phases[2].at:progress.current);
  }
  const canPlay=!reducedMotion&&!failed;
  const status=karst
    ? phase<2?['Nước thấm vào đá vôi','Khe nứt rộng dần'][phase]:alternate?'Chưa có canxit mới':phase===2?'Nhũ dài xuống, măng cao lên':'Nhũ và măng nối thành cột'
    :['Đá mẹ đang phong hóa','Nước mang chất dễ tan đi','Hợp chất sắt, nhôm ít bị rửa trôi',alternate?'Màu đỏ vàng nhạt hơn':'Tầng đất đỏ vàng'][phase];
  return <section className="wc-studio" aria-label={karst?'Thí nghiệm tạo nhũ đá':'Thí nghiệm rửa trôi'}>
    <div className="wc-bar">
      <div className="gl-setting">
        <span>{lesson.setting}</span>
        <div role="group" className="wc-pair" aria-label={lesson.setting}>
          {lesson.choices.map((s,i)=><button key={s} aria-pressed={alternate===!!i} onClick={()=>compare(!!i)}>{s}</button>)}
        </div>
      </div>
      {!failed&&<div role="group" className="wc-pair gl-views" aria-label="Góc nhìn">
        <button aria-pressed={mode==='block'} onClick={()=>setMode('block')}><Box size={17}/>Khối 3D</button>
        <button aria-pressed={mode==='section'} onClick={()=>setMode('section')}><Layers size={17}/>Mặt cắt</button>
        {karst&&<button aria-pressed={mode==='inside'} onClick={()=>{
          if(progress.current<.5)seek(.73);
          setMode('inside');
        }}><ScanSearch size={17}/>Trong hang</button>}
      </div>}
    </div>
    <div className="wc-layout">
      <div className="wc-stage" ref={panel}>
        {failed?<div className="wc-fallback" role="status">
          <h2>{lesson.guide}</h2>
          <p>Thiết bị chưa vẽ được mô hình. Em vẫn có thể chọn từng bước, đọc giải thích và làm câu hỏi bên dưới.</p>
          <button className="ge-button ge-button-quiet" onClick={()=>setFailed(false)}>Thử mở lại</button>
        </div>:<ModelSceneBoundary onError={onError}>
          <Cutaway {...{kind,mode,view,turn,progress,move,toggle,alternate,showLabels,playing,rate,onError}}
            reduced={reducedMotion} description={titles[kind]+'. '+active.title+'. '+active.text}/>
        </ModelSceneBoundary>}
        <div className="gl-status">
          <span>{phase+1} / 4</span><strong>{status}</strong>
        </div>
        <label className="gl-scrub"><span className="sr-only">Tiến trình mô hình</span>
          <input type="range" min={0} max={1000} step={1} ref={slider}
            defaultValue={Math.round(progress.current*1000)} aria-valuetext={status}
            onChange={e=>seek(e.currentTarget.valueAsNumber/1000)}/>
        </label>
        <div className="wc-toolbar">
          <button className="wc-play" disabled={!canPlay} onClick={toggle} aria-pressed={playing}>
            {playing?<Pause size={17}/>:<Play size={17}/>}{playing?'Tạm dừng':ended?'Phát lại':'Phát'}
          </button>
          <button aria-label="Về đầu" title="Về đầu" onClick={()=>seek(0)}><SkipBack size={16}/></button>
          <div className="wc-pair wc-speed" role="group" aria-label="Tốc độ phát">
            {[.5,1,2].map(n=><button key={n} aria-pressed={rate===n} disabled={!canPlay}
              onClick={()=>setRate(n)}>{n===.5?'0,5':n}×</button>)}
          </div>
          {!failed&&<div className="wc-tools">
            {mode==='block'&&<>
              <button aria-label="Xoay trái" title="Xoay trái" disabled={view.yaw<=-.58} onClick={()=>turn(rotate(view.yaw-.16,view.pitch))}><RotateCcw size={17}/></button>
              <button aria-label="Xoay phải" title="Xoay phải" disabled={view.yaw>=.58} onClick={()=>turn(rotate(view.yaw+.16,view.pitch))}><RotateCw size={17}/></button>
              <button onClick={()=>turn(startView)}>Góc ban đầu</button>
            </>}
            <button aria-pressed={showLabels} onClick={()=>setLabels(v=>!v)}>{showLabels?<EyeOff size={16}/>:<Eye size={16}/>}{showLabels?'Ẩn nhãn':'Hiện nhãn'}</button>
          </div>}
        </div>
        <p className="wc-keys" id="gl-keys">
          {mode==='block'&&!failed?'Kéo hình hoặc dùng phím mũi tên để xoay. ':''}
          {reducedMotion?'Đang giảm chuyển động. Chọn từng bước hoặc kéo thanh thời gian để xem.':failed?'Chọn từng bước để đọc.':'Nhấn phím cách khi chọn hình để phát hoặc dừng.'}
        </p>
        <div className="gl-key">
          <span><i/>Nước</span>
          {karst?<><span><i className="gl-lime"/>Đá vôi</span><span><i className="gl-gold"/>Canxit kết tủa</span></>
            :<><span><i className="gl-ion"/>Chất dễ tan</span><span><i className="gl-mineral"/>Hợp chất sắt, nhôm</span><span><i className="gl-dash"/>Ranh giới đá gốc ban đầu</span></>}
        </div>
      </div>
      <aside className="wc-guide" aria-labelledby="gl-guide">
        <h2 id="gl-guide">{lesson.guide}</h2>
        <div className="wc-paths" role="group" aria-label="Dừng và quan sát từng bước">
          {lesson.phases.map((item,i)=><button key={item.name} aria-pressed={phase===i}
            onClick={event=>event.detail===0?seek(item.at):stopAt(item.at)} aria-label={'Dừng ở '+item.name.toLowerCase()}>
              <span>{i+1}</span>{item.name}
          </button>)}
        </div>
        <div className="wc-explain" aria-live="polite" aria-atomic="true">
          <h3>{active.title}</h3><p>{active.text}</p><p className="wc-tip">{active.cue}</p>
        </div>
        <div className="gl-compare">
          <h3>Thử thay đổi</h3>
          <p role="status">{phase<2?(karst?'Khi hang đã có không khí, thử đổi lượng CO₂ thoát khỏi giọt nước để xem điều gì xảy ra.':'Chuyển giữa hai mức nước thấm để so sánh lượng chất dễ tan còn trong đất.') : lesson.answers[alternate?1:0]}</p>
          <button onClick={reset}>Đặt lại thí nghiệm</button>
        </div>
      </aside>
    </div>
  </section>;
}

export default function GeologyPage({kind}:{kind:Geology}){
  const [params]=useSearchParams();
  const back=lessonUrl(kind,params.get('from')??''),lesson=lessons[kind];
  return <div className="wc-page gl-page">
    <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:titles[kind]}]}/>
    <header className="wc-heading">
      <div><h1>{titles[kind]}</h1><p>{lesson.prompt}</p></div>
      {back&&<Link to={back} className="ge-button ge-button-quiet"><BookOpen size={17}/>Trở lại bài đang học</Link>}
    </header>
    <Studio kind={kind}/>
    <p className="wc-note">{lesson.limit}</p>
    <div className="wc-lower">
      <ModelPractice questions={lesson.questions}/>
      <section className="wc-related" aria-labelledby="gl-more">
        <h2 id="gl-more">Bài học liên quan</h2>
        {Object.keys(sections[kind]).map(id=>{
          const item=getLessonById(id)!;
          return <Link to={lessonUrl(kind,id)!} key={id}>
            <small>Lớp {item.grade} · Bài {item.lessonNumber}</small>{item.title}
          </Link>;
        })}
      </section>
    </div>
    <footer className="wc-sources">Nguồn tham khảo
      {lesson.sources.map(([text,url])=><a key={url} href={url} rel="noreferrer" target="_blank">{text}</a>)}
    </footer>
  </div>;
}
