import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {Reveal} from '../components/ui/Reveal';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;

// Deliberately allow queued callbacks after disconnect, as browser delivery can race cleanup.
async function fixture(failure?:'construct'|'observe'|'missing'){
  const previous=new Map(['window','IntersectionObserver'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  const observers:any[]=[];
  const classes=new Set<string>();
  let starts=0;
  const node={dataset:{} as Record<string,string>,classList:{add(name:string){classes.add(name);starts++;},remove:(name:string)=>classes.delete(name)},
    removeAttribute:(name:string)=>{if(name==='data-ge-reveal')delete node.dataset.geReveal;},getBoundingClientRect:()=>({top:1200})};
  class Observer{
    disconnected=false;
    constructor(readonly callback:(entries:any[])=>void){if(failure==='construct')throw Error('blocked');observers.push(this);}
    observe(){if(failure==='observe')throw Error('blocked');}
    disconnect(){this.disconnected=true;}
    deliver(intersects=true){this.callback([{isIntersecting:intersects}]);}
  }
  Object.defineProperty(globalThis,'window',{configurable:true,value:{innerHeight:800,...(failure==='missing'?{}:{IntersectionObserver:Observer})}});
  Object.defineProperty(globalThis,'IntersectionObserver',{configurable:true,value:Observer});
  const render=(reducedMotion:boolean)=>React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion,systemReduced:false,toggleMotion(){}}},React.createElement(Reveal,{delay:500,children:React.createElement('a',{href:'/lop/6'},'Lớp 6')}));
  let tree:any;
  const restore=()=>{for(const[key,descriptor]of previous)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);};
  try{
    await act(async()=>{tree=create(render(false),{createNodeMock:(element:any)=>element.props.className==='ge-reveal '?node:null});});
    return {node,classes,observers,get starts(){return starts;},tree,
      async reduce(value:boolean){await act(async()=>tree.update(render(value)));},
      async unmount(){if(tree){await act(async()=>tree.unmount());tree=null;}},
      async close(){try{if(tree)await act(async()=>tree.unmount());}finally{restore();}}};
  }catch(error){if(tree)await act(async()=>tree.unmount());restore();throw error;}
}

test('a focused reveal cannot restart its entrance from an already queued intersection',async()=>{
  const f=await fixture();
  try{
    assert.equal(f.node.dataset.geReveal,'pending');
    await act(async()=>f.tree.root.findByType('div').props.onFocusCapture());
    assert.equal(f.node.dataset.geReveal,undefined);
    f.observers[0].deliver();
    assert.equal(f.classes.has('ge-reveal-visible'),false);
    assert.equal(f.starts,0);
  }finally{await f.close();}
});

test('reducing motion and unmounting invalidate old callbacks without replaying on restoration',async()=>{
  const f=await fixture();
  try{
    await f.reduce(true);f.observers[0].deliver();
    assert.equal(f.classes.has('ge-reveal-visible'),false);
    await f.reduce(false);
    assert.equal(f.node.dataset.geReveal,undefined);
    assert.equal(f.observers.length,1);
    assert.equal(f.starts,0);
  }finally{await f.close();}
  const g=await fixture();
  try{await g.unmount();g.observers[0].deliver();assert.equal(g.starts,0);assert.equal(g.node.dataset.geReveal,undefined);}
  finally{await g.close();}
});

test('missing or blocked observation preserves visible content and usable links',async()=>{
  for(const failure of ['missing','construct','observe'] as const){
    const f=await fixture(failure);
    try{
      assert.equal(f.node.dataset.geReveal,undefined,failure);
      assert.equal(f.classes.has('ge-reveal-visible'),false);
      assert.equal(f.tree.root.findByType('a').props.href,'/lop/6');
      for(const observer of f.observers)assert.equal(observer.disconnected,true);
    }finally{await f.close();}
  }
});

test('normal observation reveals once with a bounded delay and leaves semantic content available',async()=>{
  const f=await fixture();
  try{
    assert.equal(f.tree.root.findByType('div').props.style['--ge-reveal-delay'],'120ms');
    f.observers[0].deliver(false);assert.equal(f.node.dataset.geReveal,'pending');
    f.observers[0].deliver();f.observers[0].deliver();
    assert.equal(f.node.dataset.geReveal,undefined);
    assert.equal(f.classes.has('ge-reveal-visible'),true);
    assert.equal(f.starts,1);
    assert.equal(f.observers[0].disconnected,true);
    assert.equal(f.tree.root.findByType('a').children[0],'Lớp 6');
  }finally{await f.close();}
});
