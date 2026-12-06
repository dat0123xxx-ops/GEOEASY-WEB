import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {terrainById,terrainContours,terrainNode,terrainRoute} from '../features/terrainLearning/terrainGeometry';

const require=createRequire(import.meta.url),{create,act}=require('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const threeURL=pathToFileURL(require.resolve('three').replace('three.cjs','three.module.js')).href;
// Real component/Three objects, CPU renderer and controls fixtures. No browser/GPU claim.
const bundle=await build({entryPoints:[fileURLToPath(new URL('../features/terrainLearning/TerrainScene.tsx',import.meta.url))],bundle:true,write:false,platform:'node',format:'esm',jsx:'automatic',logLevel:'silent',plugins:[{
 name:'terrain-cpu-scene',setup(api){
  api.onResolve({filter:/^react(?:\/jsx-runtime)?$/},args=>({path:pathToFileURL(require.resolve(args.path)).href,external:true}));
  api.onResolve({filter:/^file:/},args=>({path:args.path,external:true}));
  api.onResolve({filter:/^three$/},()=>({path:'three',namespace:'terrain-fixture'}));
  api.onResolve({filter:/^three\/examples\/jsm\/controls\/OrbitControls.js$/},()=>({path:'controls',namespace:'terrain-fixture'}));
  api.onLoad({filter:/.*/,namespace:'terrain-fixture'},args=>({loader:'js',contents:args.path==='three'?`
   export * from ${JSON.stringify(threeURL)};
   import {Texture} from ${JSON.stringify(threeURL)};
   export class TextureLoader{load(url,onLoad,progress,onError){const texture=new Texture();const entry={url,texture,onLoad,onError,disposals:0};texture.addEventListener('dispose',()=>entry.disposals++);globalThis.__terrainCamera.textures.push(entry);return texture;}}
   export class WebGLRenderer{
    constructor(){if(globalThis.__terrainCamera.failCreation)throw new Error('WebGL fixture unavailable');this.disposals=0;this.renders=0;this.domElement=globalThis.__terrainCamera.canvas();globalThis.__terrainCamera.renderers.push(this);}
    setPixelRatio(){} setSize(width,height){if(globalThis.__terrainCamera.failSizing)throw new Error('Fixture resize failure');this.size=[width,height];} render(scene){if(globalThis.__terrainCamera.failRendering)throw new Error('Fixture draw failure');this.scene=scene;this.renders++;} dispose(){this.disposals++;}
   }
  `:`
   import {Vector3} from ${JSON.stringify(threeURL)};
   export class OrbitControls{
    constructor(camera){this.camera=camera;this.target=new Vector3();this.lastPosition=new Vector3();this.lastTarget=new Vector3();this.listeners=new Map();this.disposals=0;globalThis.__terrainCamera.controls.push(this);}
    update(){const changed=!this.camera.position.equals(this.lastPosition)||!this.target.equals(this.lastTarget);if(changed){this.lastPosition.copy(this.camera.position);this.lastTarget.copy(this.target);this.listeners.get('change')?.();}return changed;}
    addEventListener(key,callback){this.listeners.set(key,callback);} removeEventListener(key){this.listeners.delete(key);} dispose(){this.disposals++;}
   }
  `}));
 },
}]});
const {TerrainScene}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');
test('terrain scene keeps source data through display changes and releases old canvases, observers and geometry on replacement',async()=>{
 const originals=new Map(['window','ResizeObserver','__terrainCamera','Image'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)])),windowListeners=new Map();
 const state:any={renderers:[],controls:[],observers:[],canvases:[],textures:[],canvas(){const handlers=new Map();const c={handlers,setAttribute(){},addEventListener:(key:string,h:any)=>handlers.set(key,h),removeEventListener:(key:string)=>handlers.delete(key),remove(){(c as any).removed=true;}};state.canvases.push(c);return c;}};
 Object.defineProperties(globalThis,{
  __terrainCamera:{configurable:true,value:state},window:{configurable:true,value:{devicePixelRatio:2,addEventListener:(key:string,h:any)=>windowListeners.set(key,h),removeEventListener:(key:string)=>windowListeners.delete(key)}},
  ResizeObserver:{configurable:true,value:class{connected=true;callback:any;constructor(callback:any){this.callback=callback;state.observers.push(this);}observe(){}disconnect(){this.connected=false;}}},
  Image:{configurable:true,value:class{}},
 });
 const source=(id:string)=>{const data=terrainById(id),a=terrainNode(data,21),b=terrainNode(data,27);return{data,contours:terrainContours(data,100),routes:[terrainRoute(data,'direct',a,b),terrainRoute(data,'rim',a,b)]};};
 const frameRef={current:(_seconds:number)=>{}},readiness:boolean[]=[],host={clientWidth:0,clientHeight:0,append(){}};let toggles=0,pauses=0;
 let props={...source('hill'),exaggeration:1,showContours:true,frameRef,onReady(value:boolean){readiness.push(value);},onToggle(){toggles++;},onPause(){pauses++;},onError(){errors++;}},tree:any,errors=0;
 const current=()=>state.controls.at(-1),distance=()=>current().camera.position.distanceTo(current().target);
 const click=async(label:string,count=1)=>{const b=tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);assert(b);await act(async()=>{for(let i=0;i<count;i++)b.props.onClick();});};
 try{
  await act(async()=>{tree=create(React.createElement(TerrainScene,props),{createNodeMock:()=>host});});
  assert.equal(errors,0);assert.equal(state.renderers.length,1);assert.equal(windowListeners.size,1);
  assert.deepEqual(readiness,[]);frameRef.current(1/30);assert.equal(state.renderers[0].renders,0,'an unmeasurable host neither draws nor starts playback');
  host.clientWidth=800;host.clientHeight=440;state.observers[0].callback();
  assert.deepEqual(readiness,[true]);
  assert.deepEqual(state.renderers[0].size,[800,440]);assert.equal(state.renderers[0].renders,1,'the first sized view draws once');
  const initialRenders=state.renderers[0].renders;state.observers[0].callback();windowListeners.get('resize')();assert.equal(state.renderers[0].renders,initialRenders,'equal-size observations must not reset or redraw the camera');
  assert.equal(state.textures.length,1);assert.equal(state.textures[0].url,'/assets/geoeasy/terrain-detail-normal.png');state.textures[0].onLoad(state.textures[0].texture);
  for(let i=0;i<120;i++)frameRef.current(1/30);assert.equal(state.renderers.length,1);
  state.canvases[0].handlers.get('keydown')({key:' ',repeat:false,preventDefault(){}});state.canvases[0].handlers.get('keydown')({key:' ',repeat:true,preventDefault(){}});assert.equal(toggles,1);
  await click('Phóng to',40);assert(pauses>0);assert(Math.abs(distance()-2)<1e-7);await click('Thu nhỏ',40);assert(Math.abs(distance()-150)<1e-7);
  await click('Nhìn từ trên');assert(current().camera.position.y>current().camera.position.z);
  await click('Xoay trái');await click('Phóng to');
  const before=current().camera.position.clone().sub(current().target),targetBefore=current().target.clone(),rendersBefore=state.renderers[0].renders;
  host.clientWidth=320;state.observers[0].callback();
  const after=current().camera.position.clone().sub(current().target);
  assert(before.clone().normalize().distanceTo(after.clone().normalize())<1e-7,'resize preserves the selected viewing direction');
  assert(current().target.equals(targetBefore));assert(Math.abs(after.length()/before.length()-440/320)<1e-7,'resize preserves the zoom relative to a fitted view');
  assert.equal(state.renderers[0].renders,rendersBefore+1,'a camera change draws once even when controls emits change');
  const preserved=current().camera.position.clone(),hiddenRenders=state.renderers[0].renders;
  host.clientHeight=0;state.observers[0].callback();assert.equal(readiness.at(-1),false);frameRef.current(1/30);assert.equal(state.renderers[0].renders,hiddenRenders);
  host.clientHeight=440;state.observers[0].callback();assert.equal(readiness.at(-1),true);assert.equal(state.renderers[0].renders,hiddenRenders+1);assert(current().camera.position.equals(preserved),'returning to the same size preserves the chosen camera');
  host.clientHeight=0;state.observers[0].callback();const beforeHiddenHeightChange=state.renderers[0].renders;
  props={...props,exaggeration:3};await act(async()=>tree.update(React.createElement(TerrainScene,props)));assert.equal(state.renderers[0].renders,beforeHiddenHeightChange);
  host.clientHeight=440;state.observers[0].callback();assert.equal(current().target.y,6,'a height change while hidden is fitted when the host becomes measurable');assert.equal(state.renderers[0].renders,beforeHiddenHeightChange+1);
  const group=state.renderers[0].scene.children.find((o:any)=>o.isGroup),routeData=JSON.stringify(props.routes);
  props={...props,exaggeration:3,showContours:false};await act(async()=>tree.update(React.createElement(TerrainScene,props)));
  assert.equal(state.renderers.length,1);assert.equal(group.scale.y,3);assert.equal(group.children.find((o:any)=>o.isLineSegments).visible,false);assert.equal(JSON.stringify(props.routes),routeData);
  const disposed=new Map<any,number>();group.traverse((o:any)=>{for(const resource of [o.geometry,...(Array.isArray(o.material)?o.material:[o.material])].filter(Boolean))if(!disposed.has(resource)){disposed.set(resource,0);resource.addEventListener('dispose',()=>disposed.set(resource,disposed.get(resource)!+1));}});
  props={...props,...source('flat')};await act(async()=>tree.update(React.createElement(TerrainScene,props)));
  assert.equal(state.renderers.length,2);assert.equal(state.renderers[0].disposals,1);assert.equal(state.canvases[0].handlers.size,0);assert(state.canvases[0].removed);assert.equal(state.observers[0].connected,false);for(const n of disposed.values())assert.equal(n,1);
  assert.equal(state.textures[0].disposals,1);state.textures[1].onError(new Error('Fixture texture unavailable'));
  const oldRenders=state.renderers[0].renders;state.observers[0].callback();state.textures[0].onLoad(state.textures[0].texture);assert.equal(state.renderers[0].renders,oldRenders);
  let prevented=0;state.canvases.at(-1).handlers.get('keydown')({key:'+',preventDefault(){prevented++;}});assert.equal(prevented,1);
  state.canvases.at(-1).handlers.get('webglcontextlost')({preventDefault(){prevented++;}});assert.equal(errors,1);assert.equal(readiness.at(-1),false);
  state.canvases.at(-1).handlers.get('webglcontextlost')({preventDefault(){}});assert.equal(errors,1,'one failed scene reports its error once');
  const failedSurface=state.renderers.at(-1).scene.children.find((o:any)=>o.isGroup).children.find((o:any)=>o.isMesh),normalMap=failedSurface.material.normalMap;
  state.textures.at(-1).onLoad(state.textures.at(-1).texture);assert.equal(failedSurface.material.normalMap,normalMap,'late texture delivery cannot mutate a failed scene');
  state.failCreation=true;props={...props,...source('ridge')};await act(async()=>tree.update(React.createElement(TerrainScene,props)));assert.equal(errors,2);assert.equal(state.renderers.length,2);
  state.failCreation=false;props={...props,...source('hill')};await act(async()=>tree.update(React.createElement(TerrainScene,props)));assert.equal(readiness.at(-1),true);
  state.failRendering=true;assert.doesNotThrow(()=>frameRef.current(1/30));assert.equal(errors,3);assert.equal(readiness.at(-1),false);
  frameRef.current(1/30);assert.equal(errors,3,'a later draw failure stops frame work and requests fallback once');
  state.failRendering=false;props={...props,...source('flat'),exaggeration:2};await act(async()=>tree.update(React.createElement(TerrainScene,props)));
  assert.equal(state.renderers.at(-1).renders,1,'a replacement with changed display props avoids a duplicate initial draw');
  state.failSizing=true;host.clientWidth=350;assert.doesNotThrow(()=>state.observers.at(-1).callback());assert.equal(errors,4);assert.equal(readiness.at(-1),false);
  const broken={...props,createObjects(){throw new Error('Fixture object failure');}};
  await act(async()=>tree.update(React.createElement(TerrainScene,broken)));assert.equal(errors,5);assert.equal(readiness.at(-1),false);
 }finally{
  if(tree)await act(async()=>tree.unmount());
  try{assert.equal(windowListeners.size,0);for(const renderer of state.renderers)assert.equal(renderer.disposals,1);for(const texture of state.textures)assert.equal(texture.disposals,1);for(const control of state.controls)assert.equal(control.disposals,1);for(const canvas of state.canvases){assert.equal(canvas.handlers.size,0);assert(canvas.removed);}assert(state.observers.every((o:any)=>!o.connected));}
  finally{for(const [key,value]of originals)if(value)Object.defineProperty(globalThis,key,value);else Reflect.deleteProperty(globalThis,key);}
 }
});
