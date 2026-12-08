import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {MemoryRouter,useNavigate} from 'react-router-dom';
import {actOnPet,keepPetInBounds,newPet,parsePetCommand,petContext,petLimit,petReply,stepPet} from '../features/mascot/mascotBrain';
import {attachRoamingPet} from '../features/mascot/mascotRoaming';
import {RoamingMascot} from '../features/mascot/RoamingMascot';
import {fallPet,releasePet,clampPetLift} from '../features/mascot/mascotPhysics';
import {petJoy,trackPetStudy,isPetStudyRoute,isPetLessonRoute,MAX_PET_JOY_TIME} from '../features/mascot/mascotStudy';
import {MascotPreferenceProvider,useMascotPreference,MASCOT_ENABLED_KEY} from '../features/mascot/MascotPreference';
import {catPose,releaseCat,stepCatMotion} from '../features/mascot/catMotion';
import {MascotDock} from '../features/mascot/MascotDock';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as any).IS_REACT_ACT_ENVIRONMENT=true;

test('autonomous walk starts immediately; all poses stay finite inside resized and narrow viewports',()=>{
 let state=newPet(351,0);state=stepPet(state,351,100,100,null,.5);assert(state.x>24);
 for(const width of [0,40,88,351,1000,NaN,Infinity]){
  let s=keepPetInBounds(state,width);
  for(let i=1;i<=600;i++){
   s=stepPet(s,width,i*50,50,i%2?1e5:-1e5,(i%97)/97);
   assert(Number.isFinite(s.x)&&Number.isFinite(s.target));assert(s.x>=0&&s.x<=petLimit(width));assert(s.target>=0&&s.target<=petLimit(width));assert(s.energy>=0&&s.energy<=100);
  }
 }
});
test('follow stops beside the cursor, playing has an expiry and rest recovers without changing study state',()=>{
 let s=actOnPet(newPet(900,0),'come',900,0);
 for(let i=1;i<200;i++)s=stepPet(s,900,i*50,50,500,.5);
 assert(Math.abs(s.x+44-500)>=90);assert.equal(s.mode,'follow');
 s=actOnPet(s,'play',900,10000,.8);assert.equal(s.mode,'play');assert.equal(s.target,petLimit(900)*.8);
 s=stepPet(s,900,19000,100,null,.5);assert.equal(s.mode,'roam');
 s=actOnPet({...s,energy:20},'rest',900,19000);const x=s.x;
 s=stepPet(s,900,20000,100,null,.5);assert.equal(s.x,x);assert(s.energy>20);
 s=stepPet(s,900,32000,100,null,.5);assert.equal(s.mode,'rest');
 const paused=stepPet(newPet(900,0),900,1000,100000,null,.5);assert(paused.x-24<=3.5,'no large clock-jump teleport');
});
test('commands understand Vietnamese accents; unknown input never masquerades as a generated AI answer',()=>{
 for(const [text,action] of [['Mèo ơi, lại đây!','come'],['đi theo mình','come'],['Chơi bóng nhé','play'],['NGHỈ chút','rest'],['vuốt ve','greet'],['hello','greet']] as const)assert.equal(parsePetCommand(text),action);
 for(const text of ['', 'giải bài tập này', '<script>alert(1)</script>', 'history'])assert.equal(parsePetCommand(text),null);
 let s=actOnPet(newPet(400,0),'greet',400,0);assert.match(petReply('greet',s),/Mình là mèo/);
 s=actOnPet(s,'greet',400,1);assert.match(petReply('greet',s),/nhớ bạn vừa chào/);assert.equal(s.greetings,2);
 assert.match(petContext('/lop/6/geo6-b1'),/lớp 6/);assert.match(petContext('/on-tap'),/ôn tập/);assert.match(petContext('/atlat/g01'),/Atlat/);
 assert.equal(newPet(400,0).interactions,0,'new session has no persisted personal profile');
});

