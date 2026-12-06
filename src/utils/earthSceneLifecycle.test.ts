import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {createEarthState} from './earthLearningSession';

const require=createRequire(import.meta.url),{create,act}=require('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const threeURL=pathToFileURL(require.resolve('three').replace('three.cjs','three.module.js')).href;
// The actual component, procedural scenes and Three math run in Node. Only the
// renderer, controls, DOM event targets and clocks are CPU fixtures.
const bundle=await build({entryPoints:[fileURLToPath(new URL('../features/earthSystems3d/EarthScene.tsx',import.meta.url))],bundle:true,write:false,platform:'node',format:'esm',jsx:'automatic',logLevel:'silent',plugins:[{
 name:'earth-scene-cpu-lifecycle',setup(api){
  api.onResolve({filter:/^react(?:\/jsx-runtime)?$/},args=>({path:pathToFileURL(require.resolve(args.path)).href,external:true}));
  api.onResolve({filter:/^file:/},args=>({path:args.path,external:true}));
  api.onResolve({filter:/^three$/},()=>({path:'three',namespace:'earth-fixture'}));
  api.onResolve({filter:/^three\/examples\/jsm\/(?:controls\/OrbitControls|renderers\/SVGRenderer)\.js$/},args=>({path:args.path.includes('OrbitControls')?'controls':'svg',namespace:'earth-fixture'}));
  api.onResolve({filter:/^three\/examples\//},args=>({path:pathToFileURL(require.resolve(args.path)).href,external:true}));
  api.onLoad({filter:/.*/,namespace:'earth-fixture'},args=>({loader:'js',contents:args.path==='three'?`
   export * from ${JSON.stringify(threeURL)};
   export class WebGLRenderer{
    constructor({canvas}){this.domElement=canvas;this.disposals=0;this.renders=0;globalThis.__earthLifecycle.renderers.push(this);}
    setPixelRatio(){} setSize(){} render(scene){this.renders++;this.scene=scene;} dispose(){this.disposals++;}
   }
  `:args.path==='svg'?`
   export class SVGRenderer{
    constructor(){if(globalThis.__earthLifecycle.failSVG)throw Error('fixture unavailable');this.domElement=globalThis.__earthLifecycle.createCanvas();this.renders=0;globalThis.__earthLifecycle.renderers.push(this);}
    setQuality(){} setPrecision(){} setClearColor(){} setPixelRatio(){} setSize(){} render(scene){this.renders++;this.scene=scene;}
   }
  `:`
   import {Vector3} from ${JSON.stringify(threeURL)};
   export class OrbitControls{
    constructor(camera){this.camera=camera;this.object=camera;this.target=new Vector3();this.listeners=new Map();this.deltas=[];this.disposals=0;globalThis.__earthLifecycle.controls.push(this);}
    update(delta){if(delta!==undefined)this.deltas.push(delta);}
    addEventListener(key,callback){this.listeners.set(key,callback);} removeEventListener(key){this.listeners.delete(key);}
    dispose(){this.disposals++;}
   }
  `}));
 },
}]});
const {EarthScene}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].text+'\n//# sourceURL=earth-scene-lifecycle-fixture.mjs').toString('base64'));
const textOf=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(textOf).join('');

class Target{
 listeners=new Map<string,Set<(event:any)=>void>>();removed=false;
 clientWidth=800;clientHeight=480;
 addEventListener(key:string,handler:(event:any)=>void){if(!this.listeners.has(key))this.listeners.set(key,new Set());this.listeners.get(key)!.add(handler);}
 removeEventListener(key:string,handler:(event:any)=>void){this.listeners.get(key)?.delete(handler);if(!this.listeners.get(key)?.size)this.listeners.delete(key);}
 emit(key:string,event:any={}){for(const callback of [...(this.listeners.get(key)??[])])callback({preventDefault(){},...event});}
 setAttribute(){} remove(){this.removed=true;} getBoundingClientRect(){return{left:0,top:0,width:this.clientWidth,height:this.clientHeight};}
}

