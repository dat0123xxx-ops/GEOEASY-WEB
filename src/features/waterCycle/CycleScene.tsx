import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {useAnimationClock} from '../modelMotion/useAnimationClock';
import {pinLocations,orbit,projection,type View} from './cycleGeometry';
import {drawMotion,prepareTracks} from './cycleMotion';
import {drawLandscape} from './landscape';
import {processes,type Loop,type Process} from './cycleModel';

type Props={
  loop:Loop;selected:Process|null;flat:boolean;labels:boolean;playing:boolean;speed:number;reduced:boolean;
  angle:View;setAngle:(view:View)=>void;choose:(key:Process)=>void;toggle:()=>void;reset:()=>void;onError:()=>void;
};
const names:Record<Process,string>={
  evaporation:'Bốc hơi',wind:'Gió mang hơi ẩm',condensation:'Ngưng tụ',rain:'Mưa, tuyết',
  seaRain:'Mưa trên biển',runoff:'Chảy mặt',aquifer:'Nước ngầm',plants:'Thoát hơi nước',
};

export function CycleScene(props:Props){
  const {loop,selected,flat,labels,playing,speed,reduced,angle,setAngle,choose,toggle,reset,onError}=props;
  const host=useRef<HTMLDivElement>(null),ground=useRef<HTMLCanvasElement>(null),moving=useRef<HTMLCanvasElement>(null);
  const render=useRef<(seconds:number)=>void>(()=>{}),time=useRef(0);
  const [size,setSize]=useState({w:0,h:0});
  const queued=useRef<number|null>(null);
  const drag=useRef<{x:number;y:number;id:number;start:View}|null>(null);
  const pendingAngle=useRef<View>(angle);
  const propsRef=useRef(props);propsRef.current=props;
  const clock=useAnimationClock({playing,reducedMotion:reduced,target:host,enabled:size.w>0,onFrame:dt=>render.current(dt*speed)});
  useEffect(()=>()=>{if(queued.current!==null)cancelAnimationFrame(queued.current);},[]);
  useLayoutEffect(()=>{
    if(!host.current)return;
    const box=host.current;
    const measure=()=>{
      const w=box.clientWidth,h=box.clientHeight;
      setSize(old=>old.w===w&&old.h===h?old:{w,h});
    };
    measure();
    if(typeof ResizeObserver==='undefined'){
      window.addEventListener('resize',measure);
      return ()=>window.removeEventListener('resize',measure);
    }
    const observer=new ResizeObserver(measure);observer.observe(box);
    return ()=>observer.disconnect();
  },[]);
  useLayoutEffect(()=>{
    if(!size.w||!size.h||!ground.current||!moving.current)return;
    const {w,h}=size;
    const cam=projection(w,h,angle,flat);
    const ctx=(canvas:HTMLCanvasElement)=>{
      const dpr=Math.min(window.devicePixelRatio||1,2,1800/w);
      const width=Math.round(w*dpr),height=Math.round(h*dpr);
      if(canvas.width!==width)canvas.width=width;
      if(canvas.height!==height)canvas.height=height;
      const c=canvas.getContext('2d');
      if(!c)throw new Error('Canvas unavailable');
      c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
      return c;
    };
    const background=ctx(ground.current),foreground=ctx(moving.current);
    drawLandscape(background,cam);
    const paths={large:prepareTracks(cam,'large'),small:prepareTracks(cam,'small')};
    render.current=seconds=>{
      try{
        time.current+=seconds;
        const current=propsRef.current;
        foreground.clearRect(0,0,w,h);
        drawMotion(foreground,cam,current.loop,paths[current.loop],time.current,current.selected);
      }catch{onError();}
    };
    render.current(0);
    return ()=>{render.current=()=>{};};
  },[size,angle,flat,onError]);
  useEffect(()=>{render.current(0);},[selected,loop]);
  const cam=projection(size.w,size.h,angle,flat);
  const keyDown=(event:React.KeyboardEvent<HTMLCanvasElement>)=>{
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    const key=event.key;
    if(key===' '){event.preventDefault();if(!event.repeat)toggle();return;}
    if(flat)return;
    if(key==='Home'){event.preventDefault();reset();return;}
    const dy=key==='ArrowDown'?-.045:key==='ArrowUp'?.045:0;
    const dx=key==='ArrowRight'?.09:key==='ArrowLeft'?-.09:0;
    if(dy||dx){event.preventDefault();setAngle(orbit(angle.yaw+dx,angle.pitch+dy));}
  };
  const description=loop==='large'?
    'Nước từ biển bốc hơi. Gió mang hơi ẩm vào đất liền. Mây hình thành, mưa và tuyết rơi. Nước chảy trên mặt, thấm xuống đất hoặc trở lại không khí qua cây.':
    'Nước bốc hơi từ biển, ngưng tụ thành mây và mưa trở lại biển.';
  return <div ref={host} className={'wc-landscape'+(flat?' is-flat':'')} data-motion={clock.running?'play':'hold'}>
    <canvas ref={ground} aria-hidden="true"/>
    <canvas ref={moving} tabIndex={0} role="img" aria-label={(flat?'Sơ đồ 2D. ':'Địa hình 3D. ')+description} aria-describedby="wc-keys" onKeyDown={keyDown}
      onPointerDown={e=>{
        if(flat||!e.isPrimary||e.button!==0)return;
        drag.current={x:e.clientX,y:e.clientY,id:e.pointerId,start:angle};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        const origin=drag.current;
        if(!origin||flat||e.pointerId!==origin.id)return;
        pendingAngle.current=orbit(origin.start.yaw+1.6*(e.clientX-origin.x)/size.w,origin.start.pitch+.77*(origin.y-e.clientY)/size.h);
        if(queued.current===null)queued.current=requestAnimationFrame(()=>{
          queued.current=null;
          setAngle(pendingAngle.current);
        });
      }}
      onPointerCancel={()=>{drag.current=null;}} onLostPointerCapture={()=>{drag.current=null;}} onPointerUp={()=>{drag.current=null;}}/>
    {labels&&size.w>0&&pinLocations(cam,loop).map(({id,x,y},i)=>{
      return <button key={id} type="button" aria-pressed={selected===id} aria-label={'Quan sát '+processes[id].label.toLocaleLowerCase('vi')}
        className={'wc-pin wc-pin-'+id} onClick={()=>choose(id)}
        style={{left:x,top:y,'--wc-tint':processes[id].color} as React.CSSProperties}>
        <span>{i+1}</span><b>{names[id]}</b>
      </button>;
    })}
  </div>;
}
