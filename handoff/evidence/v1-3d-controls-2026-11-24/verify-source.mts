// Source-level CPU reproduction only. No browser, WebGL, server, app edits, or packages.
import {createRequire} from 'node:module';
import {clearSceneMomentum,createSceneTapGesture} from '/workspace/sites/geoeasy/src/utils/earthSceneInteractions.ts';
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const repo='/workspace/sites/geoeasy';
const require=createRequire(`${repo}/package.json`);
const THREE=await import(pathToFileURL(require.resolve('three').replace('three.cjs','three.module.js')));
const {OrbitControls}=await import(pathToFileURL(require.resolve('three/examples/jsm/controls/OrbitControls.js')));
const {transformSync}=require('esbuild');
const before=!!process.argv[2];
const source=readFileSync(process.argv[2]||`${repo}/src/features/earthSystems3d/EarthScene.tsx`,'utf8');
class Target {
  constructor(){this.listeners=new Map();this.style={};this.clientWidth=640;this.clientHeight=480;}
  addEventListener(type,fn){if(!this.listeners.has(type))this.listeners.set(type,new Set());this.listeners.get(type).add(fn);}
  removeEventListener(type,fn){this.listeners.get(type)?.delete(fn);}
  emit(type,event){for(const fn of [...(this.listeners.get(type)??[])])fn({...event,type,preventDefault(){}});}
  setPointerCapture(){} releasePointerCapture(){}
  getBoundingClientRect(){return {left:0,top:0,width:640,height:480};}
}
const document=new Target(),canvas=new Target();canvas.ownerDocument=document;
const camera=new THREE.PerspectiveCamera(40,640/480,.1,80);camera.position.set(3.4,2.1,5.8).normalize().multiplyScalar(6.55);
const controls=new OrbitControls(camera,canvas);controls.enablePan=false;controls.enableDamping=true;controls.dampingFactor=.09;controls.minDistance=3;controls.maxDistance=18;
const current={current:{state:{module:'structure'},onSelect(){},onBoundary(){}}};
const resetSource=source.slice(source.indexOf('    const reset=()=>{'),source.indexOf('\n    runtime.current=',source.indexOf('    const reset=()=>{')));
const resetJs=transformSync(`${resetSource}\nreturn reset;`,{loader:'ts',format:'cjs'}).code;
const reset=new Function('clearSceneMomentum','THREE','current','camera','controls','requestDraw','getMonsoonRegion','globePoint',resetJs)(clearSceneMomentum,THREE,current,camera,controls,()=>{},()=>null,()=>null);
reset();const baseline=camera.position.clone();
canvas.emit('pointerdown',{pointerId:1,pointerType:'mouse',button:0,clientX:180,clientY:200});
document.emit('pointermove',{pointerId:1,pointerType:'mouse',button:0,clientX:260,clientY:200});
document.emit('pointerup',{pointerId:1,pointerType:'mouse',button:0,clientX:260,clientY:200});
assert.ok(Math.abs(controls._sphericalDelta.theta)>0,'real drag leaves damping residual');
reset();const immediately=camera.position.clone();
for(let i=0;i<120;i++)controls.update();
const after=camera.position.clone();
const angle=(a,b)=>a.angleTo(b)*180/Math.PI;
const damping={immediateResetDeviationDegrees:angle(baseline,immediately),settledResetDeviationDegrees:angle(baseline,after),motionAfterResetDegrees:angle(immediately,after)};
assert.ok(before?damping.settledResetDeviationDegrees>20:damping.settledResetDeviationDegrees<1e-5);
controls.dispose();
// Run the current component's exact pointer recognizer on a real Three raycast.
camera.position.set(0,0,6.55);camera.lookAt(0,0,0);camera.updateMatrixWorld(true);
const root=new THREE.Group(),mesh=new THREE.Mesh(new THREE.SphereGeometry(2,32,16),new THREE.MeshBasicMaterial());mesh.userData.selection='crust';root.add(mesh);root.updateMatrixWorld(true);
const runtime={current:{built:{root}}};let selected=[];
current.current.onSelect=id=>selected.push(id);
const start=source.indexOf(before?'    let down={x:0,y:0};':'    const tap=');
assert.ok(start>=0);
const pointerSource=source.slice(start,source.indexOf('\n    const keyDown=',start));
const pointerJs=transformSync(`${pointerSource}\nreturn {pointerDown,pointerUp};`,{loader:'ts',format:'cjs'}).code;
const {pointerDown,pointerUp}=new Function('createSceneTapGesture','THREE','current','runtime','camera','canvas',pointerJs)(createSceneTapGesture,THREE,current,runtime,camera,canvas);
pointerDown({pointerId:1,pointerType:'mouse',button:0,clientX:320,clientY:240});pointerUp({pointerId:1,pointerType:'mouse',button:0,clientX:320,clientY:240});
assert.deepEqual(selected,['crust'],'single click baseline');selected=[];
pointerDown({pointerId:11,pointerType:'touch',button:0,clientX:280,clientY:240});
pointerDown({pointerId:12,pointerType:'touch',button:0,clientX:320,clientY:240});
// First finger moves from x280 to x240 during pinch; recognizer has no move handler.
// Second finger stays put and lifts, a valid end of a two-finger zoom gesture.
pointerUp({pointerId:12,pointerType:'touch',button:0,clientX:320,clientY:240});
const touch={unwantedSelectionsAfterTwoFingerGesture:selected};assert.deepEqual(selected,before?['crust']:[]);
mesh.geometry.dispose();mesh.material.dispose();
const result={method:'actual EarthScene reset/pointer handler source, actual installed OrbitControls and Raycaster, CPU event fixture; not a browser/GPU check',damping,touch};

console.log(JSON.stringify(result,null,2));
