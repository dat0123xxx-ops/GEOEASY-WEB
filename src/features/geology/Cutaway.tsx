import React,{useLayoutEffect,useRef,useState} from 'react';
import {useAnimationClock} from '../modelMotion/useAnimationClock';
import {camera,clamp,rotate,startView,type View,type Mode} from './geometry';
import {drawSoil} from './soil';
import {drawKarst} from './karst';
import {backdrop} from './drawing';
import {drawLabels} from './annotations';
import type {Geology} from './navigation';

interface Props {
  kind:Geology;alternate:boolean;view:View;mode:Mode;showLabels:boolean;
  progress:React.RefObject<number>;playing:boolean;reduced:boolean;rate:number;description:string;
  turn:(v:View)=>void;toggle:()=>void;move:(value:number)=>void;onError:()=>void;
}
export function Cutaway(props:Props){
  const {view,mode,kind,playing,reduced,progress,onError}=props;
  const host=useRef<HTMLDivElement>(null),base=useRef<HTMLCanvasElement>(null),canvas=useRef<HTMLCanvasElement>(null);
  const [size,setSize]=useState({w:0,h:0});
  const latest=useRef(props);latest.current=props;
  const paint=useRef<()=>void>(()=>{});
  const pointer=useRef<{x:number;y:number;view:View;id:number}|null>(null);
  const clock=useAnimationClock({target:host,playing,reducedMotion:reduced,enabled:size.w>0,onFrame:dt=>{
    const p=latest.current;
    p.move(clamp(progress.current+dt*p.rate/(kind==='karst'?25:20)));
    paint.current();
  }});
  useLayoutEffect(()=>{
    const el=host.current;if(!el)return;
    const measure=()=>{
      const w=el.clientWidth,h=el.clientHeight;
      setSize(prev=>prev.w===w&&prev.h===h?prev:{w,h});
    };
    measure();
    if(typeof ResizeObserver==='undefined'){
      window.addEventListener('resize',measure);return()=>window.removeEventListener('resize',measure);
    }
    const observer=new ResizeObserver(measure);observer.observe(el);return()=>observer.disconnect();
  },[]);
  useLayoutEffect(()=>{
    const {w,h}=size;
    if(!w||!h||!base.current||!canvas.current)return;
    const cam=camera(w,h,view,mode,kind);
    function setup(el:HTMLCanvasElement){
      const ratio=Math.min(window.devicePixelRatio||1,2,1800/w);
      el.width=Math.round(w*ratio);el.height=Math.round(h*ratio);
      const c=el.getContext('2d');
      if(!c)throw Error('Không có canvas');
      c.setTransform(el.width/w,0,0,el.height/h,0,0);
      return c;
    }
    // The mesh, lighting and vegetation are stable unless the camera moves.
    backdrop(setup(base.current),cam);
    const c=setup(canvas.current);
    paint.current=()=>{
      const {alternate,showLabels}=latest.current;
      try{
        c.clearRect(0,0,w,h);
        const draw=kind==='feralit'?drawSoil:drawKarst;
        draw(c,cam,progress.current,alternate);
        if(showLabels)drawLabels(c,cam,progress.current,alternate);
      }catch{paint.current=()=>{};onError();}
    };
    return()=>{paint.current=()=>{};};
  },[size,kind,view,mode,progress,onError]);
  useLayoutEffect(()=>paint.current());
  const keys=(event:React.KeyboardEvent)=>{
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    const key=event.key;
    if(key===' '){event.preventDefault();if(!event.repeat)props.toggle();return;}
    if(mode!=='block')return;
    if(key==='Home'){event.preventDefault();props.turn(startView);return;}
    const dx=key==='ArrowRight'?.11:key==='ArrowLeft'?-.11:0;
    const dy=key==='ArrowUp'?.05:key==='ArrowDown'?-.05:0;
    if(dx||dy){event.preventDefault();props.turn(rotate(view.yaw+dx,view.pitch+dy));}
  };
  return <div ref={host} className={'gl-cut '+mode} data-motion={clock.running?'play':'hold'}>
    <canvas aria-hidden="true" ref={base}/>
    <canvas ref={canvas} role="img" tabIndex={0} aria-describedby="gl-keys" aria-label={props.description}
      onKeyDown={keys} onPointerDown={e=>{
        if(mode!=='block'||e.button!==0||!e.isPrimary)return;
        pointer.current={x:e.clientX,y:e.clientY,view,id:e.pointerId};
        e.currentTarget.setPointerCapture(e.pointerId);
      }} onPointerMove={e=>{
        const drag=pointer.current;
        if(!drag||drag.id!==e.pointerId||mode!=='block'||!size.w||!size.h)return;
        props.turn(rotate(drag.view.yaw+1.6*(e.clientX-drag.x)/size.w,drag.view.pitch+.45*(drag.y-e.clientY)/size.h));
      }} onPointerUp={()=>{pointer.current=null;}} onLostPointerCapture={()=>{pointer.current=null;}} onPointerCancel={()=>{pointer.current=null;}}/>
  </div>;
}