function fixture(){
 const keys=['window','document','performance','MutationObserver','Element'];const originals=new Map(keys.map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 const events=()=>({listeners:new Map<string,Set<(event:any)=>void>>(),addEventListener(type:string,fn:(event:any)=>void){if(!this.listeners.has(type))this.listeners.set(type,new Set());this.listeners.get(type)!.add(fn);},removeEventListener(type:string,fn:(event:any)=>void){this.listeners.get(type)?.delete(fn);},emit(type:string,e:any={}){this.listeners.get(type)?.forEach(fn=>fn(e));}});
 let clock=0,counter=0,focus=true,modal=false,width=351,obstruction=false;
 const intervals=new Map<number,{at:number;ms:number;fn:()=>void}>(),frames=new Map<number,FrameRequestCallback>(),timers=new Map<number,{at:number;fn:()=>void}>(),observers:any[]=[],styles=new Map<string,string>();
 class Node {editable=false;inStage=false;type='text';getAttribute(name:string){return name==='type'?this.type:null;}closest(){return this.editable?this:null;}}
 const captures=new Set<number>(),captureOps:string[]=[];const stored=new Map<string,string>();let storageBlocked=false,captureBlocked=false;
 const actor=Object.assign(new Node(),{...events(),offsetHeight:116,setPointerCapture(id:number){if(captureBlocked)throw Error('unavailable');captures.add(id);captureOps.push('capture:'+id);},hasPointerCapture:(id:number)=>captures.has(id),releasePointerCapture(id:number){captures.delete(id);captureOps.push('release:'+id);},inStage:true,dataset:{} as Record<string,string>,style:{setProperty:(k:string,v:string)=>styles.set(k,v),removeProperty:(k:string)=>styles.delete(k)},focus(){doc.activeElement=actor;},blur(){doc.activeElement=null;},matches:()=>doc.activeElement===actor});
 const stage=Object.assign(new Node(),{dataset:{} as Record<string,string>,style:{setProperty:(k:string,v:string)=>styles.set(k,v)},contains:(node:any)=>!!node?.inStage,getBoundingClientRect:()=>({left:12,top:690,bottom:800,width,height:110,right:12+width})});
 const control=new Node();control.editable=true;
 const win={...events(),innerWidth:1024,innerHeight:800,visualViewport:{...events(),height:800,offsetTop:0},localStorage:{getItem:(key:string)=>{if(storageBlocked)throw Error('blocked');return stored.get(key)??null;},setItem:(key:string,value:string)=>{if(storageBlocked)throw Error('blocked');stored.set(key,value);}},setInterval:(fn:()=>void,ms:number)=>{intervals.set(++counter,{at:clock+ms,ms,fn});return counter;},clearInterval:(id:number)=>intervals.delete(id),requestAnimationFrame:(fn:FrameRequestCallback)=>{frames.set(++counter,fn);return counter;},cancelAnimationFrame:(id:number)=>frames.delete(id),setTimeout:(fn:()=>void,ms:number)=>{timers.set(++counter,{at:clock+ms,fn});return counter;},clearTimeout:(id:number)=>timers.delete(id)};
 const doc={...events(),body:{},hidden:false,fullscreenElement:null as any,activeElement:null as any,hasFocus:()=>focus,querySelector:()=>modal?{}:null,elementsFromPoint:()=>obstruction?[actor,control]:[actor]};
 class Observer {disconnected=false;constructor(readonly fn:()=>void){observers.push(this);}observe(){}disconnect(){this.disconnected=true;}}
 const values={window:win,document:doc,performance:{now:()=>clock,measure(){},clearMeasures(){}},MutationObserver:Observer,Element:Node};
 for(const [k,v]of Object.entries(values))Object.defineProperty(globalThis,k,{configurable:true,value:v});
 return {stage:stage as unknown as HTMLElement,actor:actor as unknown as HTMLElement,win,doc,frames,timers,intervals,styles,observers,control,captures,captureOps,stored,blockStorage:(value:boolean)=>{storageBlocked=value;},blockCapture:(value:boolean)=>{captureBlocked=value;},
  press:(id=1,x=80,y=740,pointerType='mouse')=>actor.emit('pointerdown',{pointerId:id,clientX:x,clientY:y,pointerType,button:0,isPrimary:true}),
  release:(id=1,type='pointerup')=>win.emit(type,{pointerId:id,type}),lost:(id=1)=>actor.emit('lostpointercapture',{pointerId:id,type:'lostpointercapture'}),
  setWidth:(n:number)=>{width=n;win.emit('resize');},setFocus:(v:boolean)=>{focus=v;win.emit(v?'focus':'blur');},setModal:(v:boolean)=>{modal=v;observers.forEach(o=>o.fn());},setObstruction:(v:boolean)=>{obstruction=v;},
  move:(x=200,y=780,pointerType='mouse',pointerId=1)=>win.emit('pointermove',{clientX:x,clientY:y,pointerType,pointerId,preventDefault(){throw Error('must not intercept');}}),
  advance(ms:number){for(let end=clock+ms;clock<end;){clock=Math.min(end,clock+16);const fs=[...frames];frames.clear();fs.forEach(([,fn])=>fn(clock));for(const[id,t]of [...timers])if(t.at<=clock){timers.delete(id);t.fn();}for(const t of intervals.values())if(t.at<=clock){t.at+=t.ms;t.fn();}}},
  now:()=>clock,pending:()=>frames.size+timers.size+intervals.size,restore(){for(const[k,v]of originals)if(v)Object.defineProperty(globalThis,k,v);else Reflect.deleteProperty(globalThis,k);}
 };
}

function assertIdleDesk(f:ReturnType<typeof fixture>){
 assert.equal(f.stage.dataset.pose,'study');
 assert.equal(f.frames.size,0,'a quiet lesson desk must not keep a RAF loop');
 assert(f.timers.size<=1,'at most one ambient decision timer may remain');
 assert.equal(f.intervals.size,0,'autonomy must not add a separate interval');
}

function waitFor(f:ReturnType<typeof fixture>,predicate:()=>boolean,maxMs=60000){
 for(let elapsed=0;elapsed<maxMs&&!predicate();elapsed+=80)f.advance(80);
 assert(predicate(),'expected a bounded autonomous phase transition');
}

test('roaming runtime auto walks, batches pointer bursts, sleeps while engaged and never accumulates frames',()=>{
 const f=fixture(),modes:string[]=[],pet=attachRoamingPet(f.stage,f.actor,false,m=>modes.push(m));
 try{
  f.advance(600);assert(parseFloat(f.styles.get('--may-x')!)>24);
  pet.engage(true);assert.equal(f.pending(),0);const before=f.styles.get('--may-x');
  for(let i=0;i<200;i++)f.move(i*10);assert.equal(f.frames.size,1);f.advance(80);assert.equal(f.pending(),0);assert.equal(f.styles.get('--may-x'),before);assert(f.styles.has('--mascot-eye-x'));
  pet.engage(false);pet.action('play');for(let i=0;i<20;i++){f.advance(60);assert(f.frames.size<=1);assert(f.timers.size<=1);}
  assert(modes.includes('play'));f.setWidth(92);assert(parseFloat(f.styles.get('--may-x')!)<=4);
 }finally{pet.dispose();f.restore();}
});
test('blur, hidden tabs, modals, fullscreen and unmount invalidate late callbacks and restart without catch-up',()=>{
 const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
 try{
  f.advance(200);f.move();const stale=[...f.frames.values()][0];const x=f.styles.get('--may-x');
  f.setFocus(false);assert.equal(f.pending(),0);stale?.(100000);assert.equal(f.styles.get('--may-x'),x);
  f.advance(10000);f.setFocus(true);const pending=f.pending();stale?.(100000);assert.equal(f.pending(),pending);f.advance(160);assert(Math.abs(parseFloat(f.styles.get('--may-x')!)-parseFloat(x!))<10);
  f.setModal(true);assert.equal(f.stage.dataset.suspended,'true');assert.equal(f.pending(),0);f.setModal(false);assert(f.pending()>0);
  f.doc.hidden=true;f.doc.emit('visibilitychange');assert.equal(f.pending(),0);f.doc.hidden=false;f.doc.emit('visibilitychange');
  f.doc.fullscreenElement={};f.doc.emit('fullscreenchange');assert.equal(f.pending(),0);f.doc.fullscreenElement=null;f.doc.emit('fullscreenchange');
  f.move();const late=[...f.frames.values()][0];pet.dispose();pet.dispose();late?.(999999);pet.engage(false);pet.action('play');assert.equal(f.pending(),0);assert(f.observers.every(o=>o.disconnected));
  assert.equal([...f.win.listeners.values(),...f.doc.listeners.values(),...f.win.visualViewport.listeners.values()].reduce((n,s)=>n+s.size,0),0);
 }finally{pet.dispose();f.restore();}
});
test('underlying controls remain clickable, external typing freezes travel and reduced motion has no animation loop',()=>{
 for(const reduced of [false,true]){
  const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,reduced,()=>{});
  try{
   f.setObstruction(true);pet.engage(true);assert.equal(f.actor.dataset.overControl,'true');
   f.setObstruction(false);pet.engage(false);f.doc.activeElement=f.control;f.doc.emit('focusin');const x=f.styles.get('--may-x');f.advance(1000);assert.equal(f.styles.get('--may-x'),x);assert.equal(f.stage.dataset.moving,'false');
   const next=pet.action('greet');assert.equal(next.greetings,1);
   if(reduced){assert.equal(f.pending(),0);f.move();assert.equal(f.pending(),0);assert(!f.styles.has('--mascot-eye-x'));}
  }finally{pet.dispose();f.restore();}
 }
});
test('React pet has no control menu; direct greeting, keyboard lift/drop and unmount remain accessible',async()=>{
 const f=fixture();let tree:any;
 const element=React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:false}},React.createElement(MemoryRouter,{initialEntries:['/lop/7']},React.createElement(MascotPreferenceProvider,null,React.createElement(RoamingMascot))));
 try{
  await act(async()=>{tree=create(element,{createNodeMock:(el:any)=>el.props.className==='ge-may-stage'?f.stage:el.props.className==='ge-may-actor'?f.actor:null});});
  const actor=()=>tree.root.findByProps({className:'ge-may-actor'});
  assert(!JSON.stringify(tree.toJSON()).includes('Mây'),'the visible and accessible UI has no old name');assert.equal(tree.root.findAllByType('form').length,0);assert.equal(tree.root.findAllByType('input').length,0);assert.equal(tree.root.findAllByType('button').length,1);
  await act(async()=>actor().props.onClick({detail:0}));assert.match(tree.root.findByProps({role:'status'}).children.join(''),/Chào bạn/);
  await act(async()=>actor().props.onKeyDown({key:'ArrowUp',preventDefault(){}}));assert(parseFloat(f.styles.get('--may-lift')!)>0);
  await act(async()=>actor().props.onKeyDown({key:'Enter',preventDefault(){},stopPropagation(){}}));assert.equal(f.stage.dataset.carrying,'false');
  await act(async()=>{f.advance(2500);});assert.equal(f.styles.get('--may-lift'),'0.00px');
  await act(async()=>tree.unmount());tree=null;assert.equal(f.pending(),0);assert.equal(f.captures.size,0);
 }finally{if(tree)await act(async()=>tree.unmount());f.restore();}
});