async function fixture(options:{webgl?:boolean;failSVG?:boolean;width?:number;height?:number}={}){
 const keys=['window','document','ResizeObserver','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame','__earthLifecycle'];
 const originals=new Map(keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const frames=new Map<number,FrameRequestCallback>(),documentTarget=new Target(),host=new Target(),owner:any={renderers:[],controls:[],canvases:[],intersections:[],resizes:[],failSVG:options.failSVG};
 const doc=Object.assign(documentTarget,{hidden:false,createElement:()=>owner.createCanvas()});let nextFrame=0,tree:any,state=createEarthState('structure'),playing=true,reducedMotion=false,pauses=0,toggles=0;
 const availability:boolean[]=[],running:boolean[]=[];
 owner.createCanvas=()=>{const canvas=Object.assign(new Target(),{getContext:(type:string)=>type==='webgl2'&&options.webgl!==false?{}:null});owner.canvases.push(canvas);return canvas;};
 Object.assign(host,{clientWidth:options.width??800,clientHeight:options.height??480,appendChild(){}});
 Object.defineProperties(globalThis,{
  __earthLifecycle:{configurable:true,value:owner},window:{configurable:true,value:{devicePixelRatio:1}},document:{configurable:true,value:doc},
  ResizeObserver:{configurable:true,value:class{closed=false;constructor(public callback:any){owner.resizes.push(this);}observe(){}disconnect(){this.closed=true;}}},
  IntersectionObserver:{configurable:true,value:class{closed=false;constructor(public callback:any){owner.intersections.push(this);}observe(){}disconnect(){this.closed=true;}}},
  requestAnimationFrame:{configurable:true,value:(callback:FrameRequestCallback)=>{frames.set(++nextFrame,callback);return nextFrame;}},
  cancelAnimationFrame:{configurable:true,value:(id:number)=>frames.delete(id)},
 });
 const render=()=>React.createElement(EarthScene,{state,autoRotate:playing,reducedMotion,onSelect(){},onBoundary(){},onPause(){pauses++;},onTogglePlayback(){toggles++;},onAvailabilityChange:(value:boolean)=>availability.push(value),onRunningChange:(value:boolean)=>running.push(value)});
 const restore=()=>{for(const key of keys){const descriptor=originals.get(key);if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}};
 try{
  await act(async()=>{tree=create(render(),{createNodeMock:(element:any)=>element.props.className==='ge-earth-canvas-host'?host:{style:{}}});});
  return{tree,owner,frames,doc,availability,running,get pauses(){return pauses;},get toggles(){return toggles;},
   latest:()=>owner.renderers.at(-1),canvas:()=>owner.renderers.at(-1)?.domElement,
   async tick(now:number){const callbacks=[...frames.values()];frames.clear();await act(async()=>callbacks.forEach(callback=>callback(now)));},
   async visible(value:boolean){await act(async()=>owner.intersections.at(-1).callback([{isIntersecting:value}]));},
   async hidden(value:boolean){doc.hidden=value;await act(async()=>doc.emit('visibilitychange'));},
   async lost(){await act(async()=>owner.renderers.at(-1).domElement.emit('webglcontextlost'));},
   async resize(width:number,height:number){host.clientWidth=width;host.clientHeight=height;await act(async()=>owner.resizes.at(-1).callback());},
   async update(next:{state?:typeof state;playing?:boolean;reducedMotion?:boolean}){state=next.state??state;playing=next.playing??playing;reducedMotion=next.reducedMotion??reducedMotion;await act(async()=>tree.update(render()));},
   async retry(){const button=tree.root.findAllByType('button').find((node:any)=>textOf(node)==='Thử mở lại 3D');assert(button);await act(async()=>button.props.onClick());},
   async close(){try{await act(async()=>tree.unmount());assert.equal(frames.size,0);assert(owner.controls.every((controls:any)=>controls.disposals===1&&controls.listeners.size===0));assert(owner.canvases.every((canvas:any)=>canvas.listeners.size===0));assert(owner.resizes.every((observer:any)=>observer.closed));assert(owner.intersections.every((observer:any)=>observer.closed));assert.equal(doc.listeners.size,0);}finally{restore();}},
  };
 }catch(error){if(tree)await act(async()=>tree.unmount());restore();throw error;}
}

test('Earth scene reports actual hidden/offscreen motion and resumes with a fresh frame origin',async()=>{
 const f=await fixture();
 try{
  assert.equal(f.availability.at(-1),true);assert.equal(f.running.at(-1),true);assert.equal(f.frames.size,1);
  await f.tick(100);await f.tick(150);assert.equal(f.latest().renders,2);assert.deepEqual(f.owner.controls[0].deltas,[0,.05]);
  const stale=[...f.frames.values()][0];await f.visible(false);assert.equal(f.frames.size,0);assert.equal(f.running.at(-1),false);assert.equal(f.availability.at(-1),true);
  await act(async()=>stale(50000));assert.equal(f.latest().renders,2);assert.equal(f.frames.size,0);
  await f.visible(true);await f.tick(100000);assert.equal(f.owner.controls[0].deltas.at(-1),0);assert.equal(f.running.at(-1),true);
  await f.hidden(true);assert.equal(f.frames.size,0);assert.equal(f.running.at(-1),false);
  await f.hidden(false);await f.tick(200000);assert.equal(f.owner.controls[0].deltas.at(-1),0);assert.equal(f.running.at(-1),true);
  await f.update({reducedMotion:true});assert.equal(f.running.at(-1),false);await f.tick(200050);assert.equal(f.frames.size,0);
  await f.update({reducedMotion:false,playing:false});assert.equal(f.running.at(-1),false);await f.tick(200100);assert.equal(f.frames.size,0);
 }finally{await f.close();assert.equal(f.latest().disposals,1);}
});

test('context loss cancels draws and blocks scene rebuilds until retry, disposing each scene once',async()=>{
 const f=await fixture();
 try{
  await f.tick(100);const renderer=f.latest(),root=renderer.scene.children.find((child:any)=>child.type==='Group');assert(root);
  const disposals=new Map<any,number>();root.traverse((object:any)=>{for(const resource of [object.geometry,...(Array.isArray(object.material)?object.material:[object.material])])if(resource&&!disposals.has(resource)){disposals.set(resource,0);resource.addEventListener('dispose',()=>disposals.set(resource,disposals.get(resource)!+1));}});assert(disposals.size>0);
  const stale=[...f.frames.values()][0];await f.lost();assert.equal(f.availability.at(-1),false);assert.equal(f.running.at(-1),false);assert.equal(f.frames.size,0);assert.equal(f.pauses,1);
  await f.update({state:{...createEarthState('structure'),peel:1},playing:true});await f.resize(640,480);await f.visible(false);await f.visible(true);await f.hidden(true);await f.hidden(false);
  await act(async()=>stale(100000));assert.equal(renderer.renders,1);assert.equal(f.frames.size,0);assert.equal(f.availability.at(-1),false);assert.equal(f.running.at(-1),false);
  await f.update({playing:false});await f.retry();assert.equal(renderer.disposals,1);for(const count of disposals.values())assert.equal(count,1);
  assert.notEqual(f.latest(),renderer);assert.equal(f.availability.at(-1),true);assert.equal(f.running.at(-1),false);await f.tick(200000);assert.equal(f.frames.size,0);
  await f.update({playing:true});assert.equal(f.running.at(-1),true);await f.tick(200050);assert.equal(f.frames.size,1);
 }finally{await f.close();assert(f.owner.renderers.every((renderer:any)=>renderer.disposals===1));}
});

test('zero-size Earth viewport waits for a measurable scene and preserves the same view when hidden and revealed',async()=>{
 const f=await fixture({width:0,height:480});
 try{
  assert.equal(f.availability.at(-1),false);assert.equal(f.running.at(-1),false);assert.equal(f.frames.size,0);
  await f.tick(10000);assert.equal(f.latest().renders,0);
  await f.resize(800,480);assert.equal(f.availability.at(-1),true);assert.equal(f.running.at(-1),true);
  await f.tick(20000);const renderer=f.latest(),root=renderer.scene.children.find((child:any)=>child.type==='Group'),camera=f.owner.controls[0].camera.position.clone();assert(root);
  await f.resize(800,0);assert.equal(f.availability.at(-1),false);assert.equal(f.running.at(-1),false);assert.equal(f.frames.size,0);
  await f.tick(100000);assert.equal(renderer.renders,1);
  await f.resize(800,480);await f.tick(200000);assert.equal(f.availability.at(-1),true);assert.equal(f.running.at(-1),true);
  assert.equal(f.latest(),renderer);assert(renderer.scene.children.includes(root));assert.equal(f.owner.controls[0].camera.position.distanceTo(camera),0);assert.equal(f.owner.controls[0].deltas.at(-1),0);
 }finally{await f.close();}
});

test('SVG fallback is available and total renderer failure stays unavailable through a retry',async()=>{
 const fallback=await fixture({webgl:false});
 try{assert.equal(fallback.tree.root.findByProps({className:'ge-earth-scene'}).props['data-renderer'],'vector');assert.equal(fallback.availability.at(-1),true);await fallback.tick(100);assert.equal(fallback.latest().renders,1);}
 finally{await fallback.close();}
 const failure=await fixture({webgl:false,failSVG:true});
 try{assert.equal(failure.availability.at(-1),false);assert.equal(failure.running.at(-1),false);assert.equal(failure.frames.size,0);assert.equal(failure.pauses,1);await failure.retry();assert.equal(failure.pauses,2);assert.equal(failure.availability.at(-1),false);assert.equal(failure.frames.size,0);}
 finally{await failure.close();}
});
