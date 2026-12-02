import {actOnPet,keepPetInBounds,newPet,stepPet,type PetAction,type PetMode,type PetState} from './mascotBrain';
import {mascotGaze} from './mascotPointer';

export interface PetRuntime { action:(action:PetAction)=>PetState; engage:(value:boolean)=>void; dispose:()=>void; }
/** One 30fps movement loop, sleeping timer while stationary, and complete lifecycle cleanup. */
export function attachRoamingPet(stage:HTMLElement,actor:HTMLElement,reduced:boolean,onMode:(mode:PetMode)=>void):PetRuntime {
  reduced=reduced||typeof window.requestAnimationFrame!=='function';
  let disposed=false,engaged=false,frame:number|null=null,timer:number|null=null,generation=0;
  let box=stage.getBoundingClientRect(),state=newPet(box.width,performance.now()),point:{x:number;y:number}|null=null;
  let last=performance.now(),painted=last,reported:PetMode|null=null,inspected=-Infinity,suspended=false,gazeDirty=false;
  const now=()=>performance.now();
  const clearGaze=()=>{point=null;['--mascot-eye-x','--mascot-eye-y','--mascot-head-x','--mascot-head-y','--mascot-turn'].forEach(key=>actor.style.removeProperty(key));};
  const stop=()=>{generation++;if(frame!==null)window.cancelAnimationFrame(frame);if(timer!==null)window.clearTimeout(timer);frame=timer=null;};
  const blocked=()=>document.hidden||!document.hasFocus()||!!document.fullscreenElement||!!document.querySelector('dialog[open], [aria-modal="true"]');
  const typing=()=>!!(document.activeElement instanceof Element&&!stage.contains(document.activeElement)&&document.activeElement.closest('input, textarea, select, [contenteditable="true"]'));
  const inspect=()=>{
    const over=[8,44,80].some(x=>[20,56,94].some(y=>{
      const nodes=document.elementsFromPoint?.(box.left+state.x+x,box.bottom-y)??[];
      return nodes.some(node=>!stage.contains(node)&&!!node.closest('a[href],button,input,textarea,select,canvas,iframe,[role="button"],[contenteditable="true"]'));
    }));
    actor.dataset.overControl=String(over);
  };
  const paint=()=>{
    if(disposed)return;
    actor.style.setProperty('--may-x',`${state.x.toFixed(2)}px`);
    actor.style.setProperty('--may-facing',String(state.direction));
    stage.style.setProperty('--may-ball-x',`${state.target.toFixed(2)}px`);
    stage.dataset.mode=state.mode;
    stage.dataset.moving=String(!reduced&&!engaged&&!suspended&&!typing()&&Math.abs(state.target-state.x)>1&&state.mode!=='rest'&&state.mode!=='greet');
    if(!reduced&&point){
      const gaze=mascotGaze(point.x,point.y,{left:box.left+state.x,top:box.bottom-104,width:88,height:93});
      const values=[gaze.x*state.direction,gaze.y,gaze.headX*state.direction,gaze.headY,gaze.turn*state.direction];
      ['--mascot-eye-x','--mascot-eye-y','--mascot-head-x','--mascot-head-y','--mascot-turn'].forEach((key,i)=>actor.style.setProperty(key,`${values[i].toFixed(2)}${i===4?'deg':'px'}`));
    }
    gazeDirty=false;
    if(reported!==state.mode){reported=state.mode;onMode(state.mode);}
  };
  const queue=(delay=0)=>{
    if(disposed||reduced||(engaged&&!gazeDirty)||blocked())return;
    if(frame!==null||timer!==null)return;
    const ticket=++generation;
    if(delay)timer=window.setTimeout(()=>{if(ticket!==generation||disposed)return;timer=null;tick(now());},delay);
    else frame=window.requestAnimationFrame(time=>{if(ticket!==generation||disposed)return;frame=null;tick(time);});
  };
  const tick=(time:number)=>{
    if(disposed)return;
    if(blocked()){stop();stage.dataset.moving='false';return;}
    if(time-painted<32){queue();return;}
    const elapsed=Math.max(0,Math.min(100,time-last));last=painted=time;
    const near=point&&point.y>box.bottom-180?point.x-box.left:null;
    if(!engaged&&!typing())state=stepPet(state,box.width,time,elapsed,near,Math.random());
    if(time-inspected>350){inspect();inspected=time;}
    paint();
    const moving=Math.abs(state.target-state.x)>1&&state.mode!=='rest'&&state.mode!=='greet'&&!typing();
    if(!engaged)queue(moving?0:600);
  };
  const resize=()=>{if(disposed)return;box=stage.getBoundingClientRect();state=keepPetInBounds(state,box.width);paint();};
  const activity=()=>{
    if(disposed)return;
    stop();suspended=blocked();stage.dataset.suspended=String(suspended);stage.dataset.moving='false';
    if(suspended)clearGaze();
    last=painted=now();
    if(!suspended){state={...state,until:last+4000};resize();inspect();queue(100);}
  };
  const move=(event:PointerEvent)=>{
    if(disposed||reduced||event.pointerType==='touch')return;
    point={x:event.clientX,y:event.clientY};gazeDirty=true;
    if(timer!==null){window.clearTimeout(timer);timer=null;generation++;}
    queue();
  };
  const leave=(event:PointerEvent)=>{if(event.relatedTarget===null)clearGaze();};
  let modalOpen=!!document.querySelector('dialog[open], [aria-modal="true"]');
  const modalObserver=typeof MutationObserver==='undefined'?null:new MutationObserver(()=>{
    const next=!!document.querySelector('dialog[open], [aria-modal="true"]');
    if(next!==modalOpen){modalOpen=next;activity();}
  });
  // Child insertion catches portals/native dialogs; attributes are filtered to avoid observing our own styles.
  modalObserver?.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','aria-modal']});
  window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
  window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerout',leave);
  window.addEventListener('blur',activity);window.addEventListener('focus',activity);
  document.addEventListener('visibilitychange',activity);document.addEventListener('fullscreenchange',activity);
  document.addEventListener('focusin',activity);document.addEventListener('focusout',activity);
  clearGaze();activity();paint();
  return {
    action(action){if(disposed)return {...state};stop();state=actOnPet(state,action,box.width,now(),Math.random());paint();queue();return {...state};},
    engage(value){if(disposed)return;engaged=value;stop();last=painted=now();inspect();paint();if(!value)queue(120);},
    dispose(){if(disposed)return;disposed=true;stop();modalObserver?.disconnect();
      window.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('resize',resize);
      window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);
      window.removeEventListener('blur',activity);window.removeEventListener('focus',activity);
      document.removeEventListener('visibilitychange',activity);document.removeEventListener('fullscreenchange',activity);
      document.removeEventListener('focusin',activity);document.removeEventListener('focusout',activity);
    },
  };
}
