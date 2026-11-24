import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire,registerHooks} from 'node:module';
import {G01Search} from '../features/atlas/maps/G01/G01Search';
import {FeedbackContext} from '../components/ui/InteractionFeedback';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,context)});
const {G01MapWorkspace}=await import('../features/atlas/maps/G01/G01MapWorkspace');
css.deregister();
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;

// DOM/ref/RAF fixture; CSS, Leaflet tiles and actual viewport focus are outside these tests.
async function fixture(workspace=false){
  const keys=['document','requestAnimationFrame','cancelAnimationFrame'];
  const previous=new Map(keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  const frames=new Map<number,FrameRequestCallback>(),listeners=new Map<string,any>();let nextFrame=0;
  const focusCalls:{id:string;options?:FocusOptions}[]=[],selected:string[]=[];let tree:any,focused=true;
  Object.defineProperties(globalThis,{
    document:{configurable:true,value:{getElementById:()=>({scrollIntoView(){}}),addEventListener:(name:string,callback:any)=>listeners.set(name,callback),removeEventListener:(name:string)=>listeners.delete(name)}},
    requestAnimationFrame:{configurable:true,value:(callback:FrameRequestCallback)=>{frames.set(++nextFrame,callback);return nextFrame;}},
    cancelAnimationFrame:{configurable:true,value:(id:number)=>frames.delete(id)},
  });
  function Workspace(){
    const[panel,setPanel]=React.useState<'layers'|'legend'|null>(null);
    const[visibleLayers,setVisibleLayers]=React.useState<any[]>(['relief','rivers_lakes']);
    return React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion:true,systemReduced:false,toggleMotion(){}}},React.createElement(G01MapWorkspace,{
      mode:'atlat',onChangeMode(){},visibleLayers,onToggleLayer:(id:any)=>setVisibleLayers(list=>list.includes(id)?list.filter(value=>value!==id):[...list,id]),
      activePresetId:'europe-physical',onSelectPreset(){},onSelectPlace:(place:any)=>selected.push(place.id),selectedPlace:null,onClearSelectedPlace(){},
      onZoomIn(){},onZoomOut(){},onResetView(){},panel,onPanelChange:setPanel,isFullscreen:false,onToggleFullscreen(){},children:React.createElement('div',null,'map fixture'),
    }));
  }
  try{
    await act(async()=>{tree=create(workspace?React.createElement(Workspace):React.createElement(G01Search,{onSelectPlace:place=>selected.push(place.id)}),{createNodeMock:(element:any)=>{
      if(element.type==='input')return{focus:(options?:FocusOptions)=>{focusCalls.push({id:'input',options});if(!focused){focused=true;tree.root.findByType('input').props.onFocus();}}};
      if(element.type==='aside')return{focus:(options?:FocusOptions)=>focusCalls.push({id:element.props.id.endsWith('-layers')?'layers':'legend',options})};
      if(element.type==='button'&&element.props['aria-controls'])return{focus:(options?:FocusOptions)=>focusCalls.push({id:element.props['aria-controls'].endsWith('-layers')?'layers-button':'legend-button',options})};
      return null;
    }});});
    return{tree,frames,focusCalls,selected,pointerFocus(){focused=false;},
      async query(value:string){await act(async()=>tree.root.findByType('input').props.onChange({target:{value}}));},
      async flush(){await act(async()=>{for(const[id,frame]of [...frames]){frames.delete(id);frame(0);}});},
      async unmount(){if(tree){await act(async()=>tree.unmount());tree=null;}},
      async close(){try{if(tree)await act(async()=>tree.unmount());}finally{for(const[key,descriptor]of previous)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}},
    };
  }catch(error){if(tree)await act(async()=>tree.unmount());for(const[key,descriptor]of previous)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);throw error;}
}

