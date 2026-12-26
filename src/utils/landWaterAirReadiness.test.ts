import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire,registerHooks} from 'node:module';
import {MemoryRouter} from 'react-router-dom';
import {FeedbackContext} from '../components/ui/InteractionFeedback';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
type Kind='terrain'|'water'|'orographic';
const names={terrain:'TerrainScene',water:'WaterScene',orographic:'OrographicScene'} as const;
const hook=registerHooks({load:(url,context,next)=>{
 if(url.endsWith('.css'))return{format:'module',shortCircuit:true,source:''};
 const kind=(Object.keys(names) as Kind[]).find(kind=>url.endsWith(`/${names[kind]}.tsx`));
 if(!kind)return next(url,context);
 return{format:'module',shortCircuit:true,source:`import React,{useEffect,useRef} from 'react';
 export function ${names[kind]}(props){
  const owner=globalThis.__landWaterAirReadiness,record=useRef({props,frames:[],closed:false});record.current.props=props;
  useEffect(()=>{const instance=record.current;owner.instances.push(instance);props.frameRef.current=seconds=>{if(seconds>0)instance.frames.push(seconds);};return()=>{instance.closed=true;props.onReady?.(false);props.frameRef.current=()=>{};};},[]);
  return React.createElement('div',{'data-fixture':'pending-${kind}-renderer'});
 }`};
}});
const [{TerrainLearningPage},{WaterLearningPage},{OrographicLearningPage}]=await Promise.all([
 import('../features/terrainLearning/TerrainLearningPage'),
 import('../features/waterLearning/WaterLearningPage'),
 import('../features/orographicLearning/OrographicLearningPage'),
]);
after(()=>hook.deregister());
const pages={terrain:TerrainLearningPage,water:WaterLearningPage,orographic:OrographicLearningPage};
const stepId={terrain:null,water:'water-step',orographic:'oro-step'} as const;
const textOf=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(textOf).join('');

