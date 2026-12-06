import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire,registerHooks} from 'node:module';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import type {EarthSceneState} from '../types/earthSystems';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
// Keep the panel, both process controls, and their shared clock real. Only the
// renderer's availability contract is a fixture; this does not exercise a GPU.
const hook=registerHooks({load:(url,context,next)=>{
 if(url.endsWith('.css'))return{format:'module',shortCircuit:true,source:''};
 if(!url.endsWith('/EarthScene.tsx'))return next(url,context);
 return{format:'module',shortCircuit:true,source:`import React,{forwardRef,useEffect,useImperativeHandle,useRef} from 'react';
 export const EarthScene=forwardRef(function EarthScene(props,ref){
  const owner=globalThis.__earthSystemsPlayback,record=useRef({props,closed:false});record.current.props=props;
  useImperativeHandle(ref,()=>({zoom(){},rotate(){},reset(){}}),[]);
  useEffect(()=>{owner.instances.push(record.current);props.onAvailabilityChange?.(false);props.onRunningChange?.(false);return()=>{record.current.closed=true;};},[]);
  return React.createElement('div',{'data-fixture':'earth-renderer'});
 });`};
}});
const {EarthSystemsPanel}=await import('../features/earthSystems3d/EarthSystemsPanel');
after(()=>hook.deregister());
type Kind='plates'|'atmosphere';
const textOf=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(textOf).join('');

