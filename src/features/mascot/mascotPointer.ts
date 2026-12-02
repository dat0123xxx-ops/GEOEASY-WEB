import {isMotionReduced} from '../../utils/motionPreference';

export function mascotGaze(x:number,y:number,rect:Pick<DOMRect,'left'|'top'|'width'|'height'>){
  if(![x,y,rect.left,rect.top,rect.width,rect.height].every(Number.isFinite)||rect.width<=0||rect.height<=0)return{x:0,y:0,headX:0,headY:0,turn:0};
  const clamp=(value:number)=>Number.isFinite(value)?Math.max(-1,Math.min(1,value)):0;
  const dx=clamp((x-rect.left-rect.width/2)/Math.max(1,rect.width*2));
  const dy=clamp((y-rect.top-rect.height*.42)/Math.max(1,rect.height*2));
  return {x:dx*3.5,y:dy*2.5,headX:dx*2,headY:dy*1.5,turn:dx*4};
}

/** Event-driven gaze only: one pending frame, no idle loop or React pointer state. */
export function attachMascotPointer(node:HTMLElement):()=>void{
  if(typeof window==='undefined'||typeof window.requestAnimationFrame!=='function')return()=>{};
  let disposed=false,visible=true,frame:number|null=null,last='',generation=0,point={x:0,y:0};
  let observer:IntersectionObserver|null=null;
  const properties=['--mascot-eye-x','--mascot-eye-y','--mascot-head-x','--mascot-head-y','--mascot-turn'];
  const reset=()=>{generation++;if(frame!==null){window.cancelAnimationFrame(frame);frame=null;}last='';properties.forEach(key=>node.style.removeProperty(key));};
  const paint=()=>{
    frame=null;
    if(disposed||!node.isConnected||!visible||document.hidden||isMotionReduced())return;
    const rect=node.getBoundingClientRect();
    if(!rect.width||!rect.height||rect.bottom<0||rect.top>window.innerHeight||rect.right<0||rect.left>window.innerWidth){reset();return;}
    const gaze=mascotGaze(point.x,point.y,rect),values=[gaze.x,gaze.y,gaze.headX,gaze.headY,gaze.turn].map(n=>n.toFixed(2));
    const next=values.join(':');if(next===last)return;last=next;
    properties.forEach((key,index)=>node.style.setProperty(key,values[index]+(index===4?'deg':'px')));
  };
  const move=(event:PointerEvent)=>{
    if(disposed||!visible||document.hidden||isMotionReduced()||event.pointerType==='touch')return;
    point={x:event.clientX,y:event.clientY};if(frame===null){const ticket=++generation;frame=window.requestAnimationFrame(()=>{if(ticket===generation)paint();});}
  };
  const visibility=()=>{if(!disposed)reset();};
  const leave=(event:PointerEvent)=>{if(!disposed&&event.relatedTarget===null)reset();};
  try{
    if('IntersectionObserver'in window){observer=new IntersectionObserver(entries=>{if(disposed)return;visible=entries.some(entry=>entry.isIntersecting);if(!visible)reset();});observer.observe(node);}
  }catch{observer?.disconnect();observer=null;}
  window.addEventListener('pointermove',move,{passive:true});
  window.addEventListener('pointerout',leave);window.addEventListener('blur',visibility);
  document.addEventListener('visibilitychange',visibility);
  return()=>{if(disposed)return;disposed=true;reset();observer?.disconnect();window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);window.removeEventListener('blur',visibility);document.removeEventListener('visibilitychange',visibility);};
}
