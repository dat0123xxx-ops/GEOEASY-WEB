import {sceneGuides} from '../modelMotion/sceneGuides';
import {createSceneRenderer,type CanvasScene} from '../modelMotion/CanvasScene';
import React,{useEffect,useRef} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {EARTH_ATLAS_URL,applyEarthAtlas,prepareEarthAtlas} from '../modelMotion/cinematicMaterials';
import {createSolarObjects} from './solarSceneObjects';
import type {SolarConfig} from './solarGeometry';

export function SolarScene({config,onError,onInteract,onToggle,onReady}:{config:SolarConfig;onError:()=>void;onInteract?:()=>void;onToggle?:()=>void;onReady?:()=>void}){
 const host=useRef<HTMLDivElement>(null),update=useRef<(c:SolarConfig)=>void>(()=>{}),latest=useRef(config),error=useRef(onError);
 const viewpoint=useRef<(view:'whole'|'earth'|'left'|'right'|'in'|'out')=>void>(()=>{});
 latest.current=config;error.current=onError;
 const motion=useRef({onInteract,onToggle,onReady});motion.current={onInteract,onToggle,onReady};
 useEffect(()=>{
  const target=host.current!;
  let guides:ReturnType<typeof sceneGuides>;
  let renderer:THREE.WebGLRenderer|CanvasScene|undefined,controls:OrbitControls|undefined,resize:ResizeObserver|undefined,closed=false,focusEarth=false,ready=false,lastWidth=0,lastHeight=0;
  let atlas:THREE.Texture|undefined;
  const objects=createSolarObjects(),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.1,80);
  camera.position.set(1.4,6.4,10.5);scene.add(objects.group);
  const render=()=>{if(!closed){renderer?.render(scene,camera);guides?.draw(camera,lastWidth,lastHeight);}};
  const fit=()=>{
   if(closed)return;
   const w=target.clientWidth,h=target.clientHeight;if(w<=0||h<=0)return;
   camera.aspect=w/h;camera.updateProjectionMatrix();
   if(controls&&(w!==lastWidth||h!==lastHeight)){const offset=camera.position.clone().sub(controls.target),needed=(focusEarth ? .82 : 5)/(Math.tan(Math.PI/9)*Math.min(camera.aspect,1));if(offset.length()<needed){camera.position.copy(controls.target).add(offset.setLength(needed));controls.update();}}
   lastWidth=w;lastHeight=h;
   const dpr=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1800000/(w*h)));
   renderer?.setPixelRatio(dpr);renderer?.setSize(w,h,false);render();
   if(renderer&&!ready){ready=true;motion.current.onReady?.();}
  };
  const whole=()=>{focusEarth=false;controls?.target.set(0,0,0);if(controls){controls.minDistance=2;controls.maxDistance=48;}if(target.clientWidth<=0||target.clientHeight<=0)return;camera.position.set(1.4,6.4,10.5).normalize().multiplyScalar(Math.max(13,5/(Math.tan(Math.PI/9)*Math.min(camera.aspect,1))));controls?.update();render();};
  const zoom=(scale:number)=>{if(!controls)return;const offset=camera.position.clone().sub(controls.target).multiplyScalar(scale).clampLength(controls.minDistance,controls.maxDistance);camera.position.copy(controls.target).add(offset);controls.update();render();};
  const key=(event:KeyboardEvent)=>{
   if(event.altKey||event.ctrlKey||event.metaKey)return;
   if(event.key===' '||event.code==='Space'){event.preventDefault();if(!event.repeat)motion.current.onToggle?.();return;}
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(event.key))return;
   event.preventDefault();motion.current.onInteract?.();
   const target=controls?.target??new THREE.Vector3(),offset=camera.position.clone().sub(target);
   if(event.key==='Home'){whole();return;}
   else if(event.key==='+'||event.key==='-'){zoom(event.key==='+'?.8:1.25);return;}
   else{const s=new THREE.Spherical().setFromVector3(offset);s.theta+=(event.key==='ArrowLeft'?-.15:event.key==='ArrowRight'?.15:0);s.phi=THREE.MathUtils.clamp(s.phi+(event.key==='ArrowUp'?-.12:event.key==='ArrowDown'?.12:0),.15,Math.PI-.15);offset.setFromSpherical(s);}
   camera.position.copy(target).add(offset);
   controls?.update();render();
  };
  try{
   renderer=createSceneRenderer({antialias:true,alpha:true});
   if(typeof Image!=='undefined')atlas=new THREE.TextureLoader().load(EARTH_ATLAS_URL,texture=>{if(closed)return;applyEarthAtlas(objects.group,prepareEarthAtlas(texture));render();},undefined,()=>{});
   renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','Mô hình Trái Đất và Mặt Trời. Phím mũi tên đổi góc nhìn, cộng trừ thu phóng, Home đặt lại. Có sơ đồ 2D thay thế.');
   target.append(renderer.domElement);guides=sceneGuides(target,objects.group);controls=new OrbitControls(camera,renderer.domElement);
   controls.enablePan=false;controls.enableDamping=false;controls.minDistance=4;controls.maxDistance=24;
   controls.addEventListener('change',render);renderer.domElement.addEventListener('keydown',key);
   controls.addEventListener('start',interact);
   renderer.domElement.addEventListener('webglcontextlost',lost);
   update.current=c=>{const previous=objects.earth.position.clone();objects.update(c);if(focusEarth){camera.position.add(objects.earth.position.clone().sub(previous));controls?.target.copy(objects.earth.position);controls?.update();}render();};objects.update(latest.current);controls.update();
   viewpoint.current=view=>{
    motion.current.onInteract?.();
    if(view==='whole'){whole();return;}
    if(view==='in'||view==='out'){zoom(view==='in'?.8:1.25);return;}
    if(view==='earth'){focusEarth=true;controls!.target.copy(objects.earth.position);controls!.minDistance=.95;controls!.maxDistance=24;camera.position.copy(objects.earth.position).add(new THREE.Vector3(1.1,1.2,2.8).setLength(Math.max(2.3,.82/(Math.tan(Math.PI/9)*Math.min(camera.aspect,1)))));}
    else{const offset=camera.position.clone().sub(controls!.target).applyAxisAngle(new THREE.Vector3(0,1,0),view==='left'?-.3:.3);camera.position.copy(controls!.target).add(offset);}
    controls?.update();render();
   };
   if(typeof ResizeObserver!=='undefined'){resize=new ResizeObserver(fit);resize.observe(target);}
   window.addEventListener('resize',fit);fit();whole();
  }catch{error.current();}
  function lost(event:Event){event.preventDefault();error.current();}
  function interact(){motion.current.onInteract?.();}
  return()=>{closed=true;update.current=()=>{};viewpoint.current=()=>{};resize?.disconnect();window.removeEventListener('resize',fit);controls?.removeEventListener('change',render);controls?.removeEventListener('start',interact);controls?.dispose();renderer?.domElement.removeEventListener('keydown',key);renderer?.domElement.removeEventListener('webglcontextlost',lost);guides?.dispose();objects.dispose();atlas?.dispose();renderer?.dispose();renderer?.domElement.remove();};
 },[]);
 useEffect(()=>update.current(config),[config]);
 return <><div ref={host} className="ge-solar-canvas"/><div className="ge-solar-actions" role="group" aria-label="Góc nhìn không gian"><button type="button" className="ge-button ge-button-quiet" onClick={()=>viewpoint.current('whole')}>Toàn quỹ đạo</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>viewpoint.current('earth')}>Xem Trái Đất</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>viewpoint.current('in')}>Phóng to</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>viewpoint.current('out')}>Thu nhỏ</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>viewpoint.current('left')}>Xoay trái</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>viewpoint.current('right')}>Xoay phải</button></div></>;
}
