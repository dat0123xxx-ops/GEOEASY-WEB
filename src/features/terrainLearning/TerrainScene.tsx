import React,{useEffect,useRef} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {createTerrainObjects} from './terrainSceneObjects';
import {terrainBounds,type TerrainData,type ContourSegment,type TerrainRoute} from './terrainGeometry';

export type TerrainObjects=ReturnType<typeof createTerrainObjects>&{advance?:(seconds:number)=>void};
export type SceneFrame=React.MutableRefObject<(seconds:number)=>void>;
export function TerrainScene({data,contours,routes,exaggeration,showContours,onError,createObjects=createTerrainObjects,canvasLabel='Địa hình 3D. Mũi tên đổi góc nhìn, cộng trừ thu phóng, Home đặt lại. Space phát/tạm dừng. Có bản đồ và bảng 2D thay thế.',frameRef,onPause,onToggle,orbit=false}:{data:TerrainData;contours:ContourSegment[];routes:TerrainRoute[];exaggeration:number;showContours:boolean;onError:()=>void;createObjects?:(data:TerrainData,contours:ContourSegment[],routes:TerrainRoute[])=>TerrainObjects;canvasLabel?:string;frameRef?:SceneFrame;onPause?:()=>void;onToggle?:()=>void;orbit?:boolean}){
 const host=useRef<HTMLDivElement>(null),error=useRef(onError),latest=useRef({exaggeration,showContours});
 const transform=useRef<(height:number,lines:boolean)=>void>(()=>{}),viewpoint=useRef<(v:'reset'|'top'|'left'|'right'|'in'|'out')=>void>(()=>{});
 const motion=useRef({onPause,onToggle,orbit});motion.current={onPause,onToggle,orbit};
 error.current=onError;latest.current={exaggeration,showContours};
 useEffect(()=>{
  const target=host.current!,objects=createObjects(data,contours,routes),bounds=terrainBounds(data),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,200);
  let renderer:THREE.WebGLRenderer|undefined,controls:OrbitControls|undefined,observer:ResizeObserver|undefined,detailTexture:THREE.Texture|undefined,closed=false;
  const render=()=>{if(!closed)renderer?.render(scene,camera);};
  const pause=()=>motion.current.onPause?.();
  const light=new THREE.DirectionalLight(0xfff4df,2.5);light.position.set(-3,9,5);scene.add(objects.group,light,new THREE.HemisphereLight(0xd4e8fa,0x6c705c,1.4));
  const frameDistance=()=>{const height=bounds.max/100*objects.group.scale.y;return Math.hypot(bounds.width/200,height/2,bounds.depth/200)/Math.tan(21*Math.PI/180)/Math.min(camera.aspect,1)*1.1;};
  const reset=(top=false)=>{if(!controls)return;const height=bounds.max/100*objects.group.scale.y;controls.target.set(0,height/2,0);const distance=frameDistance();camera.position.copy(controls.target).add((top?new THREE.Vector3(0,1,.0001):new THREE.Vector3(.9,.9,1.2)).normalize().multiplyScalar(distance));controls.update();render();};
  const zoom=(factor:number)=>{
   if(!controls)return;
   const offset=camera.position.clone().sub(controls.target).multiplyScalar(factor).clampLength(controls.minDistance,controls.maxDistance);
   camera.position.copy(controls.target).add(offset);controls.update();render();
  };
  const rotate=(horizontal:number,vertical=0)=>{if(!controls)return;const sphere=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));sphere.theta+=horizontal;sphere.phi=THREE.MathUtils.clamp(sphere.phi+vertical,.02,Math.PI/2-.03);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sphere));controls.update();render();};
  const resize=()=>{if(closed)return;const w=Math.max(1,target.clientWidth),h=Math.max(1,target.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer?.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1800000/(w*h))));renderer?.setSize(w,h,false);reset();};
  const key=(event:KeyboardEvent)=>{
   if(!event.altKey&&!event.ctrlKey&&!event.metaKey&&(event.key===' '||event.code==='Space')){event.preventDefault();if(!event.repeat)motion.current.onToggle?.();return;}
   if(event.altKey||event.ctrlKey||event.metaKey||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(event.key))return;
   event.preventDefault();motion.current.onPause?.();if(event.key==='Home')reset();else if(event.key==='+'||event.key==='-')zoom(event.key==='+'?.8:1.25);else rotate(event.key==='ArrowLeft'?-.2:event.key==='ArrowRight'?.2:0,event.key==='ArrowUp'?-.15:event.key==='ArrowDown'?.15:0);
  };
  const lost=(event:Event)=>{event.preventDefault();error.current();};
  try{
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label',canvasLabel);target.append(renderer.domElement);
   controls=new OrbitControls(camera,renderer.domElement);controls.enablePan=false;controls.enableDamping=false;controls.minDistance=2;controls.maxDistance=150;controls.minPolarAngle=.02;controls.maxPolarAngle=Math.PI/2-.03;controls.addEventListener('change',render);
   renderer.domElement.addEventListener('keydown',key);renderer.domElement.addEventListener('webglcontextlost',lost);
   if(typeof Image!=='undefined'){
    detailTexture=new THREE.TextureLoader().load('/assets/geoeasy/terrain-detail-normal.png',texture=>{if(closed)return;objects.surface.material.normalMap=texture;objects.surface.material.normalScale.set(.12,.12);objects.surface.material.needsUpdate=true;render();},undefined,()=>{});detailTexture.wrapS=detailTexture.wrapT=THREE.RepeatWrapping;detailTexture.colorSpace=THREE.NoColorSpace;
   }
   controls.addEventListener('start',pause);
   if(frameRef)frameRef.current=seconds=>{if(closed)return;objects.advance?.(seconds);if(motion.current.orbit&&seconds>0&&controls){const offset=camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0,1,0),seconds*.075);camera.position.copy(controls.target).add(offset);controls.update();}else render();};
   transform.current=(height,lines)=>{if(closed)return;const changed=objects.group.scale.y!==height;objects.group.scale.y=height;objects.contourLines.visible=lines;if(changed)reset();else render();};
   transform.current(latest.current.exaggeration,latest.current.showContours);
   viewpoint.current=v=>{motion.current.onPause?.();if(v==='reset'||v==='top')reset(v==='top');else if(v==='in'||v==='out')zoom(v==='in'?.8:1.25);else rotate(v==='left'?-.3:.3);};
   if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(resize);observer.observe(target);}window.addEventListener('resize',resize);resize();
  }catch{error.current();}
  return()=>{closed=true;if(frameRef)frameRef.current=()=>{};transform.current=()=>{};viewpoint.current=()=>{};observer?.disconnect();window.removeEventListener('resize',resize);controls?.removeEventListener('change',render);controls?.removeEventListener('start',pause);controls?.dispose();renderer?.domElement.removeEventListener('keydown',key);renderer?.domElement.removeEventListener('webglcontextlost',lost);objects.dispose();detailTexture?.dispose();renderer?.dispose();renderer?.domElement.remove();};
 },[data,contours,routes,createObjects,canvasLabel,frameRef]);
 useEffect(()=>transform.current(exaggeration,showContours),[exaggeration,showContours]);
 return <><div className="ge-terrain-canvas" ref={host}/><div className="ge-terrain-actions" role="group" aria-label="Góc nhìn địa hình">{([['top','Nhìn từ trên'],['reset','Góc nghiêng'],['left','Xoay trái'],['right','Xoay phải'],['in','Phóng to'],['out','Thu nhỏ']] as const).map(([v,label])=><button type="button" className="ge-button ge-button-quiet" key={v} onClick={()=>viewpoint.current(v)}>{label}</button>)}</div></>;
}
