import { isMotionReduced } from './motionPreference';
export const SECTION_NAVIGATED='geoeasy:section-navigated';
export function anchorId(hash:string):string|null{
  if(!hash.startsWith('#')||hash.length<2)return null;
  try{return decodeURIComponent(hash.slice(1))||null;}catch{return null;}
}
export function revealAndFocusSection(target:HTMLElement){
  let parent:HTMLElement|null=target;
  while(parent){if(parent.tagName==='DETAILS')(parent as HTMLDetailsElement).open=true;parent=parent.parentElement;}
  if(target.id==='section-references')target.querySelector('details')?.setAttribute('open','');
  if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  target.scrollIntoView({behavior:isMotionReduced()?'instant':'smooth',block:'start'});
  document.dispatchEvent(new CustomEvent(SECTION_NAVIGATED,{detail:{id:target.id}}));
}
/** Routes are lazy-loaded: keep watching until the requested section has actually mounted. */
export function waitForSection(id:string):()=>void{
  let stopped=false,found=false,observer:MutationObserver|undefined,timer:ReturnType<typeof setTimeout>|undefined,frame:number|undefined;
  const stopWatching=()=>{observer?.disconnect();if(timer)clearTimeout(timer);};
  const find=()=>{
    if(stopped||found)return;
    const target=document.getElementById(id);if(!target)return;
    found=true;stopWatching();
    frame=requestAnimationFrame(()=>{if(!stopped&&target.isConnected)revealAndFocusSection(target);});
  };
  find();
  if(!found){observer=new MutationObserver(find);observer.observe(document.getElementById('main-content')??document.body,{childList:true,subtree:true});timer=setTimeout(stopWatching,10000);}
  return()=>{stopped=true;stopWatching();if(frame!==undefined)cancelAnimationFrame(frame);};
}
