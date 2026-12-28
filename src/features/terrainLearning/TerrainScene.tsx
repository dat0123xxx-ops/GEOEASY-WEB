import {sceneGuides} from '../modelMotion/sceneGuides';
import {createSceneRenderer,type CanvasScene} from '../modelMotion/CanvasScene';
import React,{useEffect,useRef} from 'react';
import * as THREE from 'three';
import {addStudioLights} from '../modelMotion/cinematicMaterials';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {createTerrainObjects} from './terrainSceneObjects';
import {terrainBounds,type TerrainData,type ContourSegment,type TerrainRoute} from './terrainGeometry';

export type TerrainObjects=ReturnType<typeof createTerrainObjects>&{advance?:(seconds:number)=>void;frameHeight?:number;initialDirection?:readonly [number,number,number]};
export type SceneFrame=React.MutableRefObject<(seconds:number)=>void>;
export function TerrainScene({data,contours,routes,exaggeration,showContours,onError,onReady,createObjects=createTerrainObjects,canvasLabel='Địa hình 3D. Mũi tên đổi góc nhìn, cộng trừ thu phóng, Home đặt lại. Space phát/tạm dừng. Có bản đồ và bảng 2D thay thế.',frameRef,onPause,onToggle,orbit=false,canvasClassName=''}:{data:TerrainData;contours:ContourSegment[];routes:TerrainRoute[];exaggeration:number;showContours:boolean;onError:()=>void;onReady?:(ready:boolean)=>void;createObjects?:(data:TerrainData,contours:ContourSegment[],routes:TerrainRoute[])=>TerrainObjects;canvasLabel?:string;canvasClassName?:string;frameRef?:SceneFrame;onPause?:()=>void;onToggle?:()=>void;orbit?:boolean}){
 const host=useRef<HTMLDivElement>(null),error=useRef(onError),readiness=useRef(onReady),latest=useRef({exaggeration,showContours});
 const transform=useRef<(height:number,lines:boolean)=>void>(()=>{}),viewpoint=useRef<(v:'reset'|'top'|'left'|'right'|'in'|'out')=>void>(()=>{});
 const motion=useRef({onPause,onToggle,orbit});motion.current={onPause,onToggle,orbit};
 error.current=onError;readiness.current=onReady;latest.current={exaggeration,showContours};
 useEffect(()=>{
  const target=host.current!;let objects:TerrainObjects;
  try{objects=createObjects(data,contours,routes);}catch{readiness.current?.(false);error.current();return;}
  const bounds=terrainBounds(data),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,200);
  let guides:ReturnType<typeof sceneGuides>;
  let renderer:THREE.WebGLRenderer|CanvasScene|undefined,controls:OrbitControls|undefined,observer:ResizeObserver|undefined,detailTexture:THREE.Texture|undefined,closed=false,failed=false,ready=false,measurable=false,pendingFit=false,viewportWidth=0,viewportHeight=0,pixelRatio=0;
  const fail=()=>{if(closed||failed)return;failed=true;ready=false;readiness.current?.(false);error.current();};
  const render=()=>{if(closed||failed||!measurable||!renderer)return;try{renderer.render(scene,camera);guides?.draw(camera,viewportWidth,viewportHeight);if(!ready){ready=true;readiness.current?.(true);}}catch{fail();}};
  // OrbitControls emits change synchronously when update moves the camera.
  const update=()=>{if(closed||failed||!measurable)return;try{if(!controls?.update())render();}catch{fail();}};
  const pause=()=>motion.current.onPause?.();
  scene.add(objects.group);addStudioLights(scene);
  const frameDistance=()=>{const height=(objects.frameHeight??bounds.max/100)*objects.group.scale.y;return Math.hypot(bounds.width/200,height/2,bounds.depth/200)/Math.tan(21*Math.PI/180)/Math.min(camera.aspect,1)*(objects.initialDirection?1.018:1.105);};
  const reset=(top=false)=>{if(!controls)return;const height=(objects.frameHeight??bounds.max/100)*objects.group.scale.y;controls.target.set(0,height/2,0);const distance=frameDistance();camera.position.copy(controls.target).add((top?new THREE.Vector3(0,1,.0001):new THREE.Vector3(...(objects.initialDirection??[.9,.9,1.2]))).normalize().multiplyScalar(distance));update();};
  const zoom=(factor:number)=>{
   if(!controls)return;
   const offset=camera.position.clone().sub(controls.target).multiplyScalar(factor).clampLength(controls.minDistance,controls.maxDistance);
   camera.position.copy(controls.target).add(offset);update();
  };
  const rotate=(horizontal:number,vertical=0)=>{if(!controls)return;const sphere=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));sphere.theta+=horizontal;sphere.phi=THREE.MathUtils.clamp(sphere.phi+vertical,.02,Math.PI/2-.03);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sphere));update();};
  const resize=()=>{
   if(closed||failed)return;const w=target.clientWidth,h=target.clientHeight;
   if(w<=0||h<=0){measurable=false;if(ready){ready=false;readiness.current?.(false);}return;}
   measurable=true;const ratio=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1800000/(w*h)));
   if(w===viewportWidth&&h===viewportHeight&&ratio===pixelRatio){if(pendingFit){pendingFit=false;reset();}else if(!ready)render();return;}
   const first=viewportWidth===0,previousFit=frameDistance();viewportWidth=w;viewportHeight=h;pixelRatio=ratio;
   try{
    camera.aspect=w/h;camera.updateProjectionMatrix();renderer?.setPixelRatio(ratio);renderer?.setSize(w,h,false);
    if(first||pendingFit){pendingFit=false;reset();}else if(controls){
     // Keep the chosen direction and zoom relative to a fitted view on rotation/resizing.
     const offset=camera.position.clone().sub(controls.target).multiplyScalar(frameDistance()/previousFit).clampLength(controls.minDistance,controls.maxDistance);
     camera.position.copy(controls.target).add(offset);update();
    }
   }catch{fail();}
  };
  const key=(event:KeyboardEvent)=>{
   if(!event.altKey&&!event.ctrlKey&&!event.metaKey&&(event.key===' '||event.code==='Space')){event.preventDefault();if(!event.repeat)motion.current.onToggle?.();return;}
   if(event.altKey||event.ctrlKey||event.metaKey||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(event.key))return;
   event.preventDefault();motion.current.onPause?.();if(event.key==='Home')reset();else if(event.key==='+'||event.key==='-')zoom(event.key==='+'?.8:1.25);else rotate(event.key==='ArrowLeft'?-.2:event.key==='ArrowRight'?.2:0,event.key==='ArrowUp'?-.15:event.key==='ArrowDown'?.15:0);
  };
  const lost=(event:Event)=>{event.preventDefault();fail();};
  try{
   renderer=createSceneRenderer({antialias:true,alpha:true,powerPreference:'low-power'},1.1);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label',canvasLabel);target.append(renderer.domElement);guides=sceneGuides(target,objects.group);
   controls=new OrbitControls(camera,renderer.domElement);controls.enablePan=false;controls.enableDamping=false;controls.minDistance=2;controls.maxDistance=150;controls.minPolarAngle=.02;controls.maxPolarAngle=Math.PI/2-.03;controls.addEventListener('change',render);
   renderer.domElement.addEventListener('keydown',key);renderer.domElement.addEventListener('webglcontextlost',lost);
   if(typeof Image!=='undefined'&&renderer instanceof THREE.WebGLRenderer){
    detailTexture=new THREE.TextureLoader().load('/assets/geoeasy/terrain-detail-normal.png',texture=>{if(closed||failed)return;objects.surface.material.normalMap=texture;objects.surface.material.normalScale.set(.12,.12);objects.surface.material.needsUpdate=true;render();},undefined,()=>{});detailTexture.wrapS=detailTexture.wrapT=THREE.RepeatWrapping;detailTexture.colorSpace=THREE.NoColorSpace;
   }
   controls.addEventListener('start',pause);
   if(frameRef)frameRef.current=seconds=>{if(closed||failed||!measurable)return;try{objects.advance?.(seconds);if(motion.current.orbit&&seconds>0&&controls){const offset=camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0,1,0),seconds*.075);camera.position.copy(controls.target).add(offset);update();}else render();}catch{fail();}};
   transform.current=(height,lines)=>{if(closed||failed)return;const changed=objects.group.scale.y!==height,linesChanged=objects.contourLines.visible!==lines;objects.group.scale.y=height;objects.contourLines.visible=lines;if(!measurable){pendingFit=pendingFit||changed;return;}if(!changed&&!linesChanged)return;if(changed)reset();else render();};
   transform.current(latest.current.exaggeration,latest.current.showContours);
   viewpoint.current=v=>{motion.current.onPause?.();if(v==='reset'||v==='top')reset(v==='top');else if(v==='in'||v==='out')zoom(v==='in'?.8:1.25);else rotate(v==='left'?-.3:.3);};
   if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(resize);observer.observe(target);}window.addEventListener('resize',resize);resize();
  }catch{fail();}
  return()=>{closed=true;readiness.current?.(false);if(frameRef)frameRef.current=()=>{};transform.current=()=>{};viewpoint.current=()=>{};observer?.disconnect();window.removeEventListener('resize',resize);controls?.removeEventListener('change',render);controls?.removeEventListener('start',pause);controls?.dispose();renderer?.domElement.removeEventListener('keydown',key);renderer?.domElement.removeEventListener('webglcontextlost',lost);guides?.dispose();objects.dispose();detailTexture?.dispose();renderer?.dispose();renderer?.domElement.remove();};
 },[data,contours,routes,createObjects,canvasLabel,frameRef]);
 useEffect(()=>transform.current(exaggeration,showContours),[exaggeration,showContours]);
 return <><div className={`ge-terrain-canvas ${canvasClassName}`} ref={host}/><div className="ge-terrain-actions" role="group" aria-label="Góc nhìn địa hình">{([['top','Nhìn từ trên'],['reset','Góc nghiêng'],['left','Xoay trái'],['right','Xoay phải'],['in','Phóng to'],['out','Thu nhỏ']] as const).map(([v,label])=><button type="button" className="ge-button ge-button-quiet" key={v} onClick={()=>viewpoint.current(v)}>{label}</button>)}</div></>;
}