test('decorative fall accelerates downward, bounces softly and settles; bad clocks cannot teleport the pet',()=>{
 let fall=releasePet(600);const first=fallPet(fall,32);assert(first.height<600&&first.velocity>0);
 const later=fallPet(first,32);assert(first.height-later.height>600-first.height);
 let bounced=false;
 for(let i=0;i<200&&!fall.landed;i++){fall=fallPet(fall,16);bounced ||= fall.velocity<0;assert(fall.height>=0&&Number.isFinite(fall.height));}
 assert(bounced);assert(fall.landed);assert.equal(fall.height,0);assert.equal(fall.velocity,0);
 assert.deepEqual(releasePet(600,true),{height:0,velocity:0,bounces:0,landed:true});
 assert.equal(releasePet(NaN).height,0);assert.equal(clampPetLift(Infinity,600),0);
 assert(fallPet(releasePet(600),1e8).height>500,'large elapsed is capped');
});
test('mouse and touch drag across the viewport, clamp at edges, release capture, fall and resume without a menu',()=>{
 for(const type of ['mouse','touch']){
  const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
  try{
   f.press(1,80,740,type);assert(f.captures.has(1));f.advance(180);assert(pet.isLifted());
   f.move(180,100,type);f.advance(80);assert(parseFloat(f.styles.get('--may-lift')!)>500);assert.equal(f.stage.dataset.carrying,'true');
   f.move(10000,-1000,type);f.advance(80);assert.equal(parseFloat(f.styles.get('--may-x')!),263);assert(parseFloat(f.styles.get('--may-lift')!)<=676);
   f.release(2);assert(f.captures.has(1),'another pointer cannot release the grab');
   f.release(1);assert.equal(f.captures.size,0);assert(!pet.isLifted());assert(pet.suppressClick());
   const height=parseFloat(f.styles.get('--may-lift')!);f.advance(240);assert(parseFloat(f.styles.get('--may-lift')!)<height);
   f.advance(5000);assert.equal(f.styles.get('--may-lift'),'0.00px');assert.equal(f.stage.dataset.airborne,'false');
   const late=[...f.frames.values()][0];pet.dispose();late?.(1e9);assert.equal(f.pending(),0);
  }finally{pet.dispose();f.restore();}
 }
});
test('hold cancellation, lost capture, missing capture API and reduced motion never strand the pet above the page',()=>{
 for(const scenario of ['cancel','lost','blur','hidden','dispose','noCapture','reduced'] as const){
  const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,scenario==='reduced',()=>{});
  try{
   if(scenario==='noCapture')f.blockCapture(true);
   f.press();f.move(180,200,'touch');f.advance(80);assert(parseFloat(f.styles.get('--may-lift')!)>0);
   if(scenario==='lost')f.lost();else if(scenario==='blur')f.setFocus(false);
   else if(scenario==='hidden'){f.doc.hidden=true;f.doc.emit('visibilitychange');}
   else if(scenario==='dispose')pet.dispose();else f.release(1,scenario==='cancel'?'pointercancel':'pointerup');
   assert.equal(f.captures.size,0);
   if(scenario==='reduced')assert.equal(f.styles.get('--may-lift'),'0.00px');
   if(!['dispose','blur','hidden'].includes(scenario)){f.advance(5000);assert.equal(f.styles.get('--may-lift'),'0.00px');}
   pet.dispose();assert.equal(f.pending(),0);
  }finally{pet.dispose();f.restore();}
 }
});
test('a short click does not become a drag and late hold callbacks cannot revive a released or disabled pet',()=>{
 const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
 try{
  f.press();const hold=[...f.timers.values()].find(t=>t.at===160)?.fn;
  f.release();assert.equal(pet.suppressClick(),false);hold?.();assert.equal(pet.isLifted(),false);
  f.press();hold?.();assert.equal(pet.isLifted(),false,'an old hold cannot grab a new pointer session reusing the same ID');pet.dispose();hold?.();assert.equal(f.pending(),0);assert.equal(f.captures.size,0);
 }finally{pet.dispose();f.restore();}
});
test('foreground study grows joy, excludes hidden/non-study time, survives route cleanup and never punishes a break',()=>{
 const f=fixture(),memory={current:0},joys:number[]=[];
 let stop=trackPetStudy('/lop/6/geo6-b1',memory,n=>joys.push(n));
 try{
  f.advance(120000);assert.equal(petJoy(memory.current),1);
  f.doc.hidden=true;f.doc.emit('visibilitychange');const saved=memory.current;f.advance(120000);assert.equal(memory.current,saved);
  f.doc.hidden=false;f.doc.emit('visibilitychange');f.setFocus(false);f.advance(60000);assert.equal(memory.current,saved);
  f.setFocus(true);f.advance(360000);assert.equal(petJoy(memory.current),2);assert.equal(memory.current,MAX_PET_JOY_TIME);
  stop();stop();const kept=memory.current;stop=trackPetStudy('/',memory,()=>{});f.advance(60000);assert.equal(memory.current,kept);
  assert(isPetStudyRoute('/atlat/g01'));assert(!isPetStudyRoute('/404'));assert.deepEqual(joys,[0,1,2]);
 }finally{stop();assert.equal(f.intervals.size,0);f.restore();}
});
test('pet visibility can be disabled, remembered and restored even with blocked storage; study mood stays in memory',async()=>{
 const f=fixture();let tree:any,pref:ReturnType<typeof useMascotPreference>;
 function Probe(){pref=useMascotPreference();return React.createElement('button',{onClick:pref.toggle},String(pref.enabled));}
 try{
  await act(async()=>{tree=create(React.createElement(MascotPreferenceProvider,null,React.createElement(Probe)));});
  pref!.studyTime.current=120000;await act(async()=>pref!.toggle());assert.equal(pref!.enabled,false);assert.equal(f.stored.get(MASCOT_ENABLED_KEY),'0');assert.equal(pref!.studyTime.current,120000);
  await act(async()=>tree.unmount());await act(async()=>{tree=create(React.createElement(MascotPreferenceProvider,null,React.createElement(Probe)));});assert.equal(pref!.enabled,false);
  f.blockStorage(true);await act(async()=>pref!.toggle());assert.equal(pref!.enabled,true);await act(async()=>pref!.toggle());assert.equal(pref!.enabled,false);
  await act(async()=>tree.unmount());tree=null;assert.equal(f.win.listeners.get('storage')?.size,0);
 }finally{if(tree)await act(async()=>tree.unmount());f.restore();}
});