async function fixture(kind:Kind){
 const globals=['requestAnimationFrame','cancelAnimationFrame','__landWaterAirReadiness'] as const;
 const originals=new Map(globals.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const owner:any={instances:[]},queue=new Map<number,FrameRequestCallback>();let nextFrame=0,now=0,tree:any;
 Object.defineProperty(globalThis,'__landWaterAirReadiness',{configurable:true,value:owner});
 Object.defineProperty(globalThis,'requestAnimationFrame',{configurable:true,value:(callback:FrameRequestCallback)=>{queue.set(++nextFrame,callback);return nextFrame;}});
 Object.defineProperty(globalThis,'cancelAnimationFrame',{configurable:true,value:(id:number)=>queue.delete(id)});
 const restore=()=>{for(const key of globals){const descriptor=originals.get(key);if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}};
 try{
  await act(async()=>{tree=create(React.createElement(MemoryRouter,null,React.createElement(FeedbackContext.Provider,{value:{reducedMotion:false,notify(){}}},React.createElement(pages[kind]))));});
  const button=(label:string)=>tree.root.findAllByType('button').find((node:any)=>textOf(node)===label);
  const playback=()=>tree.root.findByProps({className:'ge-model-playback'}).findByType('button');
  return{tree,owner,queue,button,playback,
   latest:()=>owner.instances.at(-1),
   step:()=>stepId[kind]?tree.root.findByProps({id:stepId[kind]}).props.value:null,
   async ready(){assert.equal(typeof owner.instances.at(-1)?.props.onReady,'function');await act(async()=>owner.instances.at(-1).props.onReady(true));},
   async click(label:string){const node=button(label);assert(node&&!node.props.disabled,label);await act(async()=>node.props.onClick());},
   async change(id:string,value:string){await act(async()=>tree.root.findByProps({id}).props.onChange({target:{value}}));},
   async advance(milliseconds:number){for(let elapsed=0;elapsed<milliseconds;elapsed+=50){now+=50;const callbacks=[...queue.values()];queue.clear();await act(async()=>callbacks.forEach(callback=>callback(now)));}},
   async close(){try{await act(async()=>tree.unmount());assert.equal(queue.size,0);assert(owner.instances.every((instance:any)=>instance.closed));}finally{restore();}},
  };
 }catch(error){if(tree)await act(async()=>tree.unmount());restore();throw error;}
}

for(const kind of ['terrain','water','orographic'] as const){
 test(`${kind} has independent 2D playback and waits for 3D readiness without catching up unavailable time`,async()=>{
  const f=await fixture(kind);
  try{
   assert.equal(f.owner.instances.length,1);assert.equal(f.playback().props.disabled,true);assert.equal(f.queue.size,0);
   await f.advance(5000);assert.equal(f.latest().frames.length,0);if(stepId[kind])assert.equal(f.step(),0);
   await f.ready();assert.equal(f.playback().props.disabled,false);if(stepId[kind])assert.equal(f.step(),0);
   await f.advance(3000);assert(f.latest().frames.length>0);if(stepId[kind])assert(f.step()>0);
   const prior=f.latest(),beforeMap=f.step(),frames=prior.frames.length;
   await f.click(kind==='orographic'?'Mặt cắt 2D':'Bản đồ 2D');
   assert.equal(f.playback().props.disabled,false);assert.equal(f.playback().props['aria-pressed'],true);
   assert.equal(f.queue.size,kind==='terrain'?0:1,'a CSS-only route requires no animation frame');
   await f.advance(3000);
   assert.equal(prior.closed,true);assert.equal(prior.frames.length,frames);
   const step=f.step();
   if(stepId[kind])assert(step>beforeMap,'2D step advances independently');
   await f.click('Tạm dừng');assert.equal(f.queue.size,0);await f.advance(5000);
   assert.equal(f.step(),step);
   await f.click('Phát tiếp');
   await f.click('Không gian 3D');assert.equal(f.owner.instances.length,2);
   assert.equal(f.playback().props.disabled,true);assert.equal(f.queue.size,0);await f.advance(5000);assert.equal(f.step(),step);
   await f.ready();assert.equal(f.step(),step);assert.equal(f.playback().props.disabled,false);
   await f.advance(50);assert.equal(f.latest().frames.length,0,'first frame establishes a fresh clock origin');
   await f.advance(3000);assert(f.latest().frames.length>0);
   if(stepId[kind]){assert(f.step()>step);assert(f.step()<=step+2,'unavailable time is never caught up');}
  }finally{await f.close();}
 });
}

for(const kind of ['water','orographic'] as const){
 test(`${kind} manual seek stays paused through readiness, fallback and retry while scientific controls persist`,async()=>{
  const f=await fixture(kind);
  try{
   const control=kind==='water'?'water-rain':'oro-moisture',value=kind==='water'?'80':'limited';
   await f.change(control,value);await f.change(stepId[kind],'4');assert.equal(f.step(),4);
   await f.ready();assert.equal(f.queue.size,0);await f.advance(3000);assert.equal(f.step(),4);assert.equal(f.latest().frames.length,0);
   await act(async()=>f.latest().props.onError());assert.equal(f.playback().props.disabled,false);
   assert.equal(f.playback().props['aria-pressed'],false);assert.equal(f.queue.size,0);
   await f.advance(3000);assert.equal(f.step(),4);
   assert.equal(f.tree.root.findByProps({id:control}).props.value,kind==='water'?80:value);
   await f.click('Không gian 3D');assert.equal(f.playback().props.disabled,true);assert.equal(f.queue.size,0);
   await f.ready();assert.equal(f.playback().props.disabled,false);assert.equal(f.playback().props['aria-pressed'],false);
   await f.advance(3000);assert.equal(f.queue.size,0);assert.equal(f.step(),4);
   assert.equal(f.tree.root.findByProps({id:control}).props.value,kind==='water'?80:value);
  }finally{await f.close();}
 });
}
