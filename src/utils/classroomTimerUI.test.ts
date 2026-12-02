import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {ClassroomTimer} from '../features/home/ClassroomTimer';
import {CLASSROOM_TIMER_KEY,newClassroomTimer,runClassroomTimer} from './classroomTimer';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');

// React/clock/storage/ref fixtures only; not browser fullscreen or visual layout verification.
async function fixture(options:{raw?:string;storageFails?:boolean;fullscreen?:'supported'|'denied'|'missing'}={}){
  const originals=new Map<string,PropertyDescriptor|undefined>(),values=new Map<string,string>([['student-exam','unchanged']]);
  if(options.raw)values.set(CLASSROOM_TIMER_KEY,options.raw);
  const set=(key:string,value:unknown)=>{originals.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});};
  let time=1000,writes=0,interval:(()=>void)|undefined,tree:any;
  const listeners=new Map<string,()=>void>();
  const documentMock:any={fullscreenElement:null,addEventListener:(key:string,fn:()=>void)=>listeners.set(key,fn),removeEventListener:(key:string)=>listeners.delete(key),exitFullscreen:async()=>{documentMock.fullscreenElement=null;listeners.get('fullscreenchange')?.();}};
  const panel:any=options.fullscreen==='missing'?{}:{requestFullscreen:async()=>{if(options.fullscreen==='denied')throw Error('denied');documentMock.fullscreenElement=panel;listeners.get('fullscreenchange')?.();}};
  const dateNow=Date.now;Date.now=()=>time;
  set('document',documentMock);set('window',{setInterval:(fn:()=>void)=>{interval=fn;return 1;},clearInterval:()=>{interval=undefined;},addEventListener:(key:string,fn:()=>void)=>listeners.set(key,fn),removeEventListener:(key:string)=>listeners.delete(key)});
  set('localStorage',{getItem:(key:string)=>values.get(key)??null,setItem:(key:string,value:string)=>{if(options.storageFails)throw Error('quota');writes++;values.set(key,value);}});
  await act(async()=>{tree=create(React.createElement(ClassroomTimer),{createNodeMock:(node:any)=>node.type==='section'?panel:null});});
  const button=(label:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);
  return {tree,values,listeners,documentMock,get writes(){return writes;},button,
    async click(label:string){const b=button(label);assert(b&&!b.props.disabled,label);await act(async()=>{await b.props.onClick();});},
    async input(value:string){await act(async()=>tree.root.findByProps({id:'classroom-timer-minutes'}).props.onChange({target:{value}}));},
    async advance(ms:number,event?:string){time+=ms;await act(async()=>{if(event)listeners.get(event)?.();else interval?.();});},
    async close(){try{await act(async()=>tree.unmount());assert.equal(interval,undefined);assert.equal(listeners.size,0);}finally{Date.now=dateNow;for(const [key,d]of originals)if(d)Object.defineProperty(globalThis,key,d);else Reflect.deleteProperty(globalThis,key);}}
  };
}

test('teacher controls validate5–180, pause-resume without losing time, reset and avoid persisting each tick',async()=>{
  const f=await fixture();try{
    await f.input('4');assert(f.button('Bắt đầu').props.disabled);assert.match(textOf(f.tree.root),/Nhập số nguyên từ 5 đến 180/);
    await f.input('180');assert.match(textOf(f.tree.root),/03:00:00/);await f.input('5');await f.click('Bắt đầu');
    assert(f.tree.root.findByProps({id:'classroom-timer-minutes'}).props.disabled);
    const writes=f.writes;await f.advance(65_000);assert.match(textOf(f.tree.root),/00:03:55/);assert.equal(f.writes,writes);
    await f.click('Tạm dừng');await f.advance(60_000);assert.match(textOf(f.tree.root),/00:03:55/);
    await f.click('Tiếp tục');await f.advance(30_000,'visibilitychange');assert.match(textOf(f.tree.root),/00:03:25/);
    await f.click('Đặt lại');assert.match(textOf(f.tree.root),/00:05:00/);assert(!f.tree.root.findByProps({id:'classroom-timer-minutes'}).props.disabled);
    assert.equal(f.values.get('student-exam'),'unchanged');assert.equal(JSON.parse(f.values.get(CLASSROOM_TIMER_KEY)!).phase,'ready');
  }finally{await f.close();}
});

test('restored running countdown catches up on focus and finishes at zero even after a long hidden period',async()=>{
  const raw=JSON.stringify({version:1,...runClassroomTimer(newClassroomTimer(5),1000)});
  const f=await fixture({raw});try{await f.advance(800_000,'focus');assert.match(textOf(f.tree.root),/00:00:00/);assert.match(textOf(f.tree.root),/Hết giờ/);assert.equal(JSON.parse(f.values.get(CLASSROOM_TIMER_KEY)!).phase,'finished');assert(f.button('Bắt đầu').props.disabled);await f.click('Đặt lại');assert.match(textOf(f.tree.root),/Sẵn sàng bắt đầu/);}finally{await f.close();}
});

test('fullscreen success/escape, API rejection and blocked storage leave timer controls usable',async()=>{
  for(const mode of ['supported','denied','missing'] as const){const f=await fixture({fullscreen:mode,storageFails:mode==='missing'});try{
    await f.click('Toàn màn hình');
    if(mode==='supported'){assert(f.button('Thu nhỏ'));await f.click('Thu nhỏ');assert(f.button('Toàn màn hình'));await f.click('Toàn màn hình');await act(async()=>{f.documentMock.fullscreenElement=null;f.listeners.get('fullscreenchange')?.();});assert(f.button('Toàn màn hình'));}
    else assert.match(textOf(f.tree.root),/chưa hỗ trợ|Chưa mở được/);
    if(mode==='missing')assert.match(textOf(f.tree.root),/Trình duyệt chưa lưu được đồng hồ/);
    await f.click('Bắt đầu');assert(f.button('Tạm dừng'));
  }finally{await f.close();}}
});