test('disabling the actual dock during a drag unmounts the pet and releases every capture/frame/interval; enabling restores its session joy',async()=>{
 const f=fixture();let tree:any;
 function Controls(){const p=useMascotPreference();return React.createElement(React.Fragment,null,React.createElement('button',{'data-toggle-pet':true,onClick:()=>{p.studyTime.current=120000;p.toggle();}},'toggle'),React.createElement(MascotDock));}
 const element=React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:false}},React.createElement(MemoryRouter,{initialEntries:['/lop/6']},React.createElement(MascotPreferenceProvider,null,React.createElement(Controls))));
 try{
  await act(async()=>{tree=create(element,{createNodeMock:(el:any)=>el.props.className==='ge-may-stage'?f.stage:el.props.className==='ge-may-actor'?f.actor:null});});
  assert.equal(tree.root.findAllByProps({className:'ge-may-actor'}).length,1);
  await act(async()=>{f.press();f.move(180,180);f.advance(80);});assert.equal(f.captures.size,1);
  await act(async()=>tree.root.findByProps({'data-toggle-pet':true}).props.onClick());
  assert.equal(tree.root.findAllByProps({className:'ge-may-actor'}).length,0);assert.equal(f.captures.size,0);assert.equal(f.pending(),0);
  await act(async()=>tree.root.findByProps({'data-toggle-pet':true}).props.onClick());assert.equal(tree.root.findByProps({className:'ge-may-stage'}).props['data-joy'],1);
  await act(async()=>tree.unmount());tree=null;assert.equal(f.pending(),0);
 }finally{if(tree)await act(async()=>tree.unmount());f.restore();}
});

