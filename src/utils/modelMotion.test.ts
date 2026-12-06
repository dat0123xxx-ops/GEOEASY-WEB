import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React,{useRef,useState} from 'react';
import {createRequire,registerHooks} from 'node:module';
import {useAnimationClock} from '../features/modelMotion/useAnimationClock';
import {useEarthSession} from '../features/earthSystems3d/useEarthSession';
import {createEarthState} from './earthLearningSession';
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {TectonicPlayback}=await import('../features/earthSystems3d/TectonicSimulation');
const {WeatherPlayback}=await import('../features/earthSystems3d/WeatherLearning');after(()=>css.deregister());
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const save=(keys:string[])=>new Map(keys.map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
const restore=(originals:Map<string,PropertyDescriptor|undefined>)=>{for(const [k,v]of originals)if(v)Object.defineProperty(globalThis,k,v);else Reflect.deleteProperty(globalThis,k);};

test('the motion clock ignores a queued frame immediately after hide or leaving view, before React commits the pause',async()=>{
 const originals=save(['document','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame']);
 const listeners=new Map<string,()=>void>(),frames=new Map<number,(time:number)=>void>(),observers:any[]=[],deltas:number[]=[];let nextId=0,tree:any;
 const doc={hidden:false,addEventListener:(key:string,callback:()=>void)=>listeners.set(key,callback),removeEventListener:(key:string)=>listeners.delete(key)};
 Object.defineProperties(globalThis,{
  document:{configurable:true,value:doc},
  IntersectionObserver:{configurable:true,value:class{callback:any;constructor(callback:any){this.callback=callback;observers.push(this);}observe(){}disconnect(){}}},
  requestAnimationFrame:{configurable:true,value:(callback:(time:number)=>void)=>{frames.set(++nextId,callback);return nextId;}},
  cancelAnimationFrame:{configurable:true,value:(id:number)=>frames.delete(id)},
 });
 function Harness(){const target=useRef<HTMLElement>(null);useAnimationClock({playing:true,reducedMotion:false,target,onFrame:dt=>deltas.push(dt)});return React.createElement('section',{ref:target});}
 const fire=(time:number)=>{const pending=[...frames.values()];frames.clear();pending.forEach(callback=>callback(time));};
 try{
  await act(async()=>{tree=create(React.createElement(Harness),{createNodeMock:()=>({})});});
  await act(async()=>fire(0));await act(async()=>fire(40));assert.equal(deltas.length,1);
  // Both events share one task: the old RAF runs before the React effect can cancel it.
  await act(async()=>{doc.hidden=true;listeners.get('visibilitychange')!();fire(80);});
  assert.equal(deltas.length,1,'hidden time must not advance even one queued simulation step');assert.equal(frames.size,0);
  await act(async()=>{doc.hidden=false;listeners.get('visibilitychange')!();});
  await act(async()=>fire(100000));await act(async()=>fire(100040));assert.equal(deltas.length,2);assert.equal(deltas[1],.04);
  await act(async()=>{observers[0].callback([{isIntersecting:false}]);fire(100080);});
  assert.equal(deltas.length,2,'leaving view must suppress the already queued frame');assert.equal(frames.size,0);
  await act(async()=>observers[0].callback([{isIntersecting:true}]));
  await act(async()=>fire(200000));await act(async()=>fire(200040));assert.equal(deltas.length,3);assert.equal(deltas[2],.04);
  await act(async()=>tree.unmount());tree=null;
  observers[0].callback([{isIntersecting:true}]);assert.equal(frames.size,0);
 }finally{if(tree)await act(async()=>tree.unmount());restore(originals);}
});
test('completed restored processes restart once on entry, while a manual seek to the end stays paused',async()=>{
 for(const module of ['plates','atmosphere'] as const){let latest:any,tree:any;
  function Harness(){const [state,setState]=useState(()=>({...createEarthState(module,module==='plates'?'collision':'formation'),progress:1}));latest=state;return React.createElement(module==='plates'?TectonicPlayback:WeatherPlayback,{state,onChange:setState,reducedMotion:false});}
  try{await act(async()=>{tree=create(React.createElement(Harness));});assert.equal(latest.progress,0);const range=tree.root.findAllByType('input').find((n:any)=>n.props.type==='range');assert(range);await act(async()=>range.props.onChange({target:{value:'100'}}));assert.equal(latest.progress,1);assert(tree.root.findAllByType('button').some((n:any)=>(n.children??[]).some((c:any)=>typeof c==='object'&&c.children?.includes('Phát tiếp'))));}
  finally{if(tree)await act(async()=>tree.unmount());}
 }
});
test('bounded motion clock pauses outside/hidden, ignores old callbacks and resumes without adding hidden time',async()=>{
 const originals=save(['document','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame']),listeners=new Map(),frames=new Map<number,(t:number)=>void>(),observers:any[]=[],deltas:number[]=[];let id=0,tree:any,api:any;
 const doc={hidden:false,addEventListener:(k:string,f:any)=>listeners.set(k,f),removeEventListener:(k:string)=>listeners.delete(k)};
 Object.defineProperties(globalThis,{document:{configurable:true,value:doc},IntersectionObserver:{configurable:true,value:class{callback:any;closed=false;constructor(callback:any){this.callback=callback;observers.push(this);}observe(){}disconnect(){this.closed=true;}}},requestAnimationFrame:{configurable:true,value:(cb:any)=>{frames.set(++id,cb);return id;}},cancelAnimationFrame:{configurable:true,value:(id:number)=>frames.delete(id)}});
 function Harness(props:{playing:boolean;reducedMotion:boolean}){const target=useRef<HTMLElement>(null);api=useAnimationClock({...props,target,onFrame:dt=>deltas.push(dt)});return React.createElement('section',{ref:target});}
 const tick=async(time:number)=>{const current=[...frames.values()];frames.clear();await act(async()=>current.forEach(f=>f(time)));};
 try{
  await act(async()=>{tree=create(React.createElement(Harness,{playing:true,reducedMotion:false}),{createNodeMock:()=>({})});});assert(api.running);await tick(0);await tick(16);assert.equal(deltas.length,0);await tick(34);assert.equal(deltas.length,1);assert(Math.abs(deltas[0]-.034)<1e-8);
  const stale=[...frames.values()][0];doc.hidden=true;await act(async()=>listeners.get('visibilitychange')());assert.equal(frames.size,0);assert(!api.running);stale(50000);assert.equal(frames.size,0);
  doc.hidden=false;await act(async()=>listeners.get('visibilitychange')());await tick(100000);assert.equal(deltas.length,1);await tick(100040);assert.equal(deltas.length,2);assert(Math.abs(deltas[1]-.04)<1e-8);
  await act(async()=>observers[0].callback([{isIntersecting:false}]));assert.equal(frames.size,0);await act(async()=>observers[0].callback([{isIntersecting:true}]));await tick(200000);await tick(205000);assert.equal(deltas.at(-1),.1);
  await act(async()=>tree.update(React.createElement(Harness,{playing:false,reducedMotion:false})));assert.equal(frames.size,0);await act(async()=>tree.update(React.createElement(Harness,{playing:true,reducedMotion:true})));assert.equal(frames.size,0);
 }finally{if(tree)await act(async()=>tree.unmount());assert.equal(frames.size,0);assert.equal(listeners.size,0);assert(observers.every(o=>o.closed));restore(originals);}
});
test('animated earth sessions checkpoint the latest state instead of writing on every frame and flush on hide/unmount',async()=>{
 const originals=save(['window','document','setTimeout','clearTimeout']),timers=new Map<number,()=>void>(),listeners=new Map(),writes:{key:string;value:string}[]=[];let next=0,tree:any,api:any;
 const store={getItem:()=>null,setItem:(key:string,value:string)=>writes.push({key,value}),removeItem(){}},doc={hidden:false,addEventListener:(k:string,f:any)=>listeners.set(k,f),removeEventListener:(k:string)=>listeners.delete(k)};
 Object.defineProperties(globalThis,{window:{configurable:true,value:{sessionStorage:store}},document:{configurable:true,value:doc},setTimeout:{configurable:true,value:(cb:any,ms:number)=>{assert.equal(ms,750);timers.set(++next,cb);return next;}},clearTimeout:{configurable:true,value:(id:number)=>timers.delete(id)}});
 function Harness(){api=useEarthSession('atmosphere');return React.createElement('div');}
 try{await act(async()=>{tree=create(React.createElement(Harness));});for(let i=1;i<=20;i++)await act(async()=>api.setState((s:any)=>({...s,progress:i/20})));assert.equal(writes.length,0);assert.equal(timers.size,1);
  await act(async()=>{const callbacks=[...timers.values()];timers.clear();callbacks.forEach(f=>f());});assert.equal(writes.length,1);assert.equal(JSON.parse(writes[0].value).state.progress,1);
  await act(async()=>api.setState((s:any)=>({...s,progress:.45})));doc.hidden=true;await act(async()=>listeners.get('visibilitychange')());assert.equal(timers.size,0);assert.equal(JSON.parse(writes.at(-1)!.value).state.progress,.45);
  const count=writes.length;await act(async()=>tree.unmount());tree=null;assert.equal(writes.length,count+1);assert.equal(JSON.parse(writes.at(-1)!.value).state.progress,.45);assert.equal(new Set(writes.map(w=>w.key)).size,1);
 }finally{if(tree)await act(async()=>tree.unmount());restore(originals);}
});
