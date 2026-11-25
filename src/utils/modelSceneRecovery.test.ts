import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire,registerHooks} from 'node:module';
import {MemoryRouter} from 'react-router-dom';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {RouteErrorBoundary} from '../components/layout/RouteErrorBoundary';
import {ModelSceneBoundary} from '../features/modelMotion/ModelSceneBoundary';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
// Render failures are injected into scene fixtures; no browser, WebGL or device measurement.
const hook=registerHooks({load:(url,context,next)=>{
 if(url.endsWith('.css'))return{format:'module',shortCircuit:true,source:''};
 const scene=['SolarScene','TerrainScene','WaterScene','OrographicScene'].find(name=>url.endsWith(`/${name}.tsx`));
 return scene?{format:'module',shortCircuit:true,source:`import React from 'react';export function ${scene}(){if(globalThis.__sceneRecovery?.fail)throw new Error('Test scene render failure');return React.createElement('div',{'data-scene-recovery':'ready'});}`}:next(url,context);
}});
const {SolarLearningPage}=await import('../features/solarLearning/SolarLearningPage');
const {TerrainLearningPage}=await import('../features/terrainLearning/TerrainLearningPage');
const {WaterLearningPage}=await import('../features/waterLearning/WaterLearningPage');
const {OrographicLearningPage}=await import('../features/orographicLearning/OrographicLearningPage');
after(()=>hook.deregister());
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');

test('all four model pages retain scientific controls and 2D data through scene failure and a fresh retry, without triggering whole-page recovery',async()=>{
 const originals=['document','__sceneRecovery'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)] as const);
 Object.defineProperty(globalThis,'document',{configurable:true,value:{hidden:false,addEventListener(){},removeEventListener(){}}});
 const flag={fail:false};Object.defineProperty(globalThis,'__sceneRecovery',{configurable:true,value:flag});
 const cases=[
  {Page:SolarLearningPage,url:'/mo-hinh-3d/trai-dat-mat-troi?from=geo6-b08',field:'solar-latitude',value:'-40',expected:-40},
  {Page:TerrainLearningPage,url:'/mo-hinh-3d/dia-hinh?from=geo6-b14',field:'terrain-interval',value:'50',expected:50},
  {Page:WaterLearningPage,url:'/mo-hinh-3d/luu-vuc?from=geo6-b19',field:'water-rain',value:'90',expected:90},
  {Page:OrographicLearningPage,url:'/mo-hinh-3d/gio-vuot-nui?from=geo8-b04',field:'oro-height',value:'2500',expected:2500},
 ];
 try{for(const c of cases){let tree:any;flag.fail=false;
   const element=()=>React.createElement(MemoryRouter,{initialEntries:[c.url]},React.createElement(FeedbackContext.Provider,{value:{reducedMotion:true,systemReduced:true,notify(){},toggleMotion(){}}},React.createElement(RouteErrorBoundary,null,React.createElement(c.Page))));
   try{
    await act(async()=>{tree=create(element());});
    await act(async()=>tree.root.findByProps({id:c.field}).props.onChange({target:{value:c.value}}));
    assert.equal(tree.root.findByProps({id:c.field}).props.value,c.expected);
    flag.fail=true;await act(async()=>tree.update(element()));
    assert.doesNotMatch(textOf(tree.root),/Chưa mở được trang học tập/);
    assert.equal(tree.root.findByProps({id:c.field}).props.value,c.expected);assert(tree.root.findAllByType('svg').length);assert.match(textOf(tree.root),/Chưa mở được/);
    flag.fail=false;const retry=tree.root.findAllByType('button').find((b:any)=>textOf(b)==='Không gian 3D');assert(retry);await act(async()=>retry.props.onClick());
    assert.equal(tree.root.findAllByProps({'data-scene-recovery':'ready'}).length,1);assert.equal(tree.root.findByProps({id:c.field}).props.value,c.expected);
   }finally{if(tree)await act(async()=>tree.unmount());}
  }}finally{for(const [key,descriptor] of originals){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}}
});

test('rejected lazy scene load keeps the parent draft and 2D fallback; a new attempt calls the loader again and late failures after unmount do not update the parent',async()=>{
 let failures=0,firstReject!:(reason:Error)=>void,lateReject!:(reason:Error)=>void;
 const first=new Promise<{default:React.ComponentType}>((_,reject)=>{firstReject=reject;});
 const late=new Promise<{default:React.ComponentType}>((_,reject)=>{lateReject=reject;});
 let request=0;const loader=()=>{request++;if(request===1)return first;if(request===3)return late;return Promise.resolve({default:()=>React.createElement('div',{'data-lazy-scene':'ready'})});};
 // Each retry creates a new React.lazy wrapper; the import transport may still require a page reload in some browsers.
 function Host(){const [Scene,setScene]=React.useState(()=>React.lazy(loader)),[visible,setVisible]=React.useState(true),[draft,setDraft]=React.useState('');return React.createElement('div',null,
  React.createElement('input',{value:draft,onChange:(e:any)=>setDraft(e.target.value)}),
  React.createElement('button',{onClick:()=>{setScene(()=>React.lazy(loader));setVisible(true);}},'Retry'),
  visible?React.createElement(ModelSceneBoundary,{onError:()=>{failures++;setVisible(false);},children:React.createElement(React.Suspense,{fallback:React.createElement('p',null,'Loading')},React.createElement(Scene))}):React.createElement('div',{'data-lazy-scene':'2d'}));}
 let tree:any;try{
  await act(async()=>{tree=create(React.createElement(Host));});await act(async()=>tree.root.findByType('input').props.onChange({target:{value:'Dự đoán đang viết'}}));
  await act(async()=>firstReject(new Error('Test scene chunk download failed')));
  assert.equal(tree.root.findByType('input').props.value,'Dự đoán đang viết');assert.equal(tree.root.findAllByProps({'data-lazy-scene':'2d'}).length,1);assert.equal(failures,1);
  // Resolve the second loader rather than reusing React.lazy's cached rejection.
  await act(async()=>tree.root.findByType('button').props.onClick());assert.equal(request,2);assert.equal(tree.root.findAllByProps({'data-lazy-scene':'ready'}).length,1);assert.equal(tree.root.findByType('input').props.value,'Dự đoán đang viết');
  await act(async()=>tree.root.findByType('button').props.onClick());assert.equal(request,3);await act(async()=>tree.unmount());tree=null;await act(async()=>lateReject(new Error('Test late scene chunk failure')));assert.equal(failures,1);
 }finally{if(tree)await act(async()=>tree.unmount());}
});