test('high release claws first, slides slowly, falls feet first and settles once without bouncing or skipping phases',()=>{
 let motion=releaseCat(600),last=600;const phases=new Set([motion.phase]);
 for(let i=0;i<400&&motion.phase!=='ground';i++){
  motion=stepCatMotion(motion,16);phases.add(motion.phase);assert(motion.height<=last+1e-9);assert(motion.height>=0);last=motion.height;
  if(motion.phase==='scratch')assert.equal(catPose(motion,false),'scratch');
  if(motion.phase==='slide')assert(motion.velocity<=55);
  if(motion.phase==='fall'||motion.phase==='land')assert.equal(catPose(motion,false),'land');
 }
 assert.deepEqual([...phases],['scratch','slide','fall','land','ground']);assert.equal(motion.height,0);assert(motion.landed);
 assert.equal(releaseCat(50).phase,'fall');assert.equal(releaseCat(600,true).phase,'ground');assert.equal(releaseCat(NaN).phase,'ground');
 assert(stepCatMotion(releaseCat(600),1e8).ageMs<=100.0001,'throttled clocks cannot skip the clawing stage');
});
test('desk routing identifies actual lesson pages, keeping grade lists, review, models and foreign routes free to roam',()=>{
 for(const path of ['/lop/6/geo6-b1','/lop/12/geo12-b31/','/bai-hoc/geo8-b2'])assert(isPetLessonRoute(path),path);
 for(const path of ['/','/lop/6','/on-tap','/atlat/g01','/mo-hinh-3d/trai-dat','/lop/14/x','/lop/7/x/extra'])assert(!isPetLessonRoute(path),path);
});
test('real pointer runtime exposes claw/slide/four-paw landing poses then returns to its current lesson desk',()=>{
 const f=fixture(),poses:string[]=[],random=Math.random;Math.random=()=>.5;
 const pet=attachRoamingPet(f.stage,f.actor,false,()=>{},pose=>poses.push(pose));
 try{
  pet.setLesson(true);assertIdleDesk(f);const start=f.styles.get('--may-x');f.advance(5000);assert.equal(f.styles.get('--may-x'),start);assertIdleDesk(f);
  f.press();f.move(180,100);f.advance(80);f.release();assert.equal(f.stage.dataset.descent,'scratch');assert.equal(f.stage.dataset.pose,'scratch');
  const initial=parseFloat(f.styles.get('--may-lift')!);f.advance(800);assert(initial-parseFloat(f.styles.get('--may-lift')!)<8,'claws briefly hold position');
  const phases=new Set([f.stage.dataset.descent]);for(let i=0;i<300;i++){f.advance(16);phases.add(f.stage.dataset.descent);}
  assert(phases.has('slide')&&phases.has('fall')&&phases.has('land'));assertIdleDesk(f);assert.equal(f.styles.get('--may-lift'),'0.00px');assert(poses.includes('land'));
  pet.action('greet');f.advance(1000);assertIdleDesk(f);
  const atDesk=f.styles.get('--may-x');pet.setLesson(false);f.advance(3200);assert.notEqual(f.styles.get('--may-x'),atDesk,'a direct greeting finishes before autonomous walking resumes');
 }finally{pet.dispose();Math.random=random;f.restore();}
});
test('clawing interrupted by modal, blur or disposal never leaves stale frames or a floating cat on return',()=>{
 for(const reason of ['modal','blur','dispose']){
  const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
  try{
   pet.setLesson(true);f.press();f.move(180,150);f.advance(80);f.release();const late=[...f.frames.values()][0];assert.equal(f.stage.dataset.descent,'scratch');
   if(reason==='modal')f.setModal(true);else if(reason==='blur')f.setFocus(false);else pet.dispose();
   assert.equal(f.pending(),0);late?.(100000);assert.equal(f.pending(),0);
   if(reason==='modal')f.setModal(false);else if(reason==='blur')f.setFocus(true);
   if(reason!=='dispose'){assertIdleDesk(f);assert.equal(f.styles.get('--may-lift'),'0.00px');}
  }finally{pet.dispose();f.restore();}
 }
});
test('lesson navigation updates the real SVG desk automatically and removes the name badge from every rendered pose',async()=>{
 const f=fixture();let tree:any,navigate:ReturnType<typeof useNavigate>;
 function Screen(){navigate=useNavigate();return React.createElement(RoamingMascot);}
 const element=React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:false}},React.createElement(MemoryRouter,{initialEntries:['/lop/6/geo6-b1']},React.createElement(MascotPreferenceProvider,null,React.createElement(Screen))));
 try{
  await act(async()=>{tree=create(element,{createNodeMock:(el:any)=>el.props.className==='ge-may-stage'?f.stage:el.props.className==='ge-may-actor'?f.actor:null});});
  assert.equal(tree.root.findByProps({'data-mascot-species':'tabby-cat'}).props['data-cat-pose'],'study');assert(!JSON.stringify(tree.toJSON()).includes('Mây'));
  await act(async()=>{navigate!('/lop/6');});assert.equal(tree.root.findByProps({'data-mascot-species':'tabby-cat'}).props['data-cat-pose'],'idle');
  await act(async()=>{navigate!('/bai-hoc/geo7-b1');});assert.equal(tree.root.findByProps({'data-mascot-species':'tabby-cat'}).props['data-cat-pose'],'study');
  await act(async()=>tree.unmount());tree=null;assert.equal(f.pending(),0);
 }finally{if(tree)await act(async()=>tree.unmount());f.restore();}
});

test('text entry suspends the companion on desktop and compact screens; blur restores it without changing the preference',()=>{
 const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
 try{
  Object.assign(f.win,{innerWidth:375});f.doc.activeElement=f.control;f.doc.emit('focusin');
  assert.equal(f.stage.dataset.suspended,'true');assert.equal(f.frames.size,0);assert.equal(f.timers.size,0);
  f.control.type='radio';f.doc.emit('focusin');assert.equal(f.stage.dataset.suspended,'false');
  f.control.type='text';Object.assign(f.win,{innerWidth:1024});f.win.visualViewport.height=500;f.win.visualViewport.emit('resize');
  assert.equal(f.stage.dataset.suspended,'true');assert.equal(f.frames.size,0);
  f.win.visualViewport.height=800;f.win.visualViewport.emit('resize');assert.equal(f.stage.dataset.suspended,'true');assert.equal(f.pending(),0);
  f.doc.activeElement=null;f.doc.emit('focusout');assert.equal(f.stage.dataset.suspended,'false');
 }finally{pet.dispose();f.restore();}
});

test('a nearby pointer first annoys the cat, then it retreats; pointer bursts share one scheduler',()=>{
 const f=fixture(),emotions:string[]=[],pet=attachRoamingPet(f.stage,f.actor,false,()=>{},()=>{},emotion=>emotions.push(emotion));
 try{
  for(let i=0;i<200;i++)f.move(80,742);
  assert.equal(f.frames.size,1);assert.equal(f.timers.size,0);
  f.advance(1400);
  assert(emotions.includes('annoyed'),'proximity has visible feedback before the retreat');
  assert.equal(f.stage.dataset.mode,'avoid');assert.equal(f.stage.dataset.emotion,'annoyed');
  assert(parseFloat(f.styles.get('--may-x')!)>24,'the cat moves away rather than trapping the pointer');
  assert(f.frames.size<=1&&f.timers.size<=1);
  f.move(1000,100);f.advance(8500);assert.notEqual(f.stage.dataset.mode,'avoid','the break is finite');
 }finally{pet.dispose();assert.equal(f.pending(),0);f.restore();}
});

test('four quick pettings cause a finite retreat and further pettings do not extend its deadline',()=>{
 const f=fixture(),random=Math.random;Math.random=()=>.5;
 const pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
 try{
  for(let i=0;i<3;i++){assert.equal(pet.action('greet').mode,'greet');f.advance(100);}
  const retreat=pet.action('greet');assert.equal(retreat.mode,'avoid');assert.equal(retreat.emotion,'annoyed');
  f.advance(600);assert.notEqual(f.styles.get('--may-x'),'24.00px');
  const extra=pet.action('greet');assert.equal(extra.mode,'avoid');assert.equal(extra.until,retreat.until);assert.equal(extra.avoidUntil,retreat.avoidUntil);
  f.advance(8500);assert.notEqual(f.stage.dataset.mode,'avoid');
 }finally{pet.dispose();Math.random=random;f.restore();}
});

