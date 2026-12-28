import React,{useCallback,useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {BookOpen,Box,Eye,EyeOff,Map,Pause,Play,RotateCcw,RotateCw,SkipBack} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {getLessonById} from '../../utils/curriculum';
import {ModelPractice} from '../modelMotion/ModelPractice';
import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import {EROSION_LESSONS,EROSION_TITLE,erosionLessonHref} from './navigation';
import {initialView,orbit} from './geometry';
import {clamp,compare,initial,outcome,questions,stageAt,stages,type Experiment} from './model';
import {Scene} from './Scene';
import {Weathering} from './Weathering';
import '../waterCycle/waterCycle.css';
import './erosion.css';

function Studio(){
  const {reducedMotion}=useFeedback();
  const [experiment,setExperiment]=useState(initial),[previous,setPrevious]=useState<Experiment|null>(null);
  const [map,setMap]=useState(false),[labels,setLabels]=useState(true),[speed,setSpeed]=useState(1);
  const [playing,setPlaying]=useState(!reducedMotion),[failed,setFailed]=useState(false);
  const [view,setView]=useState(initialView);
  const progress=useRef(reducedMotion?stages[0].at:0);
  const timeline=useRef<HTMLInputElement>(null);
  const [stage,setStage]=useState(0),[finished,setFinished]=useState(false);
  const [,redraw]=useState(0);
  const onError=useCallback(()=>{setFailed(true);setPlaying(false);},[]);
  useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);

  function update(value:number){
    const t=clamp(value),phase=stageAt(t);
    progress.current=t;
    if(timeline.current)timeline.current.value=String(Math.round(t*1000));
    if(stage!==phase)setStage(phase);
    if(t>=1)setPlaying(false);
    if(finished!==(t>=1))setFinished(t>=1);
  }
  function seek(value:number){
    setPlaying(false);update(value);redraw(v=>v+1);
  }
  function toggle(){
    if(reducedMotion||failed)return;
    if(finished)update(0);
    setPlaying(p=>!p);
  }
  function change(option:Partial<Experiment>){
    const next={...experiment,...option};
    if(next.flow===experiment.flow&&next.grain===experiment.grain)return;
    setPrevious(experiment);setExperiment(next);seek(1);
  }
  function reset(){
    setPrevious(null);setExperiment(initial);setView(initialView);setMap(false);setLabels(true);setSpeed(1);seek(reducedMotion?stages[0].at:0);
  }
  const active=stages[stage];
  return <section className="wc-studio" aria-label="Thí nghiệm với dòng sông">
    <div className="wc-bar">
      <div className="er-setting"><span>Dòng chảy</span>
        <div className="wc-pair" role="group" aria-label="Dòng chảy">
          <button aria-pressed={experiment.flow==='moderate'} onClick={()=>change({flow:'moderate'})}>Vừa</button>
          <button aria-pressed={experiment.flow==='strong'} onClick={()=>change({flow:'strong'})}>Mạnh</button>
        </div>
      </div>
      <div className="er-setting"><span>Cỡ hạt</span>
        <div className="wc-pair" role="group" aria-label="Cỡ hạt">
          <button aria-pressed={experiment.grain==='coarse'} onClick={()=>change({grain:'coarse'})}>Cát thô</button>
          <button aria-pressed={experiment.grain==='fine'} onClick={()=>change({grain:'fine'})}>Cát mịn</button>
        </div>
      </div>
      {!failed&&<div className="wc-pair er-views" role="group" aria-label="Góc nhìn">
        <button aria-pressed={!map} onClick={()=>setMap(false)}><Box size={17}/>Địa hình 3D</button>
        <button aria-pressed={map} onClick={()=>setMap(true)}><Map size={17}/>Nhìn từ trên</button>
      </div>}
    </div>
    <div className="wc-layout">
      <div className="wc-stage">
        {!failed?<ModelSceneBoundary onError={onError}>
          <Scene {...{experiment,previous,playing,progress,update,view,setView,map,labels,speed,stage,toggle,onError}}
            reduced={reducedMotion} select={i=>seek(stages[i].at)}/>
        </ModelSceneBoundary>:<div role="status" className="wc-fallback">
          <h2>Đường đi của hạt cát</h2>
          <p>Chưa vẽ được địa hình. Em có thể chọn từng quá trình để đọc hoặc đổi cỡ hạt để xem nơi cát lắng.</p>
          <button className="ge-button ge-button-quiet" onClick={()=>setFailed(false)}>Thử mở lại</button>
        </div>}
        <div className="er-readout">
          <span aria-live="polite" aria-atomic="true"><i aria-hidden="true"/>{stage===3?'Cát lắng '+outcome(experiment).place:active.short}</span>
          {previous&&<span><i aria-hidden="true"/>Lần trước {outcome(previous).place}</span>}
        </div>
        <label className="er-scrub">
          <span className="sr-only">Tiến trình của hạt cát</span>
          <input ref={timeline} type="range" min={0} max={1000} step={1} defaultValue={Math.round(progress.current*1000)}
            aria-valuetext={active.name+' · '+active.short} onChange={ev=>seek(ev.currentTarget.valueAsNumber/1000)}/>
        </label>
        <div className="wc-toolbar">
          <button className="wc-play" onClick={toggle} disabled={reducedMotion||failed} aria-pressed={playing}>
            {playing?<Pause size={16}/>:<Play size={16}/>}{playing?'Tạm dừng':finished?'Phát lại':'Phát'}
          </button>
          <button className="er-start" aria-label="Về đầu" title="Về đầu" onClick={()=>seek(0)}><SkipBack size={17}/></button>
          <div className="wc-pair wc-speed" role="group" aria-label="Tốc độ phát">
            {[.5,1,2].map(n=><button key={n} disabled={failed||reducedMotion} aria-pressed={speed===n} onClick={()=>setSpeed(n)}>{n===.5?'0,5':n}×</button>)}
          </div>
          {!failed&&<div className="wc-tools">
            {!map&&<>
              <button aria-label="Xoay trái" title="Xoay trái" disabled={view.yaw<=-.44} onClick={()=>setView(orbit(view.yaw-.14,view.pitch))}><RotateCcw size={17}/></button>
              <button aria-label="Xoay phải" title="Xoay phải" disabled={view.yaw>=.42} onClick={()=>setView(orbit(view.yaw+.14,view.pitch))}><RotateCw size={17}/></button>
              <button onClick={()=>setView(initialView)}>Góc ban đầu</button>
            </>}
            <button aria-pressed={labels} onClick={()=>setLabels(v=>!v)}>{labels?<EyeOff size={16}/>:<Eye size={16}/>}{labels?'Ẩn nhãn':'Hiện nhãn'}</button>
          </div>}
        </div>
        <p id="er-keys" className="wc-keys">
          {reducedMotion?'Đang giảm chuyển động. ':''}
          {map||failed?'':'Kéo địa hình hoặc dùng phím mũi tên để xoay. '}
          {reducedMotion||failed?'Chọn một quá trình hoặc kéo thanh thời gian để xem.':'Nhấn phím cách khi đang chọn cảnh để phát hoặc dừng.'}
        </p>
      </div>
      <aside className="wc-guide" aria-labelledby="er-follow">
        <h2 id="er-follow">Hành trình hạt cát</h2>
        <div className="wc-paths" role="group" aria-label="Chọn quá trình để dừng hình">
          {stages.map((item,i)=><button key={item.name} onClick={()=>seek(item.at)} aria-pressed={i===stage}>
            <span>{i+1}</span>{item.name}
          </button>)}
        </div>
        <div className="wc-explain" aria-live="polite" aria-atomic="true">
          <h3>{active.short}</h3><p>{active.text}</p><p className="wc-tip">{active.cue}</p>
        </div>
        <div className="er-compare">
          <h3>Thử thay đổi</h3>
          <p role="status">{compare(experiment,previous)}</p>
          {previous&&<p className="wc-tip">Nét đứt trắng đánh dấu bãi cát trước khi đổi.</p>}
          <button className="er-reset" onClick={reset}>Đặt lại thí nghiệm</button>
        </div>
      </aside>
    </div>
  </section>;
}

