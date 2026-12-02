import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {MemoryRouter} from 'react-router-dom';
import {actOnPet,keepPetInBounds,newPet,parsePetCommand,petContext,petLimit,petReply,stepPet} from '../features/mascot/mascotBrain';
import {attachRoamingPet} from '../features/mascot/mascotRoaming';
import {RoamingMascot} from '../features/mascot/RoamingMascot';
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
 for(const [text,action] of [['Mây ơi, lại đây!','come'],['đi theo mình','come'],['Chơi bóng nhé','play'],['NGHỈ chút','rest'],['vuốt ve','greet'],['hello','greet']] as const)assert.equal(parsePetCommand(text),action);
 for(const text of ['', 'giải bài tập này', '<script>alert(1)</script>', 'history'])assert.equal(parsePetCommand(text),null);
 let s=actOnPet(newPet(400,0),'greet',400,0);assert.match(petReply('greet',s),/Mình là Mây/);
 s=actOnPet(s,'greet',400,1);assert.match(petReply('greet',s),/nhớ bạn vừa chào/);assert.equal(s.greetings,2);
 assert.match(petContext('/lop/6/geo6-b1'),/lớp 6/);assert.match(petContext('/on-tap'),/ôn tập/);assert.match(petContext('/atlat/g01'),/Atlat/);
 assert.equal(newPet(400,0).interactions,0,'new session has no persisted personal profile');
});

function fixture(){
 const keys=['window','document','performance','MutationObserver','Element'];const originals=new Map(keys.map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 const events=()=>({listeners:new Map<string,Set<(event:any)=>void>>(),addEventListener(type:string,fn:(event:any)=>void){if(!this.listeners.has(type))this.listeners.set(type,new Set());this.listeners.get(type)!.add(fn);},removeEventListener(type:string,fn:(event:any)=>void){this.listeners.get(type)?.delete(fn);},emit(type:string,e:any={}){this.listeners.get(type)?.forEach(fn=>fn(e));}});
 let clock=0,counter=0,focus=true,modal=false,width=351,obstruction=false;
 const frames=new Map<number,FrameRequestCallback>(),timers=new Map<number,{at:number;fn:()=>void}>(),observers:any[]=[],styles=new Map<string,string>();
 class Node {editable=false;inStage=false;closest(){return this.editable?this:null;}}
 const actor=Object.assign(new Node(),{inStage:true,dataset:{} as Record<string,string>,style:{setProperty:(k:string,v:string)=>styles.set(k,v),removeProperty:(k:string)=>styles.delete(k)},focus(){doc.activeElement=actor;},blur(){doc.activeElement=null;},matches:()=>doc.activeElement===actor});
 const stage=Object.assign(new Node(),{dataset:{} as Record<string,string>,style:{setProperty:(k:string,v:string)=>styles.set(k,v)},contains:(node:any)=>!!node?.inStage,getBoundingClientRect:()=>({left:12,top:690,bottom:800,width,height:110,right:12+width})});
 const control=new Node();control.editable=true;
 const win={...events(),visualViewport:events(),requestAnimationFrame:(fn:FrameRequestCallback)=>{frames.set(++counter,fn);return counter;},cancelAnimationFrame:(id:number)=>frames.delete(id),setTimeout:(fn:()=>void,ms:number)=>{timers.set(++counter,{at:clock+ms,fn});return counter;},clearTimeout:(id:number)=>timers.delete(id)};
 const doc={...events(),body:{},hidden:false,fullscreenElement:null as any,activeElement:null as any,hasFocus:()=>focus,querySelector:()=>modal?{}:null,elementsFromPoint:()=>obstruction?[actor,control]:[actor]};
 class Observer {disconnected=false;constructor(readonly fn:()=>void){observers.push(this);}observe(){}disconnect(){this.disconnected=true;}}
 const values={window:win,document:doc,performance:{now:()=>clock,measure(){},clearMeasures(){}},MutationObserver:Observer,Element:Node};
 for(const [k,v]of Object.entries(values))Object.defineProperty(globalThis,k,{configurable:true,value:v});
 return {stage:stage as unknown as HTMLElement,actor:actor as unknown as HTMLElement,win,doc,frames,timers,styles,observers,control,
  setWidth:(n:number)=>{width=n;win.emit('resize');},setFocus:(v:boolean)=>{focus=v;win.emit(v?'focus':'blur');},setModal:(v:boolean)=>{modal=v;observers.forEach(o=>o.fn());},setObstruction:(v:boolean)=>{obstruction=v;},
  move:(x=200,y=780,pointerType='mouse')=>win.emit('pointermove',{clientX:x,clientY:y,pointerType,preventDefault(){throw Error('must not intercept');}}),
  advance(ms:number){for(let end=clock+ms;clock<end;){clock=Math.min(end,clock+16);const fs=[...frames];frames.clear();fs.forEach(([,fn])=>fn(clock));for(const[id,t]of [...timers])if(t.at<=clock){timers.delete(id);t.fn();}}},
  pending:()=>frames.size+timers.size,restore(){for(const[k,v]of originals)if(v)Object.defineProperty(globalThis,k,v);else Reflect.deleteProperty(globalThis,k);}
 };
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
test('React pet offers accessible controls, short-command feedback, contextual hints and Escape focus return',async()=>{
 const f=fixture();let tree:any;
 const element=React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:false}},React.createElement(MemoryRouter,{initialEntries:['/lop/7']},React.createElement(RoamingMascot)));
 try{
  await act(async()=>{tree=create(element,{createNodeMock:(el:any)=>el.props.className==='ge-may-stage'?f.stage:el.props.className==='ge-may-actor'?f.actor:null});});
  const actor=()=>tree.root.findByProps({className:'ge-may-actor'});
  await act(async()=>actor().props.onClick());assert.equal(actor().props['aria-expanded'],true);assert.match(tree.root.findByProps({className:'ge-may-context'}).children.join(''),/lớp 7/);
  await act(async()=>tree.root.findAllByType('button').find((b:any)=>b.children.join('')==='Chơi bóng').props.onClick());assert.match(tree.root.findByProps({role:'status'}).children.join(''),/bóng/);
  await act(async()=>tree.root.findByType('input').props.onChange({target:{value:'Giải bài này'}}));
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.match(tree.root.findByProps({role:'status'}).children.join(''),/lệnh ngắn/);
  await act(async()=>tree.root.findByProps({className:'ge-may-stage'}).props.onKeyDown({key:'Escape',stopPropagation(){}}));assert.equal(actor().props['aria-expanded'],false);assert.equal(f.doc.activeElement,f.actor);
  await act(async()=>tree.unmount());tree=null;assert.equal(f.pending(),0);
 }finally{if(tree)await act(async()=>tree.unmount());f.restore();}
});
