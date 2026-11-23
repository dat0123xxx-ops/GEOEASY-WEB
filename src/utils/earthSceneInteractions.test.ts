import test from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { clearSceneMomentum, createSceneTapGesture } from './earthSceneInteractions';

// EventTarget fixture for real OrbitControls; no DOM, WebGL or simulated browser.
class Target {
  style = {};
  clientWidth = 640;
  clientHeight = 480;
  ownerDocument: Target = this;
  listeners = new Map<string,Set<(event:any)=>void>>();
  addEventListener(type:string, listener:(event:any)=>void) {
    if(!this.listeners.has(type))this.listeners.set(type,new Set());
    this.listeners.get(type)!.add(listener);
  }
  removeEventListener(type:string, listener:(event:any)=>void) {this.listeners.get(type)?.delete(listener);}
  emit(type:string, event:Record<string,unknown>) {for(const listener of [...(this.listeners.get(type)??[])])listener({...event,type,preventDefault(){}});}
  setPointerCapture() {}
  releasePointerCapture() {}
  getBoundingClientRect() {return {left:0,top:0,width:this.clientWidth,height:this.clientHeight};}
}

test('a camera reset after a real OrbitControls drag stays at its requested view',()=>{
  const document=new Target(),canvas=new Target();canvas.ownerDocument=document;
  const camera=new PerspectiveCamera(40,640/480,.1,80);
  const initial=new Vector3(3.4,2.1,5.8).normalize().multiplyScalar(6.55);
  camera.position.copy(initial);
  const controls=new OrbitControls(camera,canvas as unknown as HTMLElement);
  controls.enableDamping=true;controls.dampingFactor=.09;controls.enablePan=false;
  try {
    canvas.emit('pointerdown',{pointerId:1,pointerType:'mouse',button:0,clientX:180,clientY:200});
    document.emit('pointermove',{pointerId:1,pointerType:'mouse',button:0,clientX:260,clientY:200});
    document.emit('pointerup',{pointerId:1,pointerType:'mouse',button:0,clientX:260,clientY:200});
    const dragged=camera.position.clone();
    controls.update();
    assert.ok(camera.position.distanceTo(dragged)>.01,'The fixture must leave actual drag momentum');
    clearSceneMomentum(controls);
    camera.position.copy(initial);controls.target.set(0,0,0);controls.update();
    assert.ok(camera.position.distanceTo(initial)<1e-10);
    for(let frame=0;frame<120;frame++)controls.update();
    assert.ok(camera.position.distanceTo(initial)<1e-10,'The view must not drift after reset');
    assert.equal(controls.enableDamping,true);
  } finally {controls.dispose();}
});

test('clearing momentum preserves camera, target and normal/reduced-motion settings',()=>{
  const document=new Target(),canvas=new Target();canvas.ownerDocument=document;
  const camera=new PerspectiveCamera(40,1,.1,80);camera.position.set(3,2,6);
  const controls=new OrbitControls(camera,canvas as unknown as HTMLElement);
  try {
    controls.target.set(.1,.2,.3);controls.update();
    for(const damping of [false,true])for(const autoRotate of [false,true]){
      controls.enableDamping=damping;controls.autoRotate=autoRotate;
      const position=camera.position.clone(),target=controls.target.clone();
      clearSceneMomentum(controls);
      assert.ok(camera.position.distanceTo(position)<1e-10);
      assert.ok(controls.target.distanceTo(target)<1e-10);
      assert.equal(controls.enableDamping,damping);
      assert.equal(controls.autoRotate,autoRotate);
    }
  } finally {controls.dispose();}
});

const pointer=(pointerId:number,clientX=320,clientY=240,button=0)=>({pointerId,clientX,clientY,button});

test('single pointer selection requires a matching left-button press and release',()=>{
  const tap=createSceneTapGesture();
  assert.equal(tap.pointerUp(pointer(1)),false);
  for(const id of [1,11]){tap.pointerDown(pointer(id));assert.equal(tap.pointerUp(pointer(id)),true);}
  for(const button of [1,2]){tap.pointerDown(pointer(1,320,240,button));assert.equal(tap.pointerUp(pointer(1,320,240,button)),false);}
  tap.pointerDown(pointer(1));assert.equal(tap.pointerUp(pointer(2)),false);
  tap.pointerCancel(pointer(1));
  tap.pointerDown(pointer(3));tap.pointerCancel(pointer(3));assert.equal(tap.pointerUp(pointer(3)),false);
  tap.pointerDown(pointer(4));assert.equal(tap.pointerUp(pointer(4)),true);
});

test('a two-finger gesture never selects on either lift order and a later single tap still works',()=>{
  for(const firstLift of [11,12]){
    const tap=createSceneTapGesture();
    tap.pointerDown(pointer(11,280));tap.pointerDown(pointer(12));
    tap.pointerMove(pointer(11,240));
    assert.equal(tap.pointerUp(pointer(firstLift,firstLift===11?240:320)),false);
    assert.equal(tap.pointerUp(pointer(firstLift===11?12:11,firstLift===11?320:240)),false);
    tap.pointerDown(pointer(13));assert.equal(tap.pointerUp(pointer(13)),true);
    tap.pointerDown(pointer(21));tap.pointerDown(pointer(22));tap.pointerCancel(pointer(22));
    assert.equal(tap.pointerUp(pointer(21)),false);
    tap.pointerDown(pointer(23));assert.equal(tap.pointerUp(pointer(23)),true);
  }
});

test('dragging away and returning to the start does not become a tap',()=>{
  const tap=createSceneTapGesture();
  tap.pointerDown(pointer(1));tap.pointerMove(pointer(1,360));tap.pointerMove(pointer(1));
  assert.equal(tap.pointerUp(pointer(1)),false);
  tap.pointerDown(pointer(2));assert.equal(tap.pointerUp(pointer(2,330)),false);
  tap.pointerDown(pointer(3));tap.pointerMove(pointer(3,322));assert.equal(tap.pointerUp(pointer(3,322)),true);
});
