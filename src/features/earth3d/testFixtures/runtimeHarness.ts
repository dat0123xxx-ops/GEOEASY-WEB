import * as THREE from 'three';
import {createSharedResource} from '../../../utils/sharedResource';

// CPU-only fixture: real scene/controls, fake renderer and event/RAF surfaces.
class Target {
  listeners=new Map<string,Set<(event:any)=>void>>();
  style:any={};attributes=new Map<string,string>();tabIndex=0;
  clientWidth=640;clientHeight=480;ownerDocument:any;
  addEventListener(type:string,callback:(event:any)=>void){if(!this.listeners.has(type))this.listeners.set(type,new Set());this.listeners.get(type)!.add(callback);}
  removeEventListener(type:string,callback:(event:any)=>void){this.listeners.get(type)?.delete(callback);}
  emit(type:string,event:any={}){for(const callback of [...(this.listeners.get(type)??[])])callback({type,target:this,preventDefault(){},...event});}
  setAttribute(name:string,value:string){this.attributes.set(name,value);}
  setPointerCapture(){}releasePointerCapture(){}
  getBoundingClientRect(){return {left:0,top:0,width:this.clientWidth,height:this.clientHeight};}
  remove(){state.canvases.delete(this);}
  get listenerCount(){return [...this.listeners.values()].reduce((n,set)=>n+set.size,0);}
}
class DocumentTarget extends Target {hidden=false;}
class Observer {
  connected=false;
  constructor(public callback:(entries:any[])=>void){state.observers.push(this);}
  observe(){this.connected=true;}
  disconnect(){this.connected=false;}
}
export const state={
  document:new DocumentTarget(),window:new Target(),canvases:new Set<Target>(),renderers:[] as FakeRenderer[],observers:[] as Observer[],
  frames:new Map<number,(time:number)=>void>(),frameId:0,time:0,loadCalls:0,modelDisposals:0,
};
export class FakeRenderer {
  domElement=new Target();renders=0;disposals=0;contextLosses=0;ratio=1;
  outputColorSpace:any;toneMapping:any;toneMappingExposure=1;
  constructor(){this.domElement.ownerDocument=state.document;state.renderers.push(this);}
  setPixelRatio(value:number){this.ratio=value;}
  setSize(width:number,height:number){this.domElement.clientWidth=width;this.domElement.clientHeight=height;}
  render(scene:THREE.Scene,camera:THREE.Camera){this.renders++;scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);}
  dispose(){this.disposals++;}
  forceContextLoss(){this.contextLosses++;}
}
let model:THREE.Group,geometry:THREE.SphereGeometry,material:THREE.MeshBasicMaterial;
let report!:(percent:number)=>void,resolve!:(value:THREE.Group)=>void,reject!:(error:Error)=>void;
let shared!:(callback?:(percent:number)=>void)=>Promise<THREE.Group>;
export function install(){
  const names=['window','document','performance','ResizeObserver','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame'];
  const descriptors=new Map(names.map(name=>[name,Object.getOwnPropertyDescriptor(globalThis,name)]));
  state.document=new DocumentTarget();state.window=new Target();state.canvases.clear();state.renderers=[];state.observers=[];state.frames.clear();state.frameId=state.time=state.loadCalls=state.modelDisposals=0;
  geometry=new THREE.SphereGeometry(2.5,16,8);material=new THREE.MeshBasicMaterial();model=new THREE.Group();model.add(new THREE.Mesh(geometry,material));
  geometry.addEventListener('dispose',()=>{state.modelDisposals++;});material.addEventListener('dispose',()=>{state.modelDisposals++;});
  shared=createSharedResource<THREE.Group>(progress=>{state.loadCalls++;report=progress;return new Promise((yes,no)=>{resolve=yes;reject=no;});});
  Object.defineProperties(globalThis,{
    window:{configurable:true,value:Object.assign(state.window,{devicePixelRatio:2})},document:{configurable:true,value:state.document},
    performance:{configurable:true,value:{now:()=>state.time}},
    ResizeObserver:{configurable:true,value:Observer},IntersectionObserver:{configurable:true,value:Observer},
    requestAnimationFrame:{configurable:true,value:(callback:(time:number)=>void)=>{state.frames.set(++state.frameId,callback);return state.frameId;}},
    cancelAnimationFrame:{configurable:true,value:(id:number)=>state.frames.delete(id)},
  });
  return ()=>{geometry.dispose();material.dispose();for(const [name,value]of descriptors){if(value)Object.defineProperty(globalThis,name,value);else Reflect.deleteProperty(globalThis,name);}};
}
export const host=()=>({clientWidth:1200,clientHeight:600,appendChild:(canvas:Target)=>state.canvases.add(canvas)}) as unknown as HTMLDivElement;
export const progress=(percent:number)=>report(percent);
export const complete=()=>resolve(model);
export const fail=()=>reject(new Error('Expected transfer error'));
export const flush=async()=>{for(let i=0;i<8;i++)await Promise.resolve();};
export function tick(milliseconds=16){const frames=[...state.frames.values()];state.frames.clear();state.time+=milliseconds;frames.forEach(callback=>callback(state.time));}
export function intersection(visible:boolean){state.observers.forEach(observer=>{if(observer.connected)observer.callback([{isIntersecting:visible}]);});}
export async function loadEarthModel(onProgress?:(percent:number)=>void):Promise<any>{
  const asset=await shared(onProgress);
  return {rootGroup:asset.clone(true),meshCount:1,triangleCount:224};
}
