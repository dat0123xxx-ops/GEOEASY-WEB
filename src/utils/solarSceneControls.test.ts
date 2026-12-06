import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {DEFAULT_SOLAR_CONFIG} from '../features/solarLearning/solarGeometry';

const require=createRequire(import.meta.url),{create,act}=require('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const threeURL=pathToFileURL(require.resolve('three').replace('three.cjs','three.module.js')).href;
// Run the real component and Three math; renderer/controls are CPU fixtures, not GPU/browser evidence.
const bundle=await build({entryPoints:[fileURLToPath(new URL('../features/solarLearning/SolarScene.tsx',import.meta.url))],bundle:true,write:false,platform:'node',format:'esm',jsx:'automatic',logLevel:'silent',plugins:[{
 name:'solar-cpu-controls',setup(api){
  api.onResolve({filter:/^react(?:\/jsx-runtime)?$/},args=>({path:pathToFileURL(require.resolve(args.path)).href,external:true}));
  api.onResolve({filter:/^file:/},args=>({path:args.path,external:true}));
  api.onResolve({filter:/^three$/},()=>({path:'three',namespace:'solar-fixture'}));
  api.onResolve({filter:/^three\/examples\/jsm\/controls\/OrbitControls.js$/},()=>({path:'controls',namespace:'solar-fixture'}));
  api.onLoad({filter:/.*/,namespace:'solar-fixture'},args=>({loader:'js',contents:args.path==='three'?`
   export * from ${JSON.stringify(threeURL)};
   export class WebGLRenderer{
    constructor(){this.domElement=globalThis.__solarCamera.canvas;this.disposals=0;globalThis.__solarCamera.renderer=this;}
    setPixelRatio(){} setSize(){} render(){} dispose(){this.disposals++;}
   }
  `:`
   import {Vector3} from ${JSON.stringify(threeURL)};
   export class OrbitControls{
    constructor(camera){this.camera=camera;this.target=new Vector3();this.disposals=0;globalThis.__solarCamera.controls=this;}
    update(){} addEventListener(){} removeEventListener(){} dispose(){this.disposals++;}
   }
  `}));
 },
}]});
const {SolarScene}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);

test('zoom buttons and keys reach the expanded bounds and follow the orbit relative to Earth',async()=>{
 const globals=['window','ResizeObserver','__solarCamera'],original=new Map(globals.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const keys=new Map<string,(event:any)=>void>(),windowListeners=new Map(),state:any={controls:null,renderer:null,resize:null};
 const host={clientWidth:0,clientHeight:440,append(){}};
 state.canvas={setAttribute(){},addEventListener:(key:string,handler:any)=>keys.set(key,handler),removeEventListener:(key:string)=>keys.delete(key),remove(){}};
 Object.defineProperties(globalThis,{
  __solarCamera:{configurable:true,value:state},
  window:{configurable:true,value:{devicePixelRatio:1,addEventListener:(key:string,handler:any)=>windowListeners.set(key,handler),removeEventListener:(key:string)=>windowListeners.delete(key)}},
  ResizeObserver:{configurable:true,value:class{constructor(callback:any){state.resize=callback;}observe(){}disconnect(){state.disconnected=true;}}},
 });
 let tree:any,failures=0,toggles=0,interactions=0,ready=0;
 const distance=()=>state.controls.camera.position.distanceTo(state.controls.target);
 const click=async(label:string,count=1)=>{const b=tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);assert(b);await act(async()=>{for(let i=0;i<count;i++)b.props.onClick();});};
 try{
  await act(async()=>{tree=create(React.createElement(SolarScene,{config:DEFAULT_SOLAR_CONFIG,onReady(){ready++;},onError(){failures++;},onToggle(){toggles++;},onInteract(){interactions++;}}),{createNodeMock:()=>host});});
  assert.equal(ready,0,'A zero-width host must wait for a measurable frame');
  assert(distance()<24,'A hidden host must not push the camera to its far zoom bound');
  host.clientWidth=800;state.resize();assert.equal(ready,1);
  near(distance(),5/Math.tan(Math.PI/9));
  keys.get('keydown')!({key:' ',preventDefault(){}});keys.get('keydown')!({key:' ',repeat:true,preventDefault(){}});assert.equal(toggles,1);
  assert.equal(failures,0);assert.equal(state.controls.minDistance,2);assert.equal(state.controls.maxDistance,48);
  await click('Phóng to',30);assert(interactions>0);near(distance(),2);await click('Thu nhỏ',30);near(distance(),48);
  await click('Xem Trái Đất');near(distance(),2.3);assert.equal(state.controls.minDistance,.95);
  await click('Phóng to',30);near(distance(),.95);assert(distance()>.7+.1,'camera stays beyond the Earth surface and near plane');
  host.clientWidth=0;state.resize();near(distance(),.95);
  host.clientWidth=800;state.resize();near(distance(),.95);assert.equal(ready,1,'Hiding and revealing the same viewport preserves user zoom');
  const offset=state.controls.camera.position.clone().sub(state.controls.target);
  await act(async()=>tree.update(React.createElement(SolarScene,{config:{...DEFAULT_SOLAR_CONFIG,orbitDeg:90},onError(){failures++;}})));
  near(state.controls.target.x,0);near(state.controls.target.z,4);
  assert(state.controls.camera.position.clone().sub(state.controls.target).distanceTo(offset)<1e-8,'Earth focus follows motion without losing the chosen zoom');
  await click('Thu nhỏ',30);near(distance(),24);
  let prevented=0;keys.get('keydown')!({key:'+',preventDefault(){prevented++;}});near(distance(),19.2);
  keys.get('keydown')!({key:'-',preventDefault(){prevented++;}});near(distance(),24);assert.equal(prevented,2);
  host.clientWidth=320;state.resize();assert.equal(failures,0);
  keys.get('keydown')!({key:'Home',preventDefault(){}});assert.equal(state.controls.minDistance,2);assert.equal(state.controls.maxDistance,48);
 }finally{
  if(tree)await act(async()=>tree.unmount());
  assert.equal(keys.size,0);assert.equal(windowListeners.size,0);assert.equal(state.controls?.disposals,1);assert.equal(state.renderer?.disposals,1);assert(state.disconnected);
  for(const [key,value]of original)if(value)Object.defineProperty(globalThis,key,value);else Reflect.deleteProperty(globalThis,key);
 }
});
