import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire,registerHooks} from 'node:module';
import {FeedbackContext} from '../components/ui/InteractionFeedback';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
// Test the real React UI without a renderer, model transfer or GPU.
const hook=registerHooks({load:(url,context,next)=>url.endsWith('/EarthRuntime.ts')?{
  format:'module',shortCircuit:true,source:`export class EarthRuntime {
    constructor(host,options,callbacks){globalThis.__geGlobeUiFixture.callbacks=callbacks;}
    async start(){return {meshCount:7};} dispose(){} setOptions(){} zoom(){} reset(){} navigate(){}
  }`,
}:next(url,context)});
const {EarthViewer}=await import('../features/earth3d/EarthViewer');
hook.deregister();
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;

async function fixture(){
  const keys=['document','HTMLElement','localStorage','setTimeout','clearTimeout','__geGlobeUiFixture'];
  const previous=new Map(keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  const calls={request:0,exit:0,focus:[] as string[],modal:0};
  const timers=new Map<number,{callback:()=>void;delay:number}>();let timerId=0;
  const listeners=new Map<string,()=>void>(),state={callbacks:null as any};
  class Element{
    isConnected=true;
    constructor(readonly label:string){}
    getClientRects(){return[{}];}closest(){return null;}matches(){return false;}
    focus(){calls.focus.push(this.label);doc.activeElement=this;}
  }
  const canvas=new Element('canvas'),trigger=new Element('guide-trigger');
  const host={querySelector:(selector:string)=>selector==='canvas'?canvas:null};
  const target:any={};
  const doc={activeElement:trigger as Element,fullscreenElement:null as unknown,
    addEventListener:(name:string,callback:()=>void)=>listeners.set(name,callback),removeEventListener:(name:string)=>listeners.delete(name),
    exitFullscreen:async()=>{calls.exit++;doc.fullscreenElement=null;listeners.get('fullscreenchange')?.();},
  };
  Object.defineProperties(globalThis,{
    document:{configurable:true,value:doc},HTMLElement:{configurable:true,value:Element},
    localStorage:{configurable:true,value:{getItem(){return null;},setItem(){}}},
    setTimeout:{configurable:true,value:(callback:()=>void,delay:number)=>{timers.set(++timerId,{callback,delay});return timerId;}},
    clearTimeout:{configurable:true,value:(id:number)=>timers.delete(id)},__geGlobeUiFixture:{configurable:true,value:state},
  });
  let tree:any;
  const restore=()=>{for(const[key,descriptor]of previous)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);};
  try{
    await act(async()=>{tree=create(React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:true,systemReduced:false,toggleMotion(){}}},React.createElement(EarthViewer)),{
      createNodeMock:(element:any)=>{
        if(element.type==='div'&&element.props['aria-busy']!==undefined)return target;
        if(element.props.className==='absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing')return host;
        if(element.type==='dialog')return{showModal(){calls.modal++;},close(){calls.modal--;}};
        return null;
      },
    });});
    const button=(label:string)=>tree.root.findAllByType('button').find((node:any)=>node.props['aria-label']===label||node.props.title===label);
    return{tree,doc,target,calls,timers,state,trigger,button,
      async click(label:string){const node=button(label);assert.ok(node,`Missing ${label}`);await act(async()=>node.props.onClick());},
      async expireInitialGuide(){await act(async()=>{for(const[id,timer]of [...timers])if(timer.delay===5000){timers.delete(id);timer.callback();}});},
      async close(){try{await act(async()=>tree.unmount());}finally{restore();}},
    };
  }catch(error){if(tree)await act(async()=>tree.unmount());restore();throw error;}
}
const textOf=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(textOf).join('');

test('globe help opens a persistent modal with a labelled mobile control and returns focus on close',async()=>{
  const f=await fixture();
  try{
    await f.expireInitialGuide();await f.click('Mở hướng dẫn khám phá');
    assert.equal(f.tree.root.findAllByType('dialog').length,1);
    assert.equal(f.button('Mở hướng dẫn khám phá').props['aria-haspopup'],'dialog');
    assert.equal(f.button('Mở hướng dẫn khám phá').props['aria-expanded'],true);
    assert.ok(!f.button('Mở hướng dẫn khám phá').props.className.includes('hidden'));
    assert.ok(textOf(f.tree.root.findByType('dialog')).includes('phím mũi tên'));
    assert.equal([...f.timers.values()].filter(timer=>timer.delay===5000).length,0);
    await f.click('Đóng hướng dẫn khám phá địa cầu');
    assert.equal(f.tree.root.findAllByType('dialog').length,0);
    assert.equal(f.calls.focus.at(-1),'guide-trigger');
  }finally{await f.close();}
});

test('missing or rejected fullscreen APIs produce feedback without an unhandled UI error',async()=>{
  for(const scenario of ['missing','rejected-enter','rejected-exit']){
    const f=await fixture();
    try{
      if(scenario==='rejected-enter')f.target.requestFullscreen=async()=>{throw Error('denied');};
      if(scenario==='rejected-exit'){f.doc.fullscreenElement=f.target;f.doc.exitFullscreen=async()=>{throw Error('denied');};}
      await f.click('Bật toàn màn hình');
      const statuses=f.tree.root.findAllByProps({role:'status'}).map(textOf).join(' ');
      assert.match(statuses,/toàn màn hình/);
    }finally{await f.close();}
  }
});

test('fullscreen targets this viewer and never exits an unrelated fullscreen element',async()=>{
  const f=await fixture();
  try{
    f.doc.fullscreenElement={unrelated:true};
    f.target.requestFullscreen=async()=>{f.calls.request++;f.doc.fullscreenElement=f.target;};
    await f.click('Bật toàn màn hình');
    assert.equal(f.calls.request,1);assert.equal(f.calls.exit,0);
  }finally{await f.close();}
});

test('closing selected coordinates restores the keyboard target to the globe canvas',async()=>{
  const f=await fixture();
  try{
    await act(async()=>f.state.callbacks.onSelect(null,{lat:10,lon:20}));
    await f.click('Đóng bảng tọa độ');
    assert.equal(f.button('Đóng bảng tọa độ'),undefined);
    assert.equal(f.calls.focus.at(-1),'canvas');
  }finally{await f.close();}
});

test('legend and model information retain modal semantics, source credit and unverified status',async()=>{
  const f=await fixture();
  try{
    await f.click('Xem chú giải kinh vĩ tuyến');assert.match(textOf(f.tree.root.findByType('dialog')),/Greenwich/);
    await f.click('Đóng chú giải kinh vĩ tuyến');
    await f.click('Thông tin mô hình địa cầu');
    const content=textOf(f.tree.root.findByType('dialog'));assert.match(content,/CC BY 4\.0/);assert.match(content,/Còn chờ nghiệm thu 3D/);
  }finally{await f.close();}
});