test('pointer search selection closes the list after returning focus and preserves the chosen place',async()=>{
  const f=await fixture();
  try{
    await f.query('Sông Nin');assert.equal(f.tree.root.findByType('input').props['aria-expanded'],true);
    f.pointerFocus();await act(async()=>f.tree.root.findAllByProps({role:'option'})[0].props.onClick());
    assert.equal(f.selected.length,1);
    assert.equal(f.tree.root.findByType('input').props.value,'Sông Nin (Nile)');
    assert.equal(f.tree.root.findByType('input').props['aria-expanded'],false);
    assert.equal(f.tree.root.findAllByProps({role:'listbox'}).length,0);
    assert.deepEqual(f.focusCalls.at(-1),{id:'input',options:{preventScroll:true}});
  }finally{await f.close();}
});

test('keyboard search can reopen after Escape, select with Enter and clear without losing the input',async()=>{
  const f=await fixture();
  try{
    await f.query('Nin');
    const key=async(key:string)=>act(async()=>f.tree.root.findByType('input').props.onKeyDown({key,nativeEvent:{isComposing:false},preventDefault(){},stopPropagation(){}}));
    await key('Escape');assert.equal(f.tree.root.findByType('input').props['aria-expanded'],false);
    await key('ArrowDown');assert.equal(f.tree.root.findByType('input').props['aria-expanded'],true);
    await key('Enter');assert.equal(f.selected.length,1);assert.equal(f.tree.root.findByType('input').props['aria-expanded'],false);
    await act(async()=>f.tree.root.findByProps({'aria-label':'Xóa từ khóa tìm kiếm'}).props.onClick());
    assert.equal(f.tree.root.findByType('input').props.value,'');
  }finally{await f.close();}
});

test('Atlas panel close returns focus with scrolling enabled and keeps query and layer selection',async()=>{
  const f=await fixture(true);
  try{
    await f.query('Nin');
    const toggle=f.tree.root.findAllByType('button').find((node:any)=>String(node.props['aria-controls']).endsWith('-layers'));
    await act(async()=>toggle.props.onClick());await f.flush();assert.equal(f.focusCalls.at(-1)?.id,'layers');
    assert.equal(f.tree.root.findAllByType('aside').filter((node:any)=>!node.props.hidden).length,1);
    const layer=f.tree.root.findAllByProps({className:'g01-layer-option'})[0];
    assert.equal(layer.props['aria-pressed'],true);await act(async()=>layer.props.onClick());
    await act(async()=>f.tree.root.findByProps({'aria-label':'Đóng bảng lớp bản đồ'}).props.onClick());await f.flush();
    assert.deepEqual(f.focusCalls.at(-1),{id:'layers-button',options:{preventScroll:false}});
    assert.equal(f.tree.root.findByType('input').props.value,'Nin');
    await act(async()=>toggle.props.onClick());await f.flush();
    assert.equal(f.tree.root.findAllByProps({className:'g01-layer-option'})[0].props['aria-pressed'],false);
    const aside=f.tree.root.findAllByType('aside').find((node:any)=>node.props.hidden===false);
    await act(async()=>aside.props.onKeyDown({key:'Escape',nativeEvent:{isComposing:false},preventDefault(){},stopPropagation(){}}));await f.flush();
    assert.deepEqual(f.focusCalls.at(-1),{id:'layers-button',options:{preventScroll:false}});
  }finally{await f.close();}
});

test('superseded or unmounted Atlas panel frames cannot steal focus',async()=>{
  const f=await fixture(true);
  try{
    const button=(suffix:string)=>f.tree.root.findAllByType('button').find((node:any)=>String(node.props['aria-controls']).endsWith(suffix));
    await act(async()=>button('-layers').props.onClick());const old=[...f.frames.values()][0];
    await act(async()=>button('-legend').props.onClick());old(0);assert.equal(f.focusCalls.length,0);
    await f.flush();assert.equal(f.focusCalls.at(-1)?.id,'legend');
    await act(async()=>button('-layers').props.onClick());const pending=[...f.frames.values()][0],count=f.focusCalls.length;
    await f.unmount();pending(0);assert.equal(f.focusCalls.length,count);assert.equal(f.frames.size,0);
  }finally{await f.close();}
});