async function fixture(module:Kind){
 const keys=['document','window','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame','__earthSystemsPlayback'];
 const originals=new Map(keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const listeners=new Map<string,Set<()=>void>>(),frames=new Map<number,(time:number)=>void>(),observers:any[]=[];
 const owner:any={instances:[]},store=new Map<string,string>();let frameId=0,tree:any;
 const doc={hidden:false,body:{style:{overflow:''}},addEventListener:(key:string,callback:()=>void)=>{const set=listeners.get(key)??new Set();set.add(callback);listeners.set(key,set);},removeEventListener:(key:string,callback:()=>void)=>{const set=listeners.get(key);set?.delete(callback);if(!set?.size)listeners.delete(key);}};
 Object.defineProperties(globalThis,{
  document:{configurable:true,value:doc},
  window:{configurable:true,value:{sessionStorage:{getItem:(key:string)=>store.get(key)??null,setItem:(key:string,value:string)=>store.set(key,value),removeItem:(key:string)=>store.delete(key)}}},
  __earthSystemsPlayback:{configurable:true,value:owner},
  IntersectionObserver:{configurable:true,value:class{callback:any;closed=false;constructor(callback:any){this.callback=callback;observers.push(this);}observe(){}disconnect(){this.closed=true;}}},
  requestAnimationFrame:{configurable:true,value:(callback:(time:number)=>void)=>{frames.set(++frameId,callback);return frameId;}},
  cancelAnimationFrame:{configurable:true,value:(id:number)=>frames.delete(id)},
 });
 const restore=()=>{for(const [key,value] of originals)if(value)Object.defineProperty(globalThis,key,value);else Reflect.deleteProperty(globalThis,key);};
 try{
  await act(async()=>{tree=create(React.createElement(FeedbackContext.Provider,{value:{reducedMotion:false,notify(){}}},React.createElement(EarthSystemsPanel,{module,focus:module==='plates'?'subduction':'formation'})),{createNodeMock:()=>({closest:()=>null})});});
  const latest=()=>owner.instances.at(-1).props;
  const bar=()=>tree.root.findByProps({className:'ge-model-playback'});
  const playback=()=>bar().findByType('button');
  const process=()=>tree.root.findByProps({className:module==='plates'?'ge-tectonic-playback':'ge-weather-playback'});
  const state=():EarthSceneState=>latest().state;
  const question=()=>tree.root.findByProps({className:'ge-earth-check'});
  return{tree,doc,frames,observers,latest,bar,playback,process,state,question,
   status:()=>textOf(bar().findByProps({role:'status'})),
   async ready(){await act(async()=>latest().onAvailabilityChange(true));},
   async fail(){await act(async()=>{latest().onAvailabilityChange(false);latest().onRunningChange(false);latest().onPause();});},
   async toggle(){assert(!playback().props.disabled);await act(async()=>playback().props.onClick());},
   async seek(value:number){await act(async()=>process().findByType('input').props.onChange({target:{value:String(value)}}));},
   async tick(time:number){const pending=[...frames.values()];frames.clear();await act(async()=>pending.forEach(callback=>callback(time)));},
   async intersect(value:boolean){await act(async()=>observers.filter(observer=>!observer.closed).forEach(observer=>observer.callback([{isIntersecting:value}])));},
   async hidden(value:boolean){await act(async()=>{doc.hidden=value;[...(listeners.get('visibilitychange')??[])].forEach(callback=>callback());});},
   async close(){try{await act(async()=>tree.unmount());assert.equal(frames.size,0);assert.equal(listeners.size,0);assert(observers.every(observer=>observer.closed));assert(owner.instances.every((instance:any)=>instance.closed));}finally{restore();}},
  };
 }catch(error){if(tree)await act(async()=>tree.unmount());restore();throw error;}
}

for(const module of ['plates','atmosphere'] as const){
 test(`${module} process waits for readiness and failed scene retry requires explicit play while preserving observations and answers`,async()=>{
  const f=await fixture(module);
  try{
   assert.equal(f.playback().props.disabled,true);assert.equal(f.frames.size,0);assert.match(f.status(),/chưa sẵn sàng/);
   await act(async()=>f.playback().props.onClick());await f.tick(10000);assert.equal(f.state().progress,0,'global callback also rejects playback before renderer readiness');
   await f.ready();assert.equal(f.playback().props.disabled,false);assert.equal(f.frames.size,1);assert.equal(f.status(),'Đang phát');
   await f.tick(20000);await f.tick(20100);assert(f.state().progress>0);
   // An actual observation choice pauses through the parent callback/effect.
   if(module==='plates'){
    const choices=f.tree.root.findByProps({'aria-label':'Chú giải cơ chế kiến tạo'}).findAllByType('button');
    await act(async()=>choices[0].props.onClick());assert(f.state().tectonicFeature);
   }else{
    const cold=f.tree.root.findAllByType('button').find((node:any)=>textOf(node)==='Cột lạnh · áp cao nhiệt');
    assert(cold);await act(async()=>cold.props.onClick());assert.equal(f.state().weather.thermal,'cold');
   }
   assert.equal(f.playback().props['aria-pressed'],false);
   const answer=f.question().findByProps({className:'ge-earth-answers'}).findAllByType('button')[0];
   await act(async()=>answer.props.onClick());
   const check=f.question().findAllByType('button').find((node:any)=>textOf(node)==='Kiểm tra câu trả lời');
   assert(check);await act(async()=>check.props.onClick());
   const feedback=textOf(f.question().findByProps({className:'ge-earth-check-feedback'}));
   await f.toggle();await f.tick(30000);await f.tick(30100);
   const before=structuredClone(f.state());await f.fail();
   assert.equal(f.playback().props.disabled,true);assert.equal(f.frames.size,0);assert.equal(f.playback().props['aria-pressed'],false);
   assert.equal(f.process().findAllByType('button')[0].props.disabled,true);
   await act(async()=>{f.playback().props.onClick();f.process().findAllByType('button')[0].props.onClick();});
   await f.tick(90000);assert.deepEqual(f.state(),before);
   assert.equal(f.question().findByProps({className:'ge-earth-answers'}).findAllByType('button')[0].props['aria-pressed'],true);
   assert.equal(textOf(f.question().findByProps({className:'ge-earth-check-feedback'})),feedback);
   await f.ready();assert.equal(f.playback().props.disabled,false);assert.equal(f.frames.size,0);assert.match(f.status(),/Đã tạm dừng/);
   await f.tick(100000);assert.deepEqual(f.state(),before,'retry readiness retains the paused observation');
   await f.toggle();await f.tick(110000);assert.deepEqual(f.state(),before,'first retry frame starts a new clock origin');
   await f.tick(110100);assert(f.state().progress>before.progress);assert(f.state().progress-before.progress<=.011);
   assert.equal(textOf(f.question().findByProps({className:'ge-earth-check-feedback'})),feedback);
  }finally{await f.close();}
 });

 test(`${module} manual seek stays paused across unavailable and ready scene transitions`,async()=>{
  const f=await fixture(module);
  try{
   await f.seek(42);assert.equal(f.state().progress,.42);assert.equal(f.frames.size,0);
   await f.ready();assert.equal(f.playback().props['aria-pressed'],false);assert.equal(f.frames.size,0);
   await f.tick(20000);assert.equal(f.state().progress,.42);
   await f.fail();await f.seek(67);await f.ready();await f.tick(80000);
   assert.equal(f.state().progress,.67);assert.equal(f.frames.size,0);assert.match(f.status(),/Đã tạm dừng/);
   await f.toggle();await f.tick(90000);assert.equal(f.state().progress,.67);await f.tick(90100);assert(f.state().progress>.67);
  }finally{await f.close();}
 });

 test(`${module} running badge follows real process viewport/tab visibility without catching up hidden time`,async()=>{
  const f=await fixture(module);
  try{
   await f.ready();await f.tick(0);await f.tick(100);const before=f.state().progress;
   assert(before>0);assert.equal(f.status(),'Đang phát');
   await f.intersect(false);assert.equal(f.frames.size,0);assert.match(f.status(),/ngoài màn hình/);assert.equal(f.playback().props.disabled,false);
   await f.tick(50000);assert.equal(f.state().progress,before);
   await f.intersect(true);assert.equal(f.status(),'Đang phát');await f.tick(60000);assert.equal(f.state().progress,before);
   await f.tick(60100);assert(f.state().progress>before);assert(f.state().progress-before<=.011);
   const foreground=f.state().progress;await f.hidden(true);assert.equal(f.frames.size,0);assert.match(f.status(),/tab đang ẩn/);
   await f.tick(150000);assert.equal(f.state().progress,foreground);
   await f.hidden(false);await f.tick(200000);assert.equal(f.state().progress,foreground);await f.tick(200100);
   assert(f.state().progress>foreground);assert(f.state().progress-foreground<=.011);assert.equal(f.status(),'Đang phát');
  }finally{await f.close();}
 });
}