test('butterfly and bird hunts progress through crouch, chase and pounce then return to a quiet lesson desk',()=>{
 const random=Math.random;
 try{for(const [value,kind]of [[.96,'butterfly'],[.99,'bird']]as const){
  const f=fixture(),poses:string[]=[],emotions:string[]=[],preys:(string|null)[]=[];
  Math.random=()=>value;
  const pet=attachRoamingPet(f.stage,f.actor,false,()=>{},pose=>poses.push(pose),emotion=>emotions.push(emotion),prey=>preys.push(prey));
  try{
   pet.setLesson(true);assertIdleDesk(f);
   waitFor(f,()=>f.stage.dataset.mode==='stalk');
   assert.equal(f.stage.dataset.pose,'crouch');assert.equal(f.stage.dataset.prey,kind);
   const x=parseFloat(f.styles.get('--may-prey-x')!);assert(Number.isFinite(x)&&x>=0&&x<=351-36);
   assert(Number.isFinite(parseFloat(f.styles.get('--may-prey-lift')!)));
   const start=f.now();waitFor(f,()=>f.stage.dataset.mode==='pounce',6000);assert(f.now()-start<6000);
   assert.equal(f.stage.dataset.pose,'pounce');assert(poses.includes('crouch'));
   waitFor(f,()=>f.stage.dataset.mode==='study',2000);
   assert.equal(f.stage.dataset.prey,'none');assertIdleDesk(f);
   assert(preys.includes(kind));assert.equal(preys[preys.length-1],null);
   assert(preys.length<=4&&emotions.length<12,'React callbacks report transitions, not every animation frame');
  }finally{pet.dispose();assert.equal(f.pending(),0);f.restore();}
 }}finally{Math.random=random;}
});

test('sleep lies still without idle RAF, wakes on proximity and returns to its lesson context',()=>{
 const f=fixture(),random=Math.random;Math.random=()=>0;
 const pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
 try{
  pet.setLesson(true);waitFor(f,()=>f.stage.dataset.mode==='sleep');
  assert.equal(f.stage.dataset.pose,'sleep');assert.equal(f.stage.dataset.emotion,'sleepy');assert.equal(f.frames.size,0);assert(f.timers.size<=1);
  const x=f.styles.get('--may-x');f.advance(1200);assert.equal(f.styles.get('--may-x'),x);assert.equal(f.frames.size,0);
  f.move(12+parseFloat(x!)+44,742);f.advance(160);assert.equal(f.stage.dataset.mode,'watch');assert.equal(f.stage.dataset.emotion,'startled');
  f.move(1000,100);f.advance(1800);assertIdleDesk(f);
 }finally{pet.dispose();Math.random=random;f.restore();}
});

test('prey clears on narrow resize and interruptions cancel its callbacks without replay on resume',()=>{
 const random=Math.random;Math.random=()=>.99;
 try{for(const reason of ['narrow','typing','modal','hidden','fullscreen','dispose']as const){
  const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
  try{
   pet.setLesson(true);waitFor(f,()=>f.stage.dataset.mode==='stalk');const late=[...f.frames.values()][0];
   if(reason==='narrow')f.setWidth(110);
   else if(reason==='typing'){f.doc.activeElement=f.control;f.doc.emit('focusin');}
   else if(reason==='modal')f.setModal(true);
   else if(reason==='hidden'){f.doc.hidden=true;f.doc.emit('visibilitychange');}
   else if(reason==='fullscreen'){f.doc.fullscreenElement={};f.doc.emit('fullscreenchange');}
   else pet.dispose();
   if(reason==='narrow')f.advance(160);
   if(reason!=='dispose')assert.equal(f.stage.dataset.prey,'none',reason);
   if(reason!=='narrow'){
    assert.equal(f.pending(),0,reason);late?.(1000000);assert.equal(f.pending(),0,'a stale hunting frame cannot restart the scheduler');
   }
   if(reason==='modal')f.setModal(false);
   else if(reason==='hidden'){f.doc.hidden=false;f.doc.emit('visibilitychange');}
   else if(reason==='fullscreen'){f.doc.fullscreenElement=null;f.doc.emit('fullscreenchange');}
   else if(reason==='typing'){f.doc.activeElement=null;f.doc.emit('focusout');}
   if(!['dispose','narrow'].includes(reason)){assert.equal(f.stage.dataset.prey,'none');assertIdleDesk(f);}
  }finally{pet.dispose();f.restore();}
 }}finally{Math.random=random;}
});

test('reduced motion keeps autonomous prey, sleeping travel and proximity timers inactive',()=>{
 const f=fixture(),random=Math.random;Math.random=()=>.99;
 const pet=attachRoamingPet(f.stage,f.actor,true,()=>{});
 try{
  pet.setLesson(true);f.move(80,742);f.advance(120000);assertIdleDesk(f);assert.equal(f.pending(),0);assert.equal(f.stage.dataset.prey,'none');
  for(let i=0;i<4;i++)pet.action('greet');assert.equal(f.pending(),0);assert.equal(f.stage.dataset.moving,'false');
  pet.dispose();f.move(80,742);assert.equal(f.pending(),0);
 }finally{pet.dispose();Math.random=random;f.restore();}
});

test('the rendered prey stays decorative, ambient moods stay silent and overpetting uses a gentle direct reply',async()=>{
 const f=fixture(),random=Math.random;Math.random=()=>.99;let tree:any;
 const element=React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:false}},React.createElement(MemoryRouter,{initialEntries:['/lop/6/geo6-b1']},React.createElement(MascotPreferenceProvider,null,React.createElement(RoamingMascot))));
 try{
  await act(async()=>{tree=create(element,{createNodeMock:(el:any)=>el.props.className==='ge-may-stage'?f.stage:el.props.className==='ge-may-actor'?f.actor:null});});
  await act(async()=>{waitFor(f,()=>f.stage.dataset.mode==='stalk');});
  const prey=tree.root.findByProps({className:'ge-may-prey'});assert.equal(String(prey.props['aria-hidden']),'true');
  assert.equal(tree.root.findAllByType('button').length,1,'prey does not become a focus target');
  assert.equal(tree.root.findByProps({role:'status'}).children.join(''),'','ambient movement does not announce every transition');
  const joy=tree.root.findByProps({className:'ge-may-stage'}).props['data-joy'];
  for(let i=0;i<4;i++)await act(async()=>tree.root.findByProps({className:'ge-may-actor'}).props.onClick({detail:0}));
  assert.equal(tree.root.findByProps({className:'ge-may-stage'}).props['data-mode'],'avoid');
  assert.equal(tree.root.findByProps({'data-mascot-species':'tabby-cat'}).props['data-cat-emotion'],'annoyed');
  assert.equal(tree.root.findAllByProps({className:'ge-may-prey'}).length,0);
  assert.match(tree.root.findByProps({role:'status'}).children.join(''),/yên tĩnh/);
  assert.equal(tree.root.findByProps({className:'ge-may-stage'}).props['data-joy'],joy,'a retreat does not punish study progress');
  assert(!JSON.stringify(tree.toJSON()).includes('Mây'));
  await act(async()=>tree.unmount());tree=null;assert.equal(f.pending(),0);
 }finally{if(tree)await act(async()=>tree.unmount());Math.random=random;f.restore();}
});

