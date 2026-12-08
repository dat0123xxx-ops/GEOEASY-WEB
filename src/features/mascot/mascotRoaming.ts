import {actOnPet,keepPetInBounds,newPet,petLimit,petIsMoving,petAmbientPose,stepPet,type PetAction,type PetMode,type PetEmotion,type PetPrey,type PetState} from './mascotBrain';
import {mascotGaze} from './mascotPointer';
import {clampPetLift} from './mascotPhysics';
import {catPose,releaseCat,stepCatMotion,type CatMotion,type CatPose} from './catMotion';
import type {PetJoy} from './mascotStudy';

export interface PetRuntime {
  action:(action:PetAction)=>PetState; engage:(value:boolean)=>void; dispose:()=>void;
  nudge:(x:number,lift:number)=>void; drop:()=>void; isLifted:()=>boolean;
  suppressClick:()=>boolean; setJoy:(joy:PetJoy)=>void;setLesson:(active:boolean)=>void;
}
/** Autonomous travel and drag/fall share one frame scheduler; pointer capture starts on the pet only. */
export function attachRoamingPet(stage:HTMLElement,actor:HTMLElement,reduced:boolean,onMode:(mode:PetMode)=>void,onPose:(pose:CatPose)=>void=()=>{},onEmotion:(emotion:PetEmotion)=>void=()=>{},onPrey:(kind:PetPrey['kind']|null)=>void=()=>{}):PetRuntime {
  const hasFrames=typeof window.requestAnimationFrame==='function';reduced=reduced||!hasFrames;
  let disposed=false,engaged=false,frame:number|null=null,timer:number|null=null,generation=0;
  let box=stage.getBoundingClientRect(),state=newPet(box.width,performance.now()),point:{x:number;y:number;at:number}|null=null;
  let last=performance.now(),painted=last,reported:PetMode|null=null,inspected=-Infinity,suspended=false,gazeDirty=false,joy:PetJoy=0;
  let fall:CatMotion=releaseCat(0),keyboardLift=false,holdTimer:number|null=null,suppressUntil=0,lesson=false,reportedPose:CatPose|null=null;
  type Grab={id:number;startX:number;startY:number;x:number;y:number;offsetX:number;offsetY:number;held:boolean};
  let grab:Grab|null=null;
  let measuredHeight=actor.offsetHeight||116,reportedEmotion:PetEmotion|null=null,reportedPrey:PetPrey['kind']|null=null;
  const now=()=>performance.now();
  const actorHeight=()=>measuredHeight;
  const maxLift=()=>Math.max(0,box.bottom-actorHeight()-(window.visualViewport?.offsetTop||0)-8);
  const clearGaze=()=>{point=null;['--mascot-eye-x','--mascot-eye-y','--mascot-head-x','--mascot-head-y','--mascot-turn'].forEach(key=>actor.style.removeProperty(key));};
  const stop=()=>{generation++;if(frame!==null)window.cancelAnimationFrame(frame);if(timer!==null)window.clearTimeout(timer);frame=timer=null;};
  const typing=()=>{
    const element=document.activeElement;
    if(!(element instanceof Element)||stage.contains(element))return false;
    const field=element.closest('input,textarea,select,[contenteditable="true"]');
    return !!field&&!/^(radio|checkbox|range|color|file|button|submit|reset|hidden)$/.test(field.getAttribute('type')??'');
  };
  const blocked=()=>document.hidden||!document.hasFocus()||!!document.fullscreenElement||!!document.querySelector('dialog[open], [aria-modal="true"]')||typing();
  const flying=()=>!fall.landed&&!grab&&!keyboardLift;
  const baseEmotion=():PetEmotion=>joy===2?'happy':joy===1?'curious':'grumpy';
  const settleMind=()=>{state={...state,mode:lesson?'study':'rest',target:state.x,emotion:baseEmotion(),prey:null,nearMs:0,until:now()+(lesson?36000:4000)};};
  const inspect=()=>{
    const over=!grab&&[8,44,80].some(x=>[20,56,94].some(y=>{
      const nodes=document.elementsFromPoint?.(box.left+state.x+x,box.bottom-fall.height-y)??[];
      return nodes.some(node=>!stage.contains(node)&&!!node.closest('a[href],button,input,textarea,select,canvas,iframe,[role="button"],[contenteditable="true"]'));
    }));
    actor.dataset.overControl=String(!!over);
  };
  const paint=()=>{
    if(disposed)return;
    actor.style.setProperty('--may-x',`${state.x.toFixed(2)}px`);
    actor.style.setProperty('--may-lift',`${fall.height.toFixed(2)}px`);
    actor.style.setProperty('--may-facing',String(state.direction));
    stage.style.setProperty('--may-ball-x',`${state.target.toFixed(2)}px`);
    const ambient=petAmbientPose(state);
    const pose=fall.landed&&!grab&&!keyboardLift?(ambient!=='idle'?ambient:catPose(fall,lesson&&!petIsMoving(state)&&state.mode!=='play'&&state.mode!=='shake')):catPose(fall,false);
    stage.dataset.pose=pose;stage.dataset.descent=fall.phase;
    const emotion=grab?.held||keyboardLift?'startled':state.emotion;stage.dataset.emotion=emotion;
    const prey=!reduced&&!suspended&&!typing()&&!grab&&!keyboardLift&&fall.landed?state.prey:null;
    stage.dataset.prey=prey?.kind??'none';
    if(prey){stage.style.setProperty('--may-prey-x',`${Math.max(0,Math.min(box.width-36,prey.x-18)).toFixed(2)}px`);stage.style.setProperty('--may-prey-lift',`${Math.min(maxLift(),prey.height).toFixed(2)}px`);}
    if(reportedPrey!==(prey?.kind??null)){reportedPrey=prey?.kind??null;onPrey(reportedPrey);}
    if(reportedEmotion!==emotion){reportedEmotion=emotion;onEmotion(emotion);}
    stage.dataset.mode=state.mode;stage.dataset.airborne=String(!!grab&&(grab.held||fall.height>0)||keyboardLift||flying()&&fall.phase!=='land');
    stage.dataset.carrying=String(!!grab?.held||keyboardLift);
    stage.dataset.moving=String(!reduced&&!engaged&&!suspended&&!typing()&&!grab&&!keyboardLift&&fall.landed&&petIsMoving(state));
    if(!reduced&&point){
      const gaze=mascotGaze(point.x,point.y,{left:box.left+state.x,top:box.bottom-fall.height-actorHeight(),width:88,height:93});
      const values=[gaze.x*state.direction,gaze.y,gaze.headX*state.direction,gaze.headY,gaze.turn*state.direction];
      ['--mascot-eye-x','--mascot-eye-y','--mascot-head-x','--mascot-head-y','--mascot-turn'].forEach((key,i)=>actor.style.setProperty(key,`${values[i].toFixed(2)}${i===4?'deg':'px'}`));
    }
    gazeDirty=false;
    if(reported!==state.mode){reported=state.mode;onMode(state.mode);}
    if(reportedPose!==pose){reportedPose=pose;onPose(pose);}
  };
  const updateGrab=()=>{
    if(!grab?.held)return;
    state={...state,mode:'curious',emotion:'startled',prey:null,nearMs:0};
    state.x=Math.max(0,Math.min(petLimit(box.width),grab.x-box.left-grab.offsetX));state.target=state.x;
    fall={phase:'held',height:clampPetLift(box.bottom-actorHeight()-(grab.y-grab.offsetY),maxLift()),velocity:0,ageMs:0,landed:false};
    actor.dataset.overControl='false';
  };
  const queue=(delay=0)=>{
    if(disposed||blocked()||!hasFrames)return;
    if(reduced&&!grab?.held&&!gazeDirty&&!(delay&&state.mode==='play'))return;
    if(engaged&&!gazeDirty&&!grab?.held&&!flying())return;
    if(frame!==null||timer!==null)return;
    const ticket=++generation;
    if(delay)timer=window.setTimeout(()=>{if(ticket!==generation||disposed)return;timer=null;tick(now());},delay);
    else frame=window.requestAnimationFrame(time=>{if(ticket!==generation||disposed)return;frame=null;tick(time);});
  };
  const tick=(time:number)=>{
    if(disposed)return;
    if(blocked()){activity();return;}
    if(time-painted<32){queue();return;}
    const elapsed=Math.max(0,Math.min(100,time-last));last=painted=time;
    if(grab?.held)updateGrab();
    else if(flying()){
      fall=stepCatMotion(fall,elapsed);
      if(fall.landed){settleMind();engaged=false;}
    }else if(reduced&&state.mode==='play'&&time>=state.until)settleMind();
    else if(!reduced&&!grab&&!keyboardLift&&!engaged&&!typing()){
      const recent=point&&time-point.at<6000?point:null;
      const pointer=recent&&recent.y>box.bottom-180?recent.x-box.left:null;
      const near=!!recent&&Math.hypot(recent.x-box.left-state.x-44,recent.y-box.bottom+58)<90;
      state=stepPet(state,box.width,time,elapsed,pointer,Math.random(),joy,{near,lesson});
    }
    if(time-inspected>350){inspect();inspected=time;}
    paint();
    if(grab?.held||keyboardLift)return;
    const moving=flying()||!reduced&&fall.landed&&(petIsMoving(state)||!!state.prey||state.nearMs>0)&&!typing();
    if(!engaged||flying())queue(moving?0:Math.max(100,state.until-time));
  };
  const clearHold=()=>{if(holdTimer!==null)window.clearTimeout(holdTimer);holdTimer=null;};
  const releaseCapture=(id:number)=>{try{if(actor.hasPointerCapture?.(id))actor.releasePointerCapture(id);}catch{/* Window listeners still provide a release fallback. */}};
  const settle=()=>{clearHold();const previous=grab;grab=null;keyboardLift=false;fall=releaseCat(0);if(previous)releaseCapture(previous.id);engaged=false;state={...state,prey:null,nearMs:0};};
  const drop=()=>{
    if(disposed)return;
    stop();clearHold();if(grab?.held)updateGrab();
    const previous=grab;grab=null;keyboardLift=false;if(previous)releaseCapture(previous.id);
    fall=releaseCat(fall.height,reduced);engaged=false;last=painted=now();inspect();paint();queue();
  };
  const resize=()=>{
    if(disposed)return;
    if(blocked()!==suspended){activity();return;}
    measuredHeight=actor.offsetHeight||116;
    const viewport=window.visualViewport;
    const inset=viewport?.height?Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop):0;
    stage.style.setProperty('--may-viewport-inset',`${inset}px`);
    box=stage.getBoundingClientRect();state=keepPetInBounds(state,box.width);
    fall.height=clampPetLift(fall.height,maxLift());paint();
  };
  function activity(){
    if(disposed)return;
    stop();suspended=blocked();stage.dataset.suspended=String(suspended);stage.dataset.moving='false';
    if(suspended){if(grab||keyboardLift||flying())suppressUntil=now()+500;settle();settleMind();clearGaze();}
    last=painted=now();
    if(!suspended){if(lesson&&state.mode==='study')state={...state,until:last+36000};resize();inspect();queue(100);}else paint();
  }
  const move=(event:PointerEvent)=>{
    if(disposed)return;
    if(grab&&event.pointerId===grab.id){
      grab.x=event.clientX;grab.y=event.clientY;
      if(!grab.held&&Math.hypot(grab.x-grab.startX,grab.y-grab.startY)>=6){grab.held=true;clearHold();}
      if(grab.held){if(timer!==null){window.clearTimeout(timer);timer=null;generation++;}if(hasFrames)queue();else{updateGrab();paint();}}
      return;
    }
    if(reduced||event.pointerType==='touch')return;
    point={x:event.clientX,y:event.clientY,at:now()};gazeDirty=true;
    if(timer!==null){window.clearTimeout(timer);timer=null;generation++;}
    queue();
  };
  const down=(event:PointerEvent)=>{
    if(disposed||blocked()||grab||event.isPrimary===false||event.button!==0)return;
    stop();clearHold();clearGaze();keyboardLift=false;engaged=true;
    grab={id:event.pointerId,startX:event.clientX,startY:event.clientY,x:event.clientX,y:event.clientY,offsetX:event.clientX-box.left-state.x,offsetY:event.clientY-(box.bottom-actorHeight()-fall.height),held:false};
    try{actor.setPointerCapture?.(event.pointerId);}catch{/* Continue with window pointer listeners. */}
    if(state.mode==='play')settleMind();
    state={...state,prey:null,nearMs:0};
    const heldGrab=grab;
    holdTimer=window.setTimeout(()=>{if(disposed||grab!==heldGrab||blocked())return;holdTimer=null;grab.held=true;updateGrab();paint();},160);
    paint();
  };
  const up=(event:PointerEvent)=>{
    if(!grab||event.pointerId!==grab.id)return;
    if(grab.held||event.type==='pointercancel'||event.type==='lostpointercapture')suppressUntil=now()+500;
    drop();
  };
  const leave=(event:PointerEvent)=>{if(event.relatedTarget===null)clearGaze();};
  const scroll=()=>{if(disposed||blocked())return;if(!hasFrames){inspect();return;}inspected=-Infinity;gazeDirty=true;if(timer!==null){window.clearTimeout(timer);timer=null;generation++;}queue();};
  const noNativeDrag=(event:DragEvent)=>event.preventDefault();
  let modalOpen=!!document.querySelector('dialog[open], [aria-modal="true"]');
  const modalObserver=typeof MutationObserver==='undefined'?null:new MutationObserver(()=>{
    const next=!!document.querySelector('dialog[open], [aria-modal="true"]');if(next!==modalOpen){modalOpen=next;activity();}
  });
  modalObserver?.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','aria-modal']});
  actor.addEventListener('pointerdown',down);actor.addEventListener('lostpointercapture',up);actor.addEventListener('dragstart',noNativeDrag);
  window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);window.visualViewport?.addEventListener('scroll',resize);
  window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerout',leave);window.addEventListener('scroll',scroll,{capture:true,passive:true});
  window.addEventListener('blur',activity);window.addEventListener('focus',activity);
  document.addEventListener('visibilitychange',activity);document.addEventListener('fullscreenchange',activity);
  document.addEventListener('focusin',activity);document.addEventListener('focusout',activity);
  clearGaze();activity();paint();
  return {
    action(action){if(disposed)return {...state};stop();state=actOnPet(state,action,box.width,now(),Math.random());paint();queue(reduced&&state.mode==='play'?Math.max(100,state.until-now()):0);return {...state};},
    engage(value){if(disposed)return;engaged=value;stop();last=painted=now();inspect();paint();if(!value)queue(120);},
    nudge(x,lift){if(disposed||blocked()||grab)return;stop();keyboardLift=true;state={...state,mode:'curious',emotion:'startled',prey:null,nearMs:0};state.x=Math.max(0,Math.min(petLimit(box.width),state.x+x));state.target=state.x;fall={phase:'held',height:clampPetLift(fall.height+lift,maxLift()),velocity:0,ageMs:0,landed:false};actor.dataset.overControl='false';paint();},
    setLesson(active){if(disposed||active===lesson)return;lesson=active;stop();if(active&&fall.landed&&!grab&&!keyboardLift)settleMind();else if(!active&&state.mode==='study')state={...state,mode:'roam',target:petLimit(box.width)*.65,until:now()+5000};paint();queue(state.mode==='study'||reduced&&state.mode==='play'?Math.max(100,state.until-now()):0);},
    drop,isLifted:()=>!!grab?.held||keyboardLift,suppressClick:()=>now()<suppressUntil,setJoy(value){joy=value;if(['roam','study','rest'].includes(state.mode))state={...state,emotion:baseEmotion()};paint();},
    dispose(){if(disposed)return;disposed=true;stop();settle();modalObserver?.disconnect();
      actor.removeEventListener('pointerdown',down);actor.removeEventListener('lostpointercapture',up);actor.removeEventListener('dragstart',noNativeDrag);
      window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
      window.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('scroll',resize);
      window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);window.removeEventListener('scroll',scroll,true);
      window.removeEventListener('blur',activity);window.removeEventListener('focus',activity);
      document.removeEventListener('visibilitychange',activity);document.removeEventListener('fullscreenchange',activity);
      document.removeEventListener('focusin',activity);document.removeEventListener('focusout',activity);
    },
  };
}
