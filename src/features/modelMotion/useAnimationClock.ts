import {useEffect,useRef,useState,type RefObject} from 'react';

/** One bounded clock; hidden time is never added when playback resumes. */
export function useAnimationClock({playing,reducedMotion,target,onFrame,enabled=true}:{playing:boolean;reducedMotion:boolean;target:RefObject<HTMLElement|null>;onFrame?:(seconds:number)=>void;enabled?:boolean}){
 const latest=useRef(onFrame),visibleNow=useRef(true),[visible,setVisible]=useState(true);latest.current=onFrame;
 useEffect(()=>{
  if(typeof document==='undefined')return;
  let inView=true,closed=false;const sync=()=>{if(closed)return;visibleNow.current=inView&&!document.hidden;setVisible(visibleNow.current);};
  const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{inView=entries[0]?.isIntersecting??true;sync();},{rootMargin:'80px'});
  if(target.current)observer?.observe(target.current);document.addEventListener('visibilitychange',sync);sync();
  return()=>{closed=true;observer?.disconnect();document.removeEventListener('visibilitychange',sync);};
 },[target]);
 const running=playing&&!reducedMotion&&visible&&enabled;
 // CSS-only diagrams share visibility and pause state without a redundant frame loop.
 const animate=running&&!!onFrame;
 useEffect(()=>{
  if(!animate||typeof requestAnimationFrame==='undefined')return;
  let closed=false,frame=0,last:number|null=null;
  const tick=(now:number)=>{if(closed)return;if(!visibleNow.current||(typeof document!=='undefined'&&document.hidden)){last=null;frame=requestAnimationFrame(tick);return;}if(last===null)last=now;const elapsed=now-last;if(elapsed>=1000/30-.5){last=now;latest.current?.(Math.min(elapsed/1000,.1));}if(!closed)frame=requestAnimationFrame(tick);};
  frame=requestAnimationFrame(tick);return()=>{closed=true;cancelAnimationFrame(frame);};
 },[animate]);
 return {running,visible};
}