test('scrolling beneath a quiet desk refreshes control hit-testing in one batched frame',()=>{
 const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
 try{
  pet.setLesson(true);assertIdleDesk(f);assert.equal(f.actor.dataset.overControl,'false');
  f.setObstruction(true);for(let i=0;i<100;i++)f.win.emit('scroll');
  assert.equal(f.frames.size,1);assert.equal(f.timers.size,0);
  f.advance(80);assert.equal(f.actor.dataset.overControl,'true');assertIdleDesk(f);
  f.setObstruction(false);f.win.emit('scroll');f.advance(80);assert.equal(f.actor.dataset.overControl,'false');assertIdleDesk(f);
 }finally{pet.dispose();assert.equal(f.pending(),0);assert.equal(f.win.listeners.get('scroll')?.size,0);f.restore();}
});

test('old cursor positions do not start a later chase and pickup clears the previous gaze',()=>{
 const f=fixture(),original=Math.random;Math.random=()=>.7;const pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
 try{
  f.move(330,742);f.advance(17000);assert.notEqual(f.stage.dataset.mode,'chase');
  f.move(330,100);f.advance(80);assert(f.styles.has('--mascot-eye-x'));
  f.press();assert.equal(f.styles.has('--mascot-eye-x'),false);f.release();
 }finally{pet.dispose();Math.random=original;assert.equal(f.pending(),0);f.restore();}
});

test('reduced-motion scroll inspection still yields controls without starting autonomous motion',()=>{
 const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,true,()=>{});
 try{
  const x=f.styles.get('--may-x');f.setObstruction(true);f.win.emit('scroll');assert.equal(f.frames.size,1);
  f.advance(100);assert.equal(f.actor.dataset.overControl,'true');assert.equal(f.styles.get('--may-x'),x);assert.equal(f.pending(),0);
 }finally{pet.dispose();assert.equal(f.pending(),0);f.restore();}
});

test('double click and unmodified P invite a finite toy game; repeated or browser shortcut keys do not prolong or start it',async()=>{
 const f=fixture(),random=Math.random;Math.random=()=>.5;let tree:any;
 const element=React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:false}},React.createElement(MemoryRouter,{initialEntries:['/lop/6/geo6-b1']},React.createElement(MascotPreferenceProvider,null,React.createElement(RoamingMascot))));
 try{
  await act(async()=>{tree=create(element,{createNodeMock:(el:any)=>el.props.className==='ge-may-stage'?f.stage:el.props.className==='ge-may-actor'?f.actor:null});});
  const actor=()=>tree.root.findByProps({className:'ge-may-actor'}),mode=()=>tree.root.findByProps({className:'ge-may-stage'}).props['data-mode'];
  // Native dblclick follows two click events; preserve their real ordering.
  await act(async()=>actor().props.onClick({detail:1}));await act(async()=>actor().props.onClick({detail:2}));
  await act(async()=>actor().props.onDoubleClick({detail:2}));
  assert.equal(mode(),'play');assert.equal(String(tree.root.findByProps({className:'ge-may-ball'}).props['aria-hidden']),'true');
  assert.match(tree.root.findByProps({role:'status'}).children.join(''),/bóng|chơi/);
  assert.equal(tree.root.findAllByType('button').length,1);assert.equal(tree.root.findAllByType('form').length,0);
  await act(async()=>{f.advance(9000);});assert.equal(mode(),'study');
  for(const modifier of ['ctrlKey','metaKey','altKey']){
   let prevented=false;await act(async()=>actor().props.onKeyDown({key:'p',[modifier]:true,preventDefault(){prevented=true;},stopPropagation(){}}));
   assert.equal(prevented,false,modifier);assert.equal(mode(),'study');
  }
  let prevented=false;await act(async()=>actor().props.onKeyDown({key:'P',preventDefault(){prevented=true;},stopPropagation(){}}));
  assert(prevented);assert.equal(mode(),'play');
  await act(async()=>{f.advance(1000);});
  await act(async()=>actor().props.onKeyDown({key:'p',repeat:true,preventDefault(){},stopPropagation(){}}));
  await act(async()=>{f.advance(7600);});assert.equal(mode(),'study','repeat does not extend the8.5s game');
  await act(async()=>tree.unmount());tree=null;assert.equal(f.pending(),0);
 }finally{if(tree)await act(async()=>tree.unmount());Math.random=random;f.restore();}
});

