import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {MemoryRouter} from 'react-router-dom';
import {createRequire,registerHooks} from 'node:module';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const hook=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:url.endsWith('/SolarScene.tsx')?{
 format:'module',shortCircuit:true,source:`import React,{useEffect} from 'react';export function SolarScene(props){const f=globalThis.__solarUi;f.error=props.onError;f.ready=props.onReady;useEffect(()=>{f.mounted++;if(f.autoReady)props.onReady?.();return()=>f.unmounted++;},[]);return React.createElement('div',{'data-fixture':'scene'});}`,
}:next(url,context)});
const {SolarLearningPage}=await import('../features/solarLearning/SolarLearningPage');
after(()=>hook.deregister());
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');

async function fixture(reducedMotion=false,autoReady=true){
 const keys=['document','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame','__solarUi'];
 const original=new Map(keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const listeners=new Map<string,()=>void>(),frames=new Map<number,(time:number)=>void>();let frameId=0;
 const scene={mounted:0,unmounted:0,autoReady,error:null as null|(()=>void),ready:null as null|(()=>void)},observer={callback:null as any,disconnects:0};
 const doc={hidden:false,addEventListener:(key:string,callback:()=>void)=>listeners.set(key,callback),removeEventListener:(key:string)=>listeners.delete(key)};
 Object.defineProperties(globalThis,{
  document:{configurable:true,value:doc},__solarUi:{configurable:true,value:scene},
  IntersectionObserver:{configurable:true,value:class{constructor(callback:any){observer.callback=callback;}observe(){}disconnect(){observer.disconnects++;}}},
  requestAnimationFrame:{configurable:true,value:(callback:any)=>{frames.set(++frameId,callback);return frameId;}},
  cancelAnimationFrame:{configurable:true,value:(id:number)=>frames.delete(id)},
 });
 const element=(reduced:boolean)=>React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:reduced,}},React.createElement(MemoryRouter,{initialEntries:['/mo-hinh-3d/trai-dat-mat-troi?from=geo6-b07']},React.createElement(SolarLearningPage)));
 let tree:any;
 const restore=()=>{for(const [key,value]of original)if(value)Object.defineProperty(globalThis,key,value);else Reflect.deleteProperty(globalThis,key);};
 try{
  await act(async()=>{tree=create(element(reducedMotion),{createNodeMock:()=>({})});});
  const button=(label:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);
  return{tree,doc,scene,frames,listeners,observer,button,
   async click(label:string){const b=button(label);assert(b);assert(!b.props.disabled);await act(async()=>b.props.onClick());},
   async tick(time:number){const pending=[...frames];frames.clear();await act(async()=>pending.forEach(([,callback])=>callback(time)));},
   async visible(value:boolean){await act(async()=>observer.callback([{isIntersecting:value}]));},
   async reduce(){await act(async()=>tree.update(element(true)));},
   async hide(){await act(async()=>{doc.hidden=true;listeners.get('visibilitychange')?.();});},
   async close(){try{await act(async()=>tree.unmount());assert.equal(frames.size,0);assert.equal(listeners.size,0);assert.equal(scene.mounted,scene.unmounted);}finally{restore();}},
  };
 }catch(e){if(tree)await act(async()=>tree.unmount());restore();throw e;}
}
test('solar playback pauses offscreen and on hidden tabs and cleans timers/listeners on leaving',async()=>{
 const f=await fixture();
 try{
  assert(f.button('Tạm dừng'),'both movements start without a click, including day/night lesson links');
  await f.tick(0);await f.tick(100);
  assert.equal(f.tree.root.findByProps({id:'solar-orbit'}).props.value,1.5);
  assert(Math.abs(f.tree.root.findByProps({id:'solar-hour'}).props.value-12.4)<1e-8,'self-rotation advances together with the orbit');
  await f.visible(false);assert.equal(f.frames.size,0);
  await f.visible(true);await f.tick(50000);
  assert(f.tree.root.findByProps({id:'solar-hour'}).props.value<13,'resume must not jump by time spent offscreen');
  await f.hide();assert.equal(f.frames.size,0);assert(f.button('Phát tiếp'));
 }finally{await f.close();}
});
test('Solar waits for the first usable 3D frame and keeps playback stopped after a failed scene until an explicit view choice',async()=>{
 const f=await fixture(false,false);
 const value=(id:string)=>f.tree.root.findByProps({id}).props.value;
 try{
  assert.equal(f.frames.size,0);assert(f.button('Tạm dừng').props.disabled);
  await f.tick(10000);assert.equal(value('solar-hour'),12);assert.equal(value('solar-orbit'),0);
  await act(async()=>f.scene.ready!());assert.equal(f.frames.size,1);
  await f.tick(20000);await f.tick(20100);assert(value('solar-orbit')>0);
  await act(async()=>f.scene.error!());const failedHour=value('solar-hour');
  assert.equal(f.frames.size,0);assert(f.button('Phát tiếp').props.disabled);
  await f.tick(60000);assert.equal(value('solar-hour'),failedHour);
  await f.click('Không gian 3D');assert(f.button('Phát tiếp').props.disabled);assert.equal(f.frames.size,0);
  await act(async()=>f.scene.ready!());assert.equal(f.frames.size,0,'Retry must retain the paused state');
  await f.click('Phát tiếp');await f.tick(70000);await f.tick(70100);assert(value('solar-hour')>failedHour);
  await act(async()=>f.scene.error!());assert(f.button('Phát tiếp').props.disabled);
  await f.click('Sơ đồ 2D');await f.click('Phát tiếp');await f.tick(80000);await f.tick(80100);
  assert(value('solar-hour')>failedHour,'Choosing the visible 2D diagram explicitly permits its animation');
 }finally{await f.close();}
});
test('reduced motion stops playback and leaves step controls and the same data usable',async()=>{
 const f=await fixture();
 try{
  await f.tick(0);await f.reduce();assert.equal(f.frames.size,0);
  assert(f.button('Phát tiếp').props.disabled);
  const hour=f.tree.root.findByProps({id:'solar-hour'}).props.value;
  await f.click('Tiến một bước');assert.equal(f.tree.root.findByProps({id:'solar-hour'}).props.value,hour+1);
 }finally{await f.close();}
});
test('opening with reduced motion never autoplays the orbit but retains seasonal stepping',async()=>{
 const f=await fixture(true);
 try{
  assert.equal(f.frames.size,0);assert(f.button('Phát tiếp').props.disabled);
  await f.click('Các mùa');await f.click('Tiến một bước');
  assert.equal(f.tree.root.findByProps({id:'solar-orbit'}).props.value,15);
 }finally{await f.close();}
});
test('manual controls and investigation presets stop all automatic motion before recording evidence',async()=>{
 const f=await fixture();
 try{
  await f.tick(0);await f.tick(100);
  await act(async()=>f.tree.root.findByProps({id:'solar-latitude'}).props.onChange({target:{value:'40'}}));
  assert.equal(f.frames.size,0);assert(f.button('Phát tiếp'));
  await f.click('Phát tiếp');
  await act(async()=>f.tree.root.findByProps({id:'solar-prediction'}).props.onChange({target:{value:'Hai bán cầu khác nhau'}}));
  await f.click('Ghi dự đoán và bắt đầu thử');await f.click('Đặt mẫu A: trục 0°');
  assert.equal(f.frames.size,0);assert.equal(f.tree.root.findByProps({id:'solar-orbit'}).props.value,0);
  assert(f.button('Phát tiếp'));
 }finally{await f.close();}
});
test('pause freezes both movements and resume continues the same frame without catching up elapsed time',async()=>{
 const f=await fixture();
 const value=(id:string)=>f.tree.root.findByProps({id}).props.value;
 try{
  await f.tick(0);await f.tick(100);
  const orbit=value('solar-orbit'),hour=value('solar-hour');
  assert(orbit>0&&hour>12);
  await f.click('Tạm dừng');assert.equal(f.frames.size,0);
  assert.match(textOf(f.tree.root.findByProps({id:'solar-playback-status'})),/Phát tiếp từ vị trí hiện tại/);
  await f.tick(50000);assert.equal(value('solar-orbit'),orbit);assert.equal(value('solar-hour'),hour);
  await f.click('Phát tiếp');assert.equal(value('solar-orbit'),orbit);assert.equal(value('solar-hour'),hour);
  await f.tick(100000);assert.equal(value('solar-orbit'),orbit);assert.equal(value('solar-hour'),hour);
  await f.tick(100100);
  assert(Math.abs(value('solar-orbit')-orbit-1.5)<1e-8);
  assert(Math.abs(value('solar-hour')-hour-.4)<1e-8);
 }finally{await f.close();}
});
test('combined playback crosses orbit and day boundaries without resetting the observation',async()=>{
 const f=await fixture();
 try{
  await act(async()=>f.tree.root.findByProps({id:'solar-hour'}).props.onChange({target:{value:'23.5'}}));
  await act(async()=>f.tree.root.findByProps({id:'solar-orbit'}).props.onChange({target:{value:'359'}}));
  await f.click('Phát tiếp');await f.tick(0);await f.tick(100);await f.tick(200);
  assert(Math.abs(f.tree.root.findByProps({id:'solar-hour'}).props.value-.3)<1e-8);
  assert(Math.abs(f.tree.root.findByProps({id:'solar-orbit'}).props.value-2)<1e-8);
  assert.match(textOf(f.tree.root),/không theo tỉ lệ ngày–năm thực tế/);
 }finally{await f.close();}
});
test('3D failure preserves the observation controls, exposes 2D and supports retry without resetting model data',async()=>{
 const f=await fixture();
 try{
  await act(async()=>f.tree.root.findByProps({id:'solar-hour'}).props.onChange({target:{value:'18'}}));
  assert(f.scene.error);await act(async()=>f.scene.error!());
  assert.equal(f.tree.root.findAllByProps({role:'img'}).length,1);
  assert.match(textOf(f.tree.root),/Chưa mở được khung 3D/);
  assert.equal(f.tree.root.findByProps({id:'solar-hour'}).props.value,18);
  await f.click('Không gian 3D');assert.equal(f.scene.mounted,2);
  assert.equal(f.tree.root.findByProps({id:'solar-hour'}).props.value,18);
 }finally{await f.close();}
});
