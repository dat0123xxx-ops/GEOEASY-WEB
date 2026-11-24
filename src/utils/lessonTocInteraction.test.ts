import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire,registerHooks} from 'node:module';
import {MemoryRouter} from 'react-router-dom';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {getLessonDetailContent} from '../content/lessonData';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
// CSS is outside this event-handler test; production styling is checked separately.
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,context)});
const {LessonEngine}=await import('../features/lessons/engine/LessonEngine');
css.deregister();
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;

// CPU event/ref fixture: exercises the real component handlers, not browser layout or focus.
async function mountLesson(){
  const previous=new Map<string,PropertyDescriptor|undefined>();
  const setGlobal=(key:string,value:unknown)=>{previous.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});};
  class FakeNode{}
  const inside=new FakeNode(),outside=new FakeNode(),calls:string[]=[];
  const disclosure={open:true,contains:(node:unknown)=>node===inside};
  const summary={focus:()=>calls.push('summary-focus')};
  const attributes=new Map<string,string>();
  const target={id:'section-objectives',tagName:'SECTION',parentElement:null,
    hasAttribute:(name:string)=>attributes.has(name),setAttribute:(name:string,value:string)=>attributes.set(name,value),
    focus:()=>calls.push('target-focus'),scrollIntoView:(options:{behavior:string})=>calls.push(`scroll-${options.behavior}`)};
  const storage=new Map<string,string>();
  setGlobal('Node',FakeNode);
  setGlobal('window',{matchMedia:()=>({matches:false,addEventListener(){},removeEventListener(){}})});
  setGlobal('document',{documentElement:{dataset:{geMotion:'reduced'}},getElementById:(id:string)=>id===target.id?target:null,dispatchEvent:()=>true});
  setGlobal('localStorage',{getItem:(key:string)=>storage.get(key)??null,setItem:(key:string,value:string)=>storage.set(key,value)});
  const original=getLessonDetailContent('geo6-b02')!;
  const lesson={...original,visualLearning:undefined,activities:[],relatedSimulationIds:[]};
  const feedback={notify(){},reducedMotion:true,systemReduced:true,toggleMotion(){}};
  let tree:any;
  const restore=()=>{for(const[key,descriptor]of previous)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);};
  try{
    await act(async()=>{tree=create(React.createElement(FeedbackContext.Provider,{value:feedback},React.createElement(MemoryRouter,null,React.createElement(LessonEngine,{lesson}))),{
      createNodeMock:(element:any)=>element.props.className==='ge-mobile-lesson-toc'?disclosure:element.type==='summary'?summary:null,
    });});
    const toc=tree.root.findByProps({className:'ge-mobile-lesson-toc'});
    return{tree,toc,disclosure,inside,outside,calls,attributes,async close(){await act(async()=>tree.unmount());restore();}};
  }catch(error){if(tree)await act(async()=>tree.unmount());restore();throw error;}
}

test('mobile lesson contents stays open within the panel and closes when focus moves to the reading content',async()=>{
  const f=await mountLesson();
  try{
    assert.equal(typeof f.toc.props.onBlur,'function');
    const blur=(relatedTarget:unknown)=>f.toc.props.onBlur({relatedTarget,currentTarget:f.disclosure});
    await act(async()=>blur(f.inside));assert.equal(f.disclosure.open,true);
    await act(async()=>blur(null));assert.equal(f.disclosure.open,true);
    await act(async()=>blur(f.outside));assert.equal(f.disclosure.open,false);
    assert.deepEqual(f.calls,[],'leaving focus must not send it back into the panel');
  }finally{await f.close();}
});

test('Escape restores the contents summary while choosing a section closes it and focuses the reading target',async()=>{
  const f=await mountLesson();
  try{
    await act(async()=>f.toc.props.onKeyDown({key:'Escape',preventDefault:()=>f.calls.push('prevent'),stopPropagation:()=>f.calls.push('stop')}));
    assert.equal(f.disclosure.open,false);
    assert.deepEqual(f.calls,['prevent','stop','summary-focus']);
    f.disclosure.open=true;f.calls.length=0;
    const link=f.toc.findAllByType('a').find((node:any)=>node.props.href==='#section-objectives');
    await act(async()=>link.props.onClick({button:0,preventDefault:()=>f.calls.push('prevent')}));
    assert.equal(f.disclosure.open,false);
    assert.deepEqual(f.calls,['prevent','target-focus','scroll-instant']);
    assert.equal(f.attributes.get('tabindex'),'-1');
  }finally{await f.close();}
});
