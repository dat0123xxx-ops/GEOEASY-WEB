import React,{useCallback,useEffect,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {BookOpen,Box,Check,CloudRain,Droplets,Eye,EyeOff,Layers,Pause,Play,RotateCcw,RotateCw,Sun,TreePine,Waves,Wind} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {getLessonById} from '../../utils/curriculum';
import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import {CYCLE_LESSONS,cycleLessonHref} from './cycleNavigation';
import {DEFAULT_VIEW,orbit} from './cycleGeometry';
import {processes,questions,routes,scenarios,type Loop,type Process} from './cycleModel';
import {CycleScene} from './CycleScene';
import './waterCycle.css';

const symbols={
  evaporation:Sun,wind:Wind,condensation:Droplets,rain:CloudRain,seaRain:CloudRain,
  runoff:Waves,aquifer:Layers,plants:TreePine,
};
function Practice(){
  const [index,setIndex]=useState(0),[answer,setAnswer]=useState<number|null>(null);
  const item=questions[index],correct=answer===item.answer;
  return <section className="wc-quiz" aria-labelledby="wc-quiz-title">
    <div className="wc-section-title"><h2 id="wc-quiz-title">Tự kiểm tra</h2><span>Câu {index+1} / {questions.length}</span></div>
    <h3>{item.prompt}</h3>
    <div className="wc-answers" role="group" aria-label="Chọn một đáp án">
      {item.choices.map((choice,i)=><button type="button" key={choice} aria-pressed={answer===i}
        className={answer===i?(correct?'is-correct':'is-retry'):''} onClick={()=>setAnswer(i)}>
        <b>{'ABCD'[i]}</b>{choice}
      </button>)}
    </div>
    {answer!==null&&<p role="status" className={correct?'is-correct':'is-retry'}>
      <strong>{correct?'Chính xác! ':'Thử lại nhé. '}</strong>{correct?item.why:item.hint}
    </p>}
    {correct&&<button type="button" className="ge-button ge-button-primary" onClick={()=>{setIndex((index+1)%questions.length);setAnswer(null);}}>
      {index===questions.length-1?'Luyện lại':'Câu tiếp theo'}
    </button>}
  </section>;
}
export default function WaterCyclePage(){
  const {reducedMotion}=useFeedback();
  const [params]=useSearchParams(),back=cycleLessonHref(params.get('from')??'');
  const [loop,setLoop]=useState<Loop>('large'),[selected,setSelected]=useState<Process|null>(null);
  const [flat,setFlat]=useState(false),[labels,setLabels]=useState(true),[playing,setPlaying]=useState(!reducedMotion);
  const [angle,setAngle]=useState(DEFAULT_VIEW),[speed,setSpeed]=useState(1),[failed,setFailed]=useState(false);
  const onError=useCallback(()=>{setFailed(true);setPlaying(false);},[]);
  const reset=()=>setAngle(DEFAULT_VIEW);
  const toggle=()=>{if(!reducedMotion&&!failed)setPlaying(v=>!v);};
  const choose=(id:Process)=>setSelected(old=>old===id?null:id);
  const mode=(id:Loop)=>{setLoop(id);setSelected(null);};
  useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);
  const title=scenarios[loop].title,details=selected?processes[selected]:null;
  const hint=details?.look;
  return <div className="wc-page">
    <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:'Vòng tuần hoàn của nước'}]}/>
    <header className="wc-heading">
      <div><h1>Vòng tuần hoàn của nước</h1><p>Một giọt nước rời mặt biển có thể trở về bằng những con đường nào?</p></div>
      {back&&<Link to={back} className="ge-button ge-button-quiet"><BookOpen size={17} aria-hidden="true"/>Trở lại bài đang học</Link>}
    </header>
    <section className="wc-studio" aria-label="Quan sát vòng tuần hoàn của nước">
      <div className="wc-bar">
        <div className="wc-pair wc-modes" role="group" aria-label="Phạm vi tuần hoàn">
          {(['large','small'] as const).map(id=><button type="button" key={id} aria-pressed={loop===id} onClick={()=>mode(id)}>
            {scenarios[id].title}
          </button>)}
        </div>
        {!failed&&<div className="wc-pair wc-views" role="group" aria-label="Góc quan sát">
          <button type="button" aria-pressed={!flat} onClick={()=>setFlat(false)}><Box size={17} aria-hidden="true"/>Mô hình 3D</button>
          <button type="button" aria-pressed={flat} onClick={()=>setFlat(true)}><Layers size={17} aria-hidden="true"/>Sơ đồ 2D</button>
        </div>}
      </div>
      <div className="wc-layout">
        <div className="wc-stage">
          {!failed?<ModelSceneBoundary onError={onError}>
            <CycleScene {...{loop,selected,flat,labels,playing,speed,angle,setAngle,choose,toggle,reset,onError}} reduced={reducedMotion}/>
          </ModelSceneBoundary>:<div className="wc-fallback" role="status">
            <h2>{title}</h2><p>{scenarios[loop].hint}</p>
            <p>Chưa vẽ được cảnh. Em vẫn có thể chọn từng quá trình để đọc lời giải thích.</p>
            <button type="button" className="ge-button ge-button-quiet" onClick={()=>{reset();setFailed(false);}}>Thử mở lại mô hình</button>
          </div>}
          {!failed&&<>
            <div className="wc-toolbar">
              <button type="button" className="wc-play" aria-pressed={playing&&!reducedMotion} disabled={reducedMotion} onClick={toggle}>
                {playing&&!reducedMotion?<Pause size={17} aria-hidden="true"/>:<Play size={17} aria-hidden="true"/>}
                {playing&&!reducedMotion?'Tạm dừng':'Phát'}
              </button>
              <div className="wc-pair wc-speed" role="group" aria-label="Tốc độ phát">
                {[.5,1,2].map(n=><button type="button" key={n} disabled={reducedMotion} aria-pressed={speed===n} onClick={()=>setSpeed(n)}>
                  {n===.5?'0,5':n}×
                </button>)}
              </div>
              <div className="wc-tools">
                {!flat&&<>
                  <button type="button" title="Xoay trái" aria-label="Xoay trái" disabled={angle.yaw<=-.54} onClick={()=>setAngle(orbit(angle.yaw-.15,angle.pitch))}><RotateCcw size={18}/></button>
                  <button type="button" title="Xoay phải" aria-label="Xoay phải" disabled={angle.yaw>=.54} onClick={()=>setAngle(orbit(angle.yaw+.15,angle.pitch))}><RotateCw size={18}/></button>
                  <button type="button" onClick={reset}>Góc ban đầu</button>
                </>}
                <button type="button" aria-pressed={labels} onClick={()=>setLabels(v=>!v)}>{labels?<EyeOff size={17}/>:<Eye size={17}/>}{labels?'Ẩn nhãn':'Hiện nhãn'}</button>
              </div>
            </div>
            <p id="wc-keys" className="wc-keys">{!flat&&'Kéo cảnh hoặc dùng phím mũi tên để xoay. '}{reducedMotion?'Chế độ giảm chuyển động đang bật. Chọn từng nhãn để quan sát.':'Khi chọn khung hình, nhấn phím cách để phát hoặc tạm dừng.'}</p>
          </>}
        </div>
        <aside className="wc-guide" aria-labelledby="wc-observe">
          <h2 id="wc-observe">Đường đi của nước</h2>
          <div className="wc-paths" role="group" aria-label="Chọn quá trình để làm nổi bật">
            {routes[loop].map((id,i)=>{
              const Icon=symbols[id];
              return <button type="button" key={id} aria-pressed={selected===id} onClick={()=>choose(id)}>
                <span>{i+1}</span><Icon size={17} aria-hidden="true"/>{processes[id].label}
                {selected===id&&<Check size={15} className="wc-tick" aria-hidden="true"/>}
              </button>;
            })}
          </div>
          <div className="wc-explain" aria-live="polite" aria-atomic="true">
            <h3>{details?.label??title}</h3>
            <p>{details?.text??scenarios[loop].hint}</p>
            <p className="wc-tip">{hint??(loop==='large'?'Chọn một nhãn để theo dõi riêng từng nhánh. Ba nhánh cuối có thể diễn ra đồng thời.':'Đổi sang vòng lớn để so sánh nơi mưa rơi.')}</p>
          </div>
          {details&&<button type="button" className="wc-all" onClick={()=>setSelected(null)}>Xem toàn bộ vòng</button>}
        </aside>
      </div>
    </section>
    <p className="wc-note">Các số dùng để đối chiếu nhãn. Nước tuần hoàn liên tục và có thể đi theo nhiều đường. Địa hình, màu vệt và tốc độ chỉ để minh họa. Hơi nước trong thực tế không nhìn thấy được.</p>
    <div className="wc-lower">
      <Practice/>
      <section className="wc-related" aria-labelledby="wc-more">
        <h2 id="wc-more">Bài học liên quan</h2>
        {CYCLE_LESSONS.map(([id])=>{
          const item=getLessonById(id)!;
          return <Link to={cycleLessonHref(id)!} key={id}><small>Lớp {item.grade} · Bài {item.lessonNumber}</small>{item.title}</Link>;
        })}
        <Link className="ge-button ge-button-quiet" to="/mo-hinh-3d/luu-vuc">Thử mô hình lưu vực và cân bằng nước</Link>
      </section>
    </div>
    <footer className="wc-sources">Tham khảo <a href="https://www.usgs.gov/special-topics/water-science-school/science/water-cycle" target="_blank" rel="noopener noreferrer">USGS • Water Cycle (mở thẻ mới)</a> và nội dung bài 19 lớp 6, bài 11 lớp 10 trên GEOEASY.</footer>
  </div>;
}
