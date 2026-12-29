import React,{useLayoutEffect,useRef} from 'react';
import * as THREE from 'three';
import {createSceneRenderer,CanvasScene} from '../modelMotion/CanvasScene';
import {EARTH_ATLAS_URL,prepareEarthAtlas} from '../modelMotion/cinematicMaterials';
import {disposeObject} from '../earthSystems3d/geometry';
import {useAnimationClock} from '../modelMotion/useAnimationClock';
import {buildWorld,initial,orient,turn,type View} from './world';
import type {CaseId} from './navigation';
import type {Pin} from './land';
import {clamp} from './land';

type Props={
  id:CaseId;alt:boolean;labels:boolean;playing:boolean;speed:number;reduced:boolean;
  description:string;progress:React.RefObject<number>;view:View;
  onFrame:(t:number)=>void;setView:(view:View)=>void;toggle:()=>void;fail:()=>void;
};

function leaders(ctx:CanvasRenderingContext2D,w:number,h:number,camera:THREE.PerspectiveCamera,pins:Pin[]){
  ctx.clearRect(0,0,w,h);
  ctx.font='600 14px "Be Vietnam Pro", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const anchors=pins.map(pin=>{
    const p=pin.point.clone().project(camera);
    return {...pin,x:(p.x+1)*w/2,y:(1-p.y)*h/2};
  }).sort((a,b)=>a.x-b.x);
  for(const side of [false,true]){
    const row=anchors.filter(a=>a.bottom===side);
    row.forEach(({x,y,ink,text},index)=>{
      const span=w/row.length,mid=side?h-21:21,width=Math.min(ctx.measureText(text).width+23,span-9);
      const cx=clamp(x,span*index+width/2+5,span*(index+1)-width/2-5);
      ctx.beginPath();ctx.moveTo(cx,mid);ctx.lineTo(cx,mid+(side?-18:18));ctx.lineTo(x,y);
      ctx.strokeStyle='#0e253b9e';ctx.lineWidth=3.6;ctx.stroke();ctx.strokeStyle=ink;ctx.lineWidth=1.65;ctx.stroke();
      ctx.beginPath();ctx.arc(x,y,4.4,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();
      ctx.strokeStyle='#0d2238';ctx.lineWidth=1.5;ctx.stroke();
      ctx.fillStyle='#0c2437f7';ctx.strokeStyle=ink;ctx.lineWidth=1;
      ctx.beginPath();ctx.roundRect(cx-width/2,mid-14,width,28,8);ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff';ctx.fillText(text,cx,mid+.5,width-12);
    });
  }
}

export function Scene(props:Props){
  const {id,playing,reduced,fail}=props;
  const box=useRef<HTMLDivElement>(null),host=useRef<HTMLDivElement>(null),overlay=useRef<HTMLCanvasElement>(null);
  const draw=useRef<()=>void>(()=>{}),latest=useRef(props);latest.current=props;
  const drag=useRef<{x:number;y:number;pointerId:number;view:View}|null>(null);
  const clock=useAnimationClock({target:box,playing,reducedMotion:reduced,onFrame:seconds=>{
    const p=latest.current;
    p.onFrame(clamp(p.progress.current+seconds*p.speed/24));
    draw.current();
  }});
  useLayoutEffect(()=>{
    const holder=host.current,notes=overlay.current,ctx=notes?.getContext('2d');
    if(!holder||!notes)return;
    if(!ctx){fail();return;}
    const world=buildWorld(id);
    const renderer=createSceneRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
    const cam=new THREE.PerspectiveCamera(18,1,.1,200);
    const canvas=renderer.domElement;
    canvas.setAttribute('aria-hidden','true');holder.append(canvas);
    let w=0,h=0,disposed=false,broken=false;
    const lost=()=>{if(!disposed&&!broken){broken=true;fail();}};
    canvas.addEventListener('webglcontextlost',lost);
    draw.current=()=>{
      if(disposed||broken||!w||!h)return;
      const p=latest.current;
      try{
        orient(cam,world,p.view,w,h);
        const pins=world.frame(p.progress.current,p.alt);
        renderer.render(world.scene,cam);
        leaders(ctx,w,h,cam,p.labels?pins:[]);
      }catch{lost();}
    };
    if(world.earth){
      const m=world.earth.material;
      new THREE.TextureLoader().load(EARTH_ATLAS_URL,texture=>{
        if(disposed){texture.dispose();return;}
        m.map=prepareEarthAtlas(texture);m.color.set(0xffffff);m.needsUpdate=true;
        draw.current();
      });
    }
    function resize(){
      if(!holder||!notes||!ctx||disposed)return;
      w=holder.clientWidth;h=holder.clientHeight;
      if(!w||!h)return;
      const ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(1500000/(w*h)));
      renderer.setPixelRatio(renderer instanceof CanvasScene?Math.min(1.2,ratio):ratio);
      renderer.setSize(w,h,false);notes.width=Math.round(w*ratio);notes.height=Math.round(h*ratio);
      ctx.setTransform(notes.width/w,0,0,notes.height/h,0,0);draw.current();
    }
    const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
    observer?.observe(holder);window.addEventListener('resize',resize);resize();
    return ()=>{
      disposed=true;draw.current=()=>{};drag.current=null;
      observer?.disconnect();window.removeEventListener('resize',resize);
      canvas.removeEventListener('webglcontextlost',lost);
      disposeObject(world.scene);renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  },[id,fail]);
  useLayoutEffect(()=>draw.current());
  return <div className={'nl-scene nl-'+id} data-motion={clock.running?'play':'hold'} ref={box}>
    <div className="nl-holder" ref={host}/>
    <canvas ref={overlay} role="img" tabIndex={0} aria-label={props.description} aria-describedby="nl-help"
      onKeyDown={e=>{
        if(e.altKey||e.ctrlKey||e.metaKey)return;
        const x=e.key==='ArrowLeft'?-.16:e.key==='ArrowRight'?.16:0;
        const y=e.key==='ArrowUp'?.09:e.key==='ArrowDown'?-.09:0;
        if(e.key===' '){e.preventDefault();if(!e.repeat)props.toggle();}
        if(e.key==='Home'){e.preventDefault();props.setView(initial);}
        if(x||y){e.preventDefault();props.setView(turn(props.view,x,y,id==='latitude'));}
      }}
      onPointerDown={e=>{
        if(e.button!==0||!e.isPrimary)return;
        drag.current={x:e.clientX,y:e.clientY,pointerId:e.pointerId,view:props.view};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        const d=drag.current;
        if(!d||e.pointerId!==d.pointerId)return;
        props.setView(turn(d.view,2.4*(d.x-e.clientX)/e.currentTarget.clientWidth,1.65*(e.clientY-d.y)/e.currentTarget.clientHeight,id==='latitude'));
      }}
      onPointerUp={()=>{drag.current=null;}} onLostPointerCapture={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}}/>
  </div>;
}