test('a toy invitation does not cancel an overpetting break or interfere with keyboard carry and drop',async()=>{
 const f=fixture(),random=Math.random;Math.random=()=>.5;let tree:any;
 const element=React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:false}},React.createElement(MemoryRouter,{initialEntries:['/lop/6/geo6-b1']},React.createElement(MascotPreferenceProvider,null,React.createElement(RoamingMascot))));
 try{
  await act(async()=>{tree=create(element,{createNodeMock:(el:any)=>el.props.className==='ge-may-stage'?f.stage:el.props.className==='ge-may-actor'?f.actor:null});});
  const actor=()=>tree.root.findByProps({className:'ge-may-actor'}),mode=()=>tree.root.findByProps({className:'ge-may-stage'}).props['data-mode'];
  for(let i=0;i<4;i++)await act(async()=>actor().props.onClick({detail:1}));assert.equal(mode(),'avoid');
  await act(async()=>actor().props.onDoubleClick({detail:2}));assert.equal(mode(),'avoid');
  await act(async()=>actor().props.onKeyDown({key:'p',preventDefault(){},stopPropagation(){}}));assert.equal(mode(),'avoid');
  await act(async()=>{f.doc.hidden=true;f.doc.emit('visibilitychange');});
  await act(async()=>{f.doc.hidden=false;f.doc.emit('visibilitychange');});assert.equal(mode(),'study');
  await act(async()=>actor().props.onKeyDown({key:'p',preventDefault(){},stopPropagation(){}}));assert.equal(mode(),'study');
  assert.match(tree.root.findByProps({role:'status'}).children.join(''),/yên tĩnh/,'a resumed desk does not report a game that the remaining cooldown rejected');
  await act(async()=>{f.advance(8500);});assert.equal(mode(),'study','toy requests do not extend the quiet break');
  await act(async()=>actor().props.onKeyDown({key:'ArrowUp',preventDefault(){}}));const lift=f.styles.get('--may-lift');assert.equal(f.stage.dataset.carrying,'true');
  await act(async()=>actor().props.onKeyDown({key:'p',preventDefault(){},stopPropagation(){}}));assert.equal(f.stage.dataset.carrying,'true');assert.equal(f.styles.get('--may-lift'),lift);assert.notEqual(mode(),'play');
  await act(async()=>actor().props.onDoubleClick({detail:2}));assert.equal(f.stage.dataset.carrying,'true');assert.equal(f.styles.get('--may-lift'),lift);
  await act(async()=>actor().props.onKeyDown({key:'Escape',preventDefault(){},stopPropagation(){}}));assert.equal(f.stage.dataset.carrying,'false');
  await act(async()=>{f.advance(2500);});assert.equal(f.styles.get('--may-lift'),'0.00px');
  await act(async()=>tree.unmount());tree=null;assert.equal(f.pending(),0);
 }finally{if(tree)await act(async()=>tree.unmount());Math.random=random;f.restore();}
});

test('a reduced-motion toy invitation stays still, ends once and its sole timer cannot survive interruption',()=>{
 for(const reason of ['deadline','scroll','route','press','modal','hidden','typing','dispose'] as const){
  const f=fixture(),pet=attachRoamingPet(f.stage,f.actor,true,()=>{});
  try{
   pet.setLesson(true);const x=f.styles.get('--may-x');pet.action('play');assert.equal(f.stage.dataset.mode,'play');assert.equal(f.frames.size,0);assert.equal(f.timers.size,1);
   f.advance(1000);assert.equal(f.styles.get('--may-x'),x);assert.equal(f.stage.dataset.moving,'false');
   const stale=[...f.timers.values()][0]?.fn;
   if(reason==='deadline'){f.advance(8000);assert.equal(f.stage.dataset.mode,'study');assert.equal(f.pending(),0);}
   else if(reason==='scroll'){f.win.emit('scroll');f.advance(80);assert.equal(f.frames.size,0);assert.equal(f.timers.size,1,'inspection preserves the play deadline');f.advance(8000);assert.equal(f.stage.dataset.mode,'study');assert.equal(f.pending(),0);}
   else if(reason==='route'){pet.setLesson(false);f.advance(8000);assert.notEqual(f.stage.dataset.mode,'play');assert.equal(f.pending(),0);}
   else if(reason==='press'){f.press();assert.notEqual(f.stage.dataset.mode,'play');f.advance(180);assert(pet.isLifted());stale?.();assert(pet.isLifted(),'an old toy deadline cannot drop a held cat');f.release();assert.equal(f.captures.size,0);}
   else if(reason==='modal')f.setModal(true);
   else if(reason==='hidden'){f.doc.hidden=true;f.doc.emit('visibilitychange');}
   else if(reason==='typing'){f.doc.activeElement=f.control;f.doc.emit('focusin');}
   else pet.dispose();
   assert.equal(f.pending(),0,reason);stale?.();assert.equal(f.pending(),0,'a stale play deadline cannot restart scheduling');assert.equal(f.styles.get('--may-x'),x);
  }finally{pet.dispose();assert.equal(f.pending(),0);f.restore();}
 }
});


test('new ambient gestures remain stationary with one deadline timer and return to their current lesson context',()=>{
 const random=Math.random;
 try{for(const lesson of [false,true])for(const [i,mode]of ['stretch','groom','roll','yawn','shake'].entries()){
  const f=fixture(),poses:string[]=[];Math.random=()=>lesson?.2025+i*.005:.22+i*.04;
  const pet=attachRoamingPet(f.stage,f.actor,false,()=>{},pose=>poses.push(pose));
  try{
   if(lesson)pet.setLesson(true);
   waitFor(f,()=>f.stage.dataset.mode===mode);assert.equal(f.stage.dataset.pose,mode==='shake'?'idle':mode);
   assert.equal(f.frames.size,0);assert.equal(f.timers.size,1);assert.equal(f.intervals.size,0);
   const x=f.styles.get('--may-x');f.advance(700);assert.equal(f.styles.get('--may-x'),x);assert.equal(f.frames.size,0);
   waitFor(f,()=>f.stage.dataset.mode===(lesson?'study':'rest'),5000);
   assert.equal(f.styles.get('--may-x'),x);assert.equal(f.frames.size,0);assert(f.timers.size<=1);assert(poses.includes(mode==='shake'?'idle':mode));
   if(lesson)assertIdleDesk(f);
  }finally{pet.dispose();assert.equal(f.pending(),0);f.restore();}
 }}finally{Math.random=random;}
});

test('new gesture deadlines are canceled by blocked states and cannot replay after resume or dispose',()=>{
 const random=Math.random;
 try{for(const [i,mode]of ['stretch','groom','roll','yawn','shake'].entries())for(const reason of ['modal','hidden','typing','dispose']){
  const f=fixture();Math.random=()=>.2025+i*.005;const pet=attachRoamingPet(f.stage,f.actor,false,()=>{});
  try{
   pet.setLesson(true);waitFor(f,()=>f.stage.dataset.mode===mode);const stale=[...f.timers.values()][0]?.fn;
   if(reason==='modal')f.setModal(true);
   else if(reason==='hidden'){f.doc.hidden=true;f.doc.emit('visibilitychange');}
   else if(reason==='typing'){f.doc.activeElement=f.control;f.doc.emit('focusin');}
   else pet.dispose();
   assert.equal(f.pending(),0);stale?.();assert.equal(f.pending(),0,'late ambient deadline is inert');
   if(reason==='modal')f.setModal(false);
   else if(reason==='hidden'){f.doc.hidden=false;f.doc.emit('visibilitychange');}
   else if(reason==='typing'){f.doc.activeElement=null;f.doc.emit('focusout');}
   if(reason!=='dispose')assertIdleDesk(f);
  }finally{pet.dispose();assert.equal(f.pending(),0);f.restore();}
 }}finally{Math.random=random;}
});
