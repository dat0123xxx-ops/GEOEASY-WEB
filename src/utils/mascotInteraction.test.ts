import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {attachMascotPointer,mascotGaze} from '../features/mascot/mascotPointer';
import {GeoMascot} from '../features/mascot/GeoMascot';
import {FeedbackContext} from '../components/ui/InteractionFeedback';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const rect={left:400,top:100,width:144,height:152,right:544,bottom:252};
function fixture(mode:'normal'|'missingObserver'|'blockedObserver'|'missingFrame'='normal'){
 const original=new Map(['window','document','IntersectionObserver'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const events=()=>({listeners:new Map<string,Set<(event:any)=>void>>(),addEventListener(type:string,fn:(event:any)=>void){if(!this.listeners.has(type))this.listeners.set(type,new Set());this.listeners.get(type)!.add(fn);},removeEventListener(type:string,fn:(event:any)=>void){this.listeners.get(type)?.delete(fn);},emit(type:string,event:any={}){this.listeners.get(type)?.forEach(fn=>fn(event));}});
 const frames=new Map<number,FrameRequestCallback>(),styles=new Map<string,string>(),observers:any[]=[];
 let counter=0,system=false,reads=0;
 const node={isConnected:true,style:{setProperty:(key:string,value:string)=>styles.set(key,value),removeProperty:(key:string)=>styles.delete(key)},getBoundingClientRect(){reads++;return rect;}};
 class Observer{disconnected=false;constructor(readonly callback:(entries:any[])=>void){if(mode==='blockedObserver')throw Error('blocked');observers.push(this);}observe(){}disconnect(){this.disconnected=true;}deliver(visible=true){this.callback([{isIntersecting:visible}]);}}
 const win={...events(),innerWidth:1200,innerHeight:800,matchMedia:()=>({matches:system}),...(mode==='missingObserver'?{}:{IntersectionObserver:Observer}),...(mode==='missingFrame'?{}:{requestAnimationFrame:(fn:FrameRequestCallback)=>{frames.set(++counter,fn);return counter;}}),cancelAnimationFrame:(id:number)=>frames.delete(id)};
 const doc={...events(),hidden:false,documentElement:{dataset:{geMotion:'full'}}};
 for(const [key,value]of Object.entries({window:win,document:doc,IntersectionObserver:Observer}))Object.defineProperty(globalThis,key,{configurable:true,value});
 return{node:node as unknown as HTMLElement,win,doc,frames,styles,observers,get reads(){return reads;},setReduced(value:boolean){system=value;doc.documentElement.dataset.geMotion=value?'reduced':'full';},move(x=10000,y=10000,pointerType='mouse'){win.emit('pointermove',{clientX:x,clientY:y,pointerType,preventDefault(){throw Error('must not capture pointer');}});},flush(){const current=[...frames];frames.clear();current.forEach(([,fn])=>fn(100));},restore(){for(const[key,value]of original)if(value)Object.defineProperty(globalThis,key,value);else Reflect.deleteProperty(globalThis,key);}};
}

test('mascot gaze is bounded around its own portrait and invalid geometry returns neutral',()=>{
 assert(Object.values(mascotGaze(rect.left+rect.width/2,rect.top+rect.height*.42,rect)).every(value=>Math.abs(value)<1e-9));
 assert.deepEqual(mascotGaze(1e6,-1e6,rect),{x:3.5,y:-2.5,headX:2,headY:-1.5,turn:4});
 for(const value of [NaN,Infinity])assert.deepEqual(mascotGaze(value,0,rect),{x:0,y:0,headX:0,headY:0,turn:0});
 assert.deepEqual(mascotGaze(100,100,{...rect,width:0}),{x:0,y:0,headX:0,headY:0,turn:0});
});

test('pointer bursts share one frame, never intercept clicks and leave no idle animation loop',()=>{
 const f=fixture(),stop=attachMascotPointer(f.node);
 try{
  for(let i=0;i<200;i++)f.move(i*100,i*100);
  assert.equal(f.frames.size,1);assert.equal(f.reads,0);f.flush();assert.equal(f.reads,1);
  assert.equal(f.styles.get('--mascot-eye-x'),'3.50px');assert.equal(f.styles.get('--mascot-turn'),'4.00deg');assert.equal(f.frames.size,0);
  f.move(0,0,'touch');assert.equal(f.frames.size,0);f.setReduced(true);f.move();assert.equal(f.frames.size,0);
 }finally{stop();f.restore();}
});

test('offscreen, blur, hidden state and disposal invalidate pending gaze callbacks and release all listeners',()=>{
 const f=fixture(),stop=attachMascotPointer(f.node);
 try{
  f.move();const stale=[...f.frames.values()][0];f.observers[0].deliver(false);assert.equal(f.frames.size,0);
  f.observers[0].deliver(true);f.move(-1000,0);stale(0);assert.equal(f.frames.size,1);assert.equal(f.styles.size,0);f.flush();assert.equal(f.styles.get('--mascot-eye-x'),'-3.50px');
  f.move();const blurFrame=[...f.frames.values()][0];f.win.emit('blur');blurFrame(0);assert.equal(f.styles.size,0);assert.equal(f.frames.size,0);
  f.move();f.doc.hidden=true;f.doc.emit('visibilitychange');f.move();assert.equal(f.frames.size,0);
  f.doc.hidden=false;f.doc.emit('visibilitychange');assert.equal(f.frames.size,0);f.move();const late=[...f.frames.values()][0];
  stop();stop();late(0);f.observers[0].deliver();f.move();assert.equal(f.frames.size,0);assert.equal(f.styles.size,0);assert(f.observers[0].disconnected);
  assert.equal([...f.win.listeners.values(),...f.doc.listeners.values()].reduce((n,s)=>n+s.size,0),0);
 }finally{stop();f.restore();}
});

test('missing or blocked observer uses visible bounds; missing frame support keeps a static usable fallback',()=>{
 for(const mode of ['missingObserver','blockedObserver','missingFrame'] as const){const f=fixture(mode),stop=attachMascotPointer(f.node);try{f.move();f.flush();assert.equal(f.styles.size,mode==='missingFrame'?0:5);}finally{stop();f.restore();}}
});

test('the real mascot responds to native button activation and Escape; device reduction stops gaze without hiding the companion',async()=>{
 const f=fixture();let tree:any;
 const element=(reducedMotion:boolean)=>React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion}},React.createElement(GeoMascot));
 try{
  await act(async()=>{tree=create(element(false),{createNodeMock:(el:any)=>el.type==='button'?f.node:null});});
  const button=()=>tree.root.findByType('button'),speech=()=>tree.root.findByProps({role:'status'}).children.join('');
  assert.match(button().props['aria-label'],/Chào mèo/);assert.equal(speech(),'');
  await act(async()=>button().props.onClick());assert.match(speech(),/Mình là mèo/);
  await act(async()=>button().props.onClick());assert.match(speech(),/con trỏ/);
  f.move();assert.equal(f.frames.size,1);await act(async()=>tree.update(element(true)));assert.equal(f.frames.size,0);assert.equal(f.styles.size,0);
  await act(async()=>button().props.onClick());assert.match(speech(),/Trái Đất/);
  await act(async()=>tree.root.findByType('figure').props.onKeyDown({key:'Escape'}));assert.equal(speech(),'');assert(button());
  await act(async()=>tree.unmount());tree=null;assert.equal([...f.win.listeners.values(),...f.doc.listeners.values()].reduce((n,s)=>n+s.size,0),0);
 }finally{if(tree)await act(async()=>tree.unmount());f.restore();}
});
