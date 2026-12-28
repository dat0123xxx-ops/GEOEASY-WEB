import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {camera,initialView,orbit,pins,type View} from './geometry';
import {clamp,duration,stages,type Experiment} from './model';
import {drawTerrain} from './landscape';
import {drawActivity} from './motion';
import {useAnimationClock} from '../modelMotion/useAnimationClock';

interface SceneProps{
  view:View;setView:(value:View)=>void;map:boolean;labels:boolean;experiment:Experiment;previous:Experiment|null;
  playing:boolean;reduced:boolean;speed:number;stage:number;toggle:()=>void;select:(i:number)=>void;
  progress:React.RefObject<number>;update:(t:number)=>void;onError:()=>void;
}
export function Scene(props:SceneProps){
  const {view,setView,map,labels,experiment,stage,playing,reduced,onError}=props;
  const host=useRef<HTMLDivElement>(null),ground=useRef<HTMLCanvasElement>(null),moving=useRef<HTMLCanvasElement>(null);
  const [size,setSize]=useState({w:0,h:0});
  const latest=useRef(props);latest.current=props;
  const paint=useRef<()=>void>(()=>{});
  const queued=useRef<number|null>(null);
  const drag=useRef<{id:number;x:number;y:number;origin:View}|null>(null);
  const next=useRef(view);
  const clock=useAnimationClock({target:host,playing,reducedMotion:reduced,enabled:size.w>0,
    onFrame:dt=>{
      const p=latest.current;
      const t=clamp(p.progress.current+dt*p.speed/duration(p.experiment.flow));
      p.update(t);paint.current();
    }});
  useLayoutEffect(()=>{
    const box=host.current;if(!box)return;
    const measure=()=>{
      const w=box.clientWidth,h=box.clientHeight;
      setSize(old=>old.w===w&&old.h===h?old:{w,h});
    };
    measure();
    if(typeof ResizeObserver==='undefined'){
      window.addEventListener('resize',measure);return()=>window.removeEventListener('resize',measure);
    }
    const observer=new ResizeObserver(measure);observer.observe(box);return()=>observer.disconnect();
  },[]);
  useEffect(()=>()=>{if(queued.current!==null)cancelAnimationFrame(queued.current);},[]);
  useLayoutEffect(()=>{
    if(!ground.current||!moving.current||!size.w||!size.h)return;
    const {w,h}=size,cam=camera(w,h,view,map);
    const context=(canvas:HTMLCanvasElement)=>{
      const ratio=Math.min(window.devicePixelRatio||1,2,1900/w);
      const ww=Math.round(w*ratio),hh=Math.round(h*ratio);
      if(canvas.width!==ww)canvas.width=ww;
      if(canvas.height!==hh)canvas.height=hh;
      const ctx=canvas.getContext('2d');
      if(!ctx)throw new Error('Canvas unavailable');
      ctx.setTransform(ww/w,0,0,hh/h,0,0);return ctx;
    };
    drawTerrain(context(ground.current),cam);
    const c=context(moving.current);
    paint.current=()=>{
      const p=latest.current;
      try{drawActivity(c,cam,p.progress.current,p.experiment,p.previous,p.labels);}
      catch{onError();}
    };
    return()=>{paint.current=()=>{};};
  },[view,map,size,onError]);
  // Single frames after a seek, resize or change of controls also work with motion reduced.
  useLayoutEffect(()=>paint.current());
  const keys=(event:React.KeyboardEvent<HTMLCanvasElement>)=>{
    if(event.metaKey||event.altKey||event.ctrlKey)return;
    const key=event.key;
    if(key===' '){event.preventDefault();if(!event.repeat)props.toggle();return;}
    if(map)return;
    if(key==='Home'){event.preventDefault();setView(initialView);return;}
    const dx=key==='ArrowRight'?.09:key==='ArrowLeft'?-.09:0;
    const dy=key==='ArrowDown'?-.06:key==='ArrowUp'?.06:0;
    if(dx||dy){event.preventDefault();setView(orbit(view.yaw+dx,view.pitch+dy));}
  };
  const cam=camera(size.w,size.h,view,map);
  return <div className={'er-canvas'+(map?' is-map':'')} ref={host} data-motion={clock.running?'play':'hold'}>
    <canvas aria-hidden="true" ref={ground}/>
    <canvas role="img" tabIndex={0} ref={moving} onKeyDown={keys} aria-describedby="er-keys"
      aria-label={(map?'Sơ đồ từ trên cao. ':'Địa hình 3D. ')+'Từ trái sang phải là vách đá, sông uốn khúc và cửa biển. '+stages[stage].short+'.'}
      onPointerDown={e=>{
        if(map||!e.isPrimary||e.button!==0)return;
        drag.current={x:e.clientX,y:e.clientY,id:e.pointerId,origin:view};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        const last=drag.current;if(!last||map||last.id!==e.pointerId)return;
        next.current=orbit(last.origin.yaw+1.39*(e.clientX-last.x)/size.w,last.origin.pitch+.81*(last.y-e.clientY)/size.h);
        if(queued.current===null)queued.current=requestAnimationFrame(()=>{queued.current=null;setView(next.current);});
      }}
      onLostPointerCapture={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}} onPointerUp={()=>{drag.current=null;}}/>
    {labels&&size.w>0&&pins(cam,experiment).map(({x,y},i)=>
      <button key={i} className="er-pin" onClick={()=>props.select(i)} aria-pressed={stage===i}
        aria-label={'Dừng ở '+stages[i].name.toLowerCase()} style={{left:x,top:y,'--tint':stages[i].color} as React.CSSProperties}>
        <span>{i+1}</span><b>{stages[i].name}</b>
      </button>)}
  </div>;
}