export default function ErosionPage(){
  const [params]=useSearchParams(),back=erosionLessonHref(params.get('from')??'');
  return <div className="wc-page er-page">
    <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:EROSION_TITLE}]}/>
    <header className="wc-heading">
      <div><h1>{EROSION_TITLE}</h1>
        <p>Từ vách đá đến bãi bồi, hạt cát đi qua những đâu? Hãy theo dõi hạt có vòng sáng.</p></div>
      {back&&<Link to={back} className="ge-button ge-button-quiet"><BookOpen size={17}/>Trở lại bài đang học</Link>}
    </header>
    <Studio/>
    <p className="wc-note">Mô hình giả định hai cỡ cát cùng loại khoáng và dòng nước chậm dần. Kích thước, thời gian và nơi cát lắng chỉ để minh họa. Nhiều quá trình có thể diễn ra cùng lúc ở các vị trí khác nhau.</p>
    <Weathering/>
    <div className="wc-lower">
      <ModelPractice questions={questions}/>
      <section className="wc-related" aria-labelledby="er-more">
        <h2 id="er-more">Bài học liên quan</h2>
        {EROSION_LESSONS.map(([id])=>{
          const item=getLessonById(id)!;
          return <Link to={erosionLessonHref(id)!} key={id}>
            <small>Lớp {item.grade}{item.lessonNumber?' · Bài '+item.lessonNumber:''}</small>{item.title}
          </Link>;
        })}
      </section>
    </div>
    <footer className="wc-sources">Đối chiếu bài 7 Địa lí 10, mục 2. Tham khảo{' '}
      <a href="https://www.nps.gov/subjects/erosion/weathering.htm" target="_blank" rel="noreferrer">NPS về phong hóa</a>,{' '}
      <a href="https://www.nps.gov/subjects/erosion/about.htm" target="_blank" rel="noreferrer">bóc mòn và bồi tụ</a> và{' '}
      <a href="https://opentextbc.ca/physicalgeology2ed/chapter/6-1-clastic-sedimentary-rocks/" target="_blank" rel="noreferrer">Physical Geology về vận chuyển trầm tích</a>.
    </footer>
  </div>;
}
