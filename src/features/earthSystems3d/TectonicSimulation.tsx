import React,{useEffect,useId,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Mountain,Pause,Play,RotateCcw} from 'lucide-react';
import {EarthSceneState,TectonicScenarioId} from '../../types/earthSystems';
import {getTectonicScenario,TECTONIC_SCENARIOS} from '../../content/tectonicProcesses';
import {tectonicStage} from '../../utils/tectonicProcesses';
import './tectonic.css';
import {useAnimationClock} from '../modelMotion/useAnimationClock';

type Change=React.Dispatch<React.SetStateAction<EarthSceneState>>;
export function TectonicScenarioTabs({state,onChange}:{state:EarthSceneState;onChange:Change}){
  const choose=(id:TectonicScenarioId)=>onChange(previous=>previous.tectonicScenario===id?previous:{...previous,tectonicScenario:id,tectonicFeature:'',boundary:getTectonicScenario(id)!.boundary,progress:0});
  return <div className="ge-tectonic-choose"><div><Mountain size={16}/><span>CHỌN MỘT CƠ CHẾ ĐỂ QUAN SÁT</span></div><div className="ge-tectonic-scenarios" role="group" aria-label="Cơ chế và hệ quả kiến tạo">{TECTONIC_SCENARIOS.map((item,index)=><button type="button" key={item.id} aria-pressed={state.tectonicScenario===item.id} onClick={()=>choose(item.id)}><span>{String(index+1).padStart(2,'0')}</span><strong>{item.name}</strong><small>{item.short}</small></button>)}</div></div>;
}
export function TectonicPlayback({state,onChange,reducedMotion,playing:controlled,onPlayingChange,viewport,enabled=true,onRunningChange}:{state:EarthSceneState;onChange:Change;reducedMotion:boolean;playing?:boolean;onPlayingChange?:(value:boolean)=>void;viewport?:React.RefObject<HTMLElement|null>;enabled?:boolean;onRunningChange?:(value:boolean)=>void}){
  const [localPlaying,setLocalPlaying]=useState(()=>!reducedMotion),playing=controlled??localPlaying,setPlaying=onPlayingChange??setLocalPlaying,elapsed=useRef(0),previousScenario=useRef(state.tectonicScenario),resumeAtEnd=useRef(state.progress>=1),rangeId=useId(),root=useRef<HTMLElement>(null),scenario=getTectonicScenario(state.tectonicScenario)!,stage=tectonicStage(state.progress);
  useEffect(()=>{if(previousScenario.current!==state.tectonicScenario){setPlaying(false);previousScenario.current=state.tectonicScenario;}},[state.tectonicScenario]);
  useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);
  useEffect(()=>{if(state.progress<1)resumeAtEnd.current=false;else if(resumeAtEnd.current&&playing&&!reducedMotion)onChange(previous=>({...previous,progress:0}));else setPlaying(false);},[state.progress]);
  const {running}=useAnimationClock({playing,reducedMotion,enabled,target:viewport??root,onFrame:seconds=>{elapsed.current+=seconds;if(elapsed.current<.1)return;const delta=elapsed.current;elapsed.current=0;onChange(previous=>previous.progress>=1?previous:{...previous,progress:Math.min(1,previous.progress+delta*.1)});}});
  useEffect(()=>{onRunningChange?.(running);},[running,onRunningChange]);
  const reveal=()=>root.current?.closest('.ge-earth-view-column')?.querySelector('.ge-earth-view-frame')?.scrollIntoView({block:'start',behavior:reducedMotion?'instant':'smooth'});
  const go=(progress:number,show=false)=>{setPlaying(false);onChange(previous=>({...previous,progress}));if(show)reveal();};
  const toggle=()=>{if(!enabled)return;if(playing)setPlaying(false);else{if(state.progress>=1)onChange(previous=>({...previous,progress:0}));setPlaying(true);reveal();}};
  return <section ref={root} className="ge-tectonic-playback" aria-label="Điều khiển diễn biến kiến tạo"><div className="ge-tectonic-playbar"><button type="button" className="ge-button ge-button-primary" disabled={reducedMotion||!enabled} aria-pressed={playing&&enabled&&!reducedMotion} onClick={toggle}>{playing?<Pause size={15}/>:<Play size={15}/>}<span>{playing?'Tạm dừng':'Phát tiếp'}</span></button><div><button type="button" aria-label="Giai đoạn trước" disabled={state.progress<=0} onClick={()=>go(Math.max(0,stage-1)/3,true)}><ChevronLeft size={17}/></button><button type="button" aria-label="Giai đoạn tiếp theo" disabled={state.progress>=1} onClick={()=>go(Math.min(3,stage+1)/3,true)}><ChevronRight size={17}/></button><button type="button" aria-label="Tua lại từ đầu" onClick={()=>go(0,true)}><RotateCcw size={15}/></button></div></div>
    <label htmlFor={rangeId}>Tua diễn biến <output>{Math.round(state.progress*100)}%</output></label><input id={rangeId} type="range" min="0" max="100" step="1" value={Math.round(state.progress*100)} onChange={event=>go(Number(event.target.value)/100)}/>
    <div className="ge-tectonic-steps" role="group" aria-label="Các giai đoạn mô phỏng">{scenario.stages.map((item,index)=><button type="button" key={item.name} aria-current={stage===index?'step':undefined} onClick={()=>go(index/3,true)}><span>{index+1}</span>{item.name}</button>)}</div>
    <p>{reducedMotion?'Đang giảm chuyển động: dùng thanh tua hoặc các nút giai đoạn. ':'Có thể dừng ở bất kỳ giai đoạn nào. '}Các bước được rút gọn để học, không biểu thị số năm, tốc độ hay độ cao thực.</p>
  </section>;
}
export function TectonicInspector({state,onSelect}:{state:EarthSceneState;onSelect:(id:string)=>void}){
  const scenario=getTectonicScenario(state.tectonicScenario)!,stage=tectonicStage(state.progress),part=scenario.features.find(item=>item.id===state.tectonicFeature);
  return <>
    <div className="ge-tectonic-explanation"><span className="ge-eyebrow">NGUYÊN NHÂN → HỆ QUẢ</span><h3>{scenario.name}</h3><p>{scenario.summary}</p><ul>{scenario.outcomes.map(outcome=><li key={outcome}>{outcome}</li>)}</ul></div>
    <div className="ge-tectonic-stage-note" role="status" aria-live="polite"><span>GIAI ĐOẠN {stage+1}/4</span><h4>{scenario.stages[stage].name}</h4><p>{scenario.stages[stage].text}</p></div>
    <div className="ge-tectonic-features"><h4>Chọn số trên hình hoặc chú giải</h4><div role="group" aria-label="Chú giải cơ chế kiến tạo">{scenario.features.map((item,index)=><button type="button" key={item.id} aria-pressed={item.id===state.tectonicFeature} onClick={()=>onSelect(item.id)}><span>{index+1}</span>{item.name}</button>)}</div>{part&&<p className="ge-tectonic-feature-detail" role="status"><strong>{part.name}:</strong> {part.detail}</p>}</div>
    <div className="ge-tectonic-key" aria-label="Màu quy ước">{scenario.legend.map(item=><span key={item.name}><i style={{background:item.color}}/>{item.name}</span>)}</div>
    <p className="ge-tectonic-remember">{scenario.remember}</p><p className="ge-tectonic-example">{scenario.example}</p>
  </>;
}
