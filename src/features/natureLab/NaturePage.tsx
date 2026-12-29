import React,{useCallback,useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {BookOpen,Box,Eye,EyeOff,Layers,Pause,Play,RotateCcw,RotateCw,SkipBack} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {getLessonById} from '../../utils/curriculum';
import {ModelPractice} from '../modelMotion/ModelPractice';
import {ModelSceneBoundary} from '../modelMotion/ModelSceneBoundary';
import {choiceFor,options,returnUrl,targets,titles,type Lab,type CaseId} from './navigation';
import {heading,observation,stageAt,stopTimes,tours} from './guide';
import {checks} from './practice';
import {Scene} from './Scene';
import {initial,turn} from './world';
import '../waterCycle/waterCycle.css';
import '../geology/geology.css';
import './nature.css';

const caption={
  zonality:'Chọn hướng quan sát',lakes:'Chọn nguồn gốc hồ',dryland:'Chọn cách sử dụng đất',
};
function selectors(id:CaseId,step:number,alt:boolean){
  if(id==='latitude')return ['Từ Xích đạo về cực '+(alt?'Nam':'Bắc'),'Vòng vàng chỉ vĩ độ đang xét. Hai chí tuyến màu cam, hai vòng cực màu xanh nhạt.'];
  if(id==='longitude')return ['Theo kinh độ','Giữ cùng vĩ độ và độ cao gần bằng nhau'];
  if(id==='height')return ['Theo độ cao','Giữ gần như cùng vĩ độ trên một sườn núi'];
  if(id==='compare'||id==='protect'||id==='bare')return [alt?'Hạn ngắn':'Hạn kéo dài',
    ['Đất và mưa ban đầu như nhau','Cỏ che chở đất mặt',alt?'Mưa trở lại':'Đất trống dễ bị xói mòn',alt?'Quan sát khả năng phục hồi':'So sánh lớp phủ và đất mặt'][step]];
  return ['Lòng hồ',({oxbow:'Đoạn sông cũ',tectonic:'Khối đá sụt xuống',volcano:'Lòng chảo núi lửa',glacier:'Hố do băng bào mòn',dam:'Thung lũng có đập chắn'} as const)[id]];
}
export default function NaturePage({kind}:{kind:Lab}){
  const {reducedMotion}=useFeedback();
  const [params,setParams]=useSearchParams();
  const id=choiceFor(kind,params.get('canh')),info=heading[kind],tour=tours[id];
  const back=returnUrl(kind,params.get('from')??'',id);
  const dry=kind==='dryland',zone=kind==='zonality',globe=id==='latitude';
  const [alt,setAlt]=useState(false),[labels,setLabels]=useState(true);
  const [view,setView]=useState(initial),[rate,setRate]=useState(1);
  const [playing,play]=useState(!reducedMotion),[failed,setFailed]=useState(false);
  const [ended,end]=useState(false),[stage,setStage]=useState(0);
  const panel=useRef<HTMLDivElement>(null),range=useRef<HTMLInputElement>(null);
  const progress=useRef(reducedMotion?stopTimes[0]:0);
  const [,redraw]=useState(0);
  const [label,text,cue]=observation(id,stage,alt);
  const [term,factor]=selectors(id,stage,alt);
  const canPlay=!reducedMotion&&!failed;
  const fail=useCallback(()=>{setFailed(true);play(false);},[]);
  useEffect(()=>{if(reducedMotion)play(false);},[reducedMotion]);
  function onFrame(t:number){
    progress.current=t;
    if(range.current)range.current.value=String(Math.round(1000*t));
    if(stageAt(t)!==stage)setStage(stageAt(t));
    if(ended!==(t===1))end(t===1);
    if(t===1)play(false);
  }
  function seek(t:number,scroll=false){
    onFrame(t);play(false);redraw(n=>n+1);
    if(scroll&&panel.current&&panel.current.getBoundingClientRect().top<0&&window.matchMedia('(max-width:1020px)').matches)
      panel.current.scrollIntoView({block:'start',behavior:'instant'});
  }
  function toggle(){
    if(!canPlay)return;
    if(ended)onFrame(0);
    play(value=>!value);
  }
  function changeScene(next:CaseId){
    if(next===id)return;
    const q=new URLSearchParams(params);q.set('canh',next);
    setParams(q,{replace:true,preventScrollReset:true});
    setFailed(false);setView(initial);
    if(!dry){
      setAlt(false);onFrame(reducedMotion?stopTimes[0]:0);play(!reducedMotion);
    }else seek(progress.current);
  }
  function compare(value:boolean){
    if(value===alt)return;
    setAlt(value);seek(progress.current<(dry?.52:.16)?stopTimes[2]:progress.current);
  }
  function reset(){
    setRate(1);setView(initial);setLabels(true);setAlt(false);seek(0);
  }
  const option=(entry:CaseId)=><button key={entry} aria-pressed={entry===id} onClick={()=>changeScene(entry)}>{tours[entry].name}</button>;
  return <div className="wc-page gl-page nl-page">
    <Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:titles[kind]}]}/>
    <header className="wc-heading">
      <div><h1>{titles[kind]}</h1><p>{info.question}</p></div>
      {back&&<Link className="ge-button ge-button-quiet" to={back}><BookOpen size={17}/>Trở lại bài đang học</Link>}
    </header>
    <section className="wc-studio" aria-label={caption[kind]}>
      <div className="wc-bar">
        {zone?<div className="nl-types" role="group" aria-label={caption[kind]}>
          <div><span>Quy luật địa đới</span><div className="wc-pair">{option('latitude')}</div></div>
          <div><span>Quy luật phi địa đới</span><div className="wc-pair">{option('longitude')}{option('height')}</div></div>
        </div>:<div className="nl-options" role="group" aria-label={caption[kind]}>
          <span>{caption[kind]}</span>
          <div className="wc-pair">{options[kind].map(option)}</div>
        </div>}
        {(globe||dry)&&<div role="group" className="wc-pair nl-condition" aria-label={dry?'Thời gian khô hạn':'Hướng đi từ Xích đạo'}>
          {(dry?['Hạn kéo dài','Hạn ngắn']:['Bán cầu Bắc','Bán cầu Nam']).map((s,i)=><button key={s} aria-pressed={alt===!!i} onClick={()=>compare(!!i)}>{s}</button>)}
        </div>}
        {!globe&&!failed&&<div className="wc-pair nl-camera" role="group" aria-label="Góc nhìn">
          <button aria-pressed={!view.top} onClick={()=>setView(initial)}><Box size={16}/>Góc nghiêng</button>
          <button aria-pressed={view.top} onClick={()=>setView({...initial,top:true})}><Layers size={16}/>Từ trên</button>
        </div>}
      </div>
      <div className="wc-layout">
        <div className="wc-stage" ref={panel}>
          {failed?<div className="wc-fallback" role="status">
            <h2>{tour.title}</h2>
            <p>Thiết bị chưa vẽ được cảnh. Em có thể chọn từng bước để đọc và làm câu hỏi bên dưới.</p>
            <button className="ge-button ge-button-quiet" onClick={()=>setFailed(false)}>Thử mở lại</button>
          </div>:<ModelSceneBoundary onError={fail}>
            <Scene {...{id,alt,labels,playing,view,onFrame,setView,toggle,fail,progress}}
              speed={rate} reduced={reducedMotion} description={tour.title+'. '+label+'. '+text}/>
          </ModelSceneBoundary>}
          <div className="gl-status"><span>{stage+1} / 4</span><strong>{label}</strong></div>
          <label className="gl-scrub">
            <span className="sr-only">{zone?'Vị trí trên tuyến':'Tiến trình hình thành'}</span>
            <input ref={range} type="range" min={0} max={1000} step={1}
              defaultValue={Math.round(progress.current*1000)} aria-valuetext={label} onChange={e=>seek(e.currentTarget.valueAsNumber/1000)}/>
          </label>
          <div className="wc-toolbar">
            <button disabled={!canPlay} onClick={toggle} className="wc-play" aria-pressed={playing}>
              {playing?<Pause size={17}/>:<Play size={17}/>}{playing?'Tạm dừng':ended?'Phát lại':'Phát'}
            </button>
            <button onClick={()=>seek(0)} aria-label="Về đầu" title="Về đầu"><SkipBack size={16}/></button>
            <div className="wc-pair wc-speed" role="group" aria-label="Tốc độ phát">
              {[.5,1,2].map(n=><button key={n} disabled={!canPlay} aria-pressed={n===rate} onClick={()=>setRate(n)}>{n===.5?'0,5':n}×</button>)}
            </div>
            {!failed&&<div className="wc-tools">
              <button aria-label="Xoay trái" title="Xoay trái" onClick={()=>setView(turn(view,-.22,0,globe))}><RotateCcw size={17}/></button>
              <button aria-label="Xoay phải" title="Xoay phải" onClick={()=>setView(turn(view,.22,0,globe))}><RotateCw size={17}/></button>
              <button onClick={()=>setView(initial)}>Góc ban đầu</button>
              <button aria-pressed={labels} onClick={()=>setLabels(v=>!v)}>{labels?<EyeOff size={16}/>:<Eye size={16}/>}{labels?'Ẩn nhãn':'Hiện nhãn'}</button>
            </div>}
          </div>
          <p className="wc-keys" id="nl-help">
            {!failed&&'Kéo hình hoặc dùng phím mũi tên để xoay. '}
            {reducedMotion?'Đang giảm chuyển động. Chọn từng bước hoặc kéo thanh trượt.':failed?'Chọn từng bước để đọc.':'Nhấn phím cách khi chọn hình để phát hoặc dừng.'}
          </p>
          <div className="nl-result"><strong>{term}</strong><span>{factor}</span></div>
        </div>
        <aside className="wc-guide" aria-labelledby="nl-title">
          <h2 id="nl-title">{tour.title}</h2>
          <div className="wc-paths" role="group" aria-label="Dừng ở từng bước">
            {tour.stops.map((_,i)=><button key={i} aria-pressed={stage===i} onClick={e=>seek(stopTimes[i],e.detail!==0)}>
              <span>{i+1}</span>{observation(id,i,alt)[0]}
            </button>)}
          </div>
          <div className="wc-explain" aria-live="polite" aria-atomic="true">
            <h3>{label}</h3><p>{text}</p><p className="wc-tip">{cue}</p>
          </div>
          <div className="gl-compare"><button onClick={reset}>Đặt lại cảnh</button></div>
        </aside>
      </div>
    </section>
    <p className="wc-note">{info.limit}</p>
    <div className="wc-lower">
      <ModelPractice questions={checks[kind]}/>
      <section className="wc-related" aria-labelledby="nl-more">
        <h2 id="nl-more">Bài học liên quan</h2>
        {targets[kind].map(([key])=>{
          const item=getLessonById(key)!;
          return <Link key={key} to={returnUrl(kind,key,id)!}><small>Lớp {item.grade} · Bài {item.lessonNumber}</small>{item.title}</Link>;
        })}
      </section>
    </div>
    <footer className="wc-sources">Nguồn tham khảo
      {info.sources.map(([title,url])=><a key={url} href={url} rel="noreferrer" target="_blank">{title}</a>)}
    </footer>
  </div>;
}
