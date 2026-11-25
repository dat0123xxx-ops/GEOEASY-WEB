import test from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {DEFAULT_CALIBRATION_CONFIG} from './geoCoordinates';

// Bundle the real runtime, replacing only the renderer and asset transport.
// These are CPU unit tests, not browser/WebGL performance measurements.
const require=createRequire(import.meta.url),runtimePath=fileURLToPath(new URL('./EarthRuntime.ts',import.meta.url));
const fixturePath=fileURLToPath(new URL('./testFixtures/runtimeHarness.ts',import.meta.url));
const threePath=require.resolve('three').replace('three.cjs','three.module.js');
const output=await build({stdin:{contents:`export {EarthRuntime} from ${JSON.stringify(runtimePath)};export * from ${JSON.stringify(fixturePath)};`,resolveDir:fileURLToPath(new URL('.',import.meta.url)),loader:'ts'},platform:'node',format:'esm',bundle:true,write:false,logLevel:'silent',plugins:[{
  name:'cpu-runtime-fixture',setup(api){
    api.onResolve({filter:/^three$/},()=>({path:'three',namespace:'cpu-three'}));
    api.onResolve({filter:/.*/,namespace:'cpu-three'},args=>({path:args.path,namespace:'file'}));
    api.onLoad({filter:/.*/,namespace:'cpu-three'},()=>({contents:`export * from ${JSON.stringify(threePath)};export {FakeRenderer as WebGLRenderer} from ${JSON.stringify(fixturePath)};`,loader:'js'}));
    api.onResolve({filter:/^\.\/EarthModel$/},()=>({path:fixturePath}));
  },
}]});
const harness=await import('data:text/javascript;base64,'+Buffer.from(output.outputFiles[0].text).toString('base64'));
const options=()=>({calibration:{...DEFAULT_CALIBRATION_CONFIG},showGrid:true,showMarkers:true,showPolarAxis:false,autoRotate:false,reducedMotion:true,calibrating:false});
const callbacks=(seen:number[]=[],errors:string[]=[])=>({onProgress:(value:number)=>seen.push(value),onSelect(){},onError:(value:string)=>errors.push(value),onKeyboardInteraction(){}});
function cleaned(){
  assert.equal(harness.state.canvases.size,0);assert.equal(harness.state.frames.size,0);
  assert.equal(harness.state.document.listenerCount,0);assert.equal(harness.state.window.listenerCount,0);
  assert.ok(harness.state.observers.every((item:any)=>!item.connected));
  for(const renderer of harness.state.renderers){assert.equal(renderer.disposals,1);assert.equal(renderer.contextLosses,1);assert.equal(renderer.domElement.listenerCount,0);}
}

test('Space toggles loaded globe playback once and camera interaction requests a pause',async()=>{
 const restore=harness.install();let toggles=0,pauses=0;
 const runtime=new harness.EarthRuntime(harness.host(),{...options(),autoRotate:true,reducedMotion:false},{...callbacks(),onTogglePlayback(){toggles++;},onKeyboardInteraction(){pauses++;}});
 try{
  const opening=runtime.start();await harness.flush();harness.complete();await opening;
  const canvas=harness.state.renderers[0].domElement;
  canvas.emit('keydown',{key:' ',repeat:false});canvas.emit('keydown',{key:' ',repeat:true});canvas.emit('keydown',{key:' ',ctrlKey:true});canvas.emit('keydown',{key:' ',target:{}});assert.equal(toggles,1);
  runtime.controls.dispatchEvent({type:'start'});assert.equal(pauses,1);
 }finally{runtime.dispose();cleaned();restore();}
});

test('a closed pending viewer cannot reattach; reopening shares transfer and its current progress',async()=>{
  const restore=harness.install(),first:number[]=[],second:number[]=[];
  const a=new harness.EarthRuntime(harness.host(),options(),callbacks(first));let b:any;
  try{
    const old=a.start();await harness.flush();harness.progress(73);a.dispose();
    b=new harness.EarthRuntime(harness.host(),options(),callbacks(second));const next=b.start();
    assert.deepEqual(second,[73]);harness.progress(86);harness.complete();
    assert.equal(await old,null);assert.ok(await next);assert.equal(harness.state.loadCalls,1);
    assert.deepEqual(first,[73]);assert.deepEqual(second,[73,86,100]);
    assert.equal(harness.state.canvases.size,1);assert.equal(a.root,null);assert.ok(b.root);
  }finally{a.dispose();b?.dispose();cleaned();restore();}
});

test('warm reopen reuses the model while each viewer owns and releases its overlays and renderer',async()=>{
  const restore=harness.install();let current:any;
  try{
    for(let cycle=0;cycle<8;cycle++){
      current=new harness.EarthRuntime(harness.host(),options(),callbacks());const opening=current.start();
      if(cycle===0){await harness.flush();harness.complete();}
      await opening;harness.tick();assert.ok(harness.state.renderers.at(-1).renders>0);
      current.dispose();current.dispose();
      assert.equal(harness.state.modelDisposals,0,'Viewer disposal must not destroy cache-owned geometry/material');
      cleaned();
    }
    assert.equal(harness.state.loadCalls,1);
  }finally{current?.dispose();restore();}
});

test('hidden or offscreen viewers stop frames and resume one frame when visible',async()=>{
  const restore=harness.install(),runtime=new harness.EarthRuntime(harness.host(),{...options(),autoRotate:true,reducedMotion:false},callbacks());
  try{
    const opening=runtime.start();await harness.flush();harness.complete();await opening;harness.tick();
    assert.equal(harness.state.frames.size,1);
    harness.state.document.hidden=true;harness.state.document.emit('visibilitychange');assert.equal(harness.state.frames.size,0);
    runtime.setOptions({...options(),autoRotate:true,reducedMotion:false});assert.equal(harness.state.frames.size,0);
    harness.state.document.hidden=false;harness.state.document.emit('visibilitychange');assert.equal(harness.state.frames.size,1);
    harness.intersection(false);assert.equal(harness.state.frames.size,0);harness.intersection(true);assert.equal(harness.state.frames.size,1);
    runtime.setOptions(options());harness.tick();assert.equal(harness.state.frames.size,0);
  }finally{runtime.dispose();cleaned();restore();}
});

test('a failed transfer can be retried in a new viewer without stale canvas or listeners',async()=>{
  const restore=harness.install();let current=new harness.EarthRuntime(harness.host(),options(),callbacks());
  try{
    const failed=current.start();await harness.flush();harness.fail();await assert.rejects(failed,/Expected transfer error/);current.dispose();cleaned();
    current=new harness.EarthRuntime(harness.host(),options(),callbacks());const opening=current.start();await harness.flush();harness.complete();assert.ok(await opening);
    assert.equal(harness.state.loadCalls,2);
  }finally{current.dispose();cleaned();restore();}
});

test('context loss during loading disposes once and suppresses late progress or scene attachment',async()=>{
  const restore=harness.install(),seen:number[]=[],errors:string[]=[];
  const runtime=new harness.EarthRuntime(harness.host(),options(),callbacks(seen,errors));
  try{
    const opening=runtime.start();await harness.flush();harness.state.renderers[0].domElement.emit('webglcontextlost');
    harness.progress(90);harness.complete();assert.equal(await opening,null);
    assert.deepEqual(seen,[]);assert.equal(errors.length,1);assert.equal(runtime.root,null);cleaned();
  }finally{runtime.dispose();restore();}
});
