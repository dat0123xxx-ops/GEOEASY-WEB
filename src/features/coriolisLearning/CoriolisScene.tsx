import {createSceneRenderer,type CanvasScene} from '../modelMotion/CanvasScene';
import React,{useEffect,useRef} from 'react';
import * as THREE from 'three';
import {directionalFlow} from '../modelMotion/directionalFlow';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {createGlobeGeometry,disposeObject} from '../earthSystems3d/geometry';
import {globePoint} from '../../utils/earthSystems';
import {halo,addStudioLights,atmosphereRim,EARTH_ATLAS_URL,prepareEarthAtlas} from '../modelMotion/cinematicMaterials';
import {coriolisSample,coriolisTrace,EARTH_OMEGA,plotOrigin,PLOT_HALF_KM,CORIOLIS_MAX_MINUTES,type CoriolisConfig} from './coriolisModel';
const R=1.23,BOARD_W=3.7,S=BOARD_W/(PLOT_HALF_KM*2),CX=1.62,GROUND=.045;
const BLUE=0x36d9e9,WHITE=0xd9e4ec,AMBER=0xf8b66b,PINK=0xed9cf0;
const globeCenter=new THREE.Vector3(-2.37,1.35,0);
function tube(points:THREE.Vector3[],radius:number,color:number,opacity=1){
 const curve=new THREE.CatmullRomCurve3(points);
 const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(16,points.length-1),radius,6,false),new THREE.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1,toneMapped:false}));
 return m;
}
function polyline(points:THREE.Vector3[],color:number,opacity=1){
 return new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:false}));
}
function batchLines(parent:THREE.Group,lines:THREE.Vector3[][],color:number,opacity:number){
 const positions:number[]=[];
 for(const points of lines)for(let i=1;i<points.length;i++)positions.push(...points[i-1].toArray(),...points[i].toArray());
 const geometry=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 parent.add(new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false})));
}
function ring(latitude:number,radius:number,color:number,opacity=1){
 return polyline(Array.from({length:145},(_,i)=>new THREE.Vector3(...globePoint(i*2.5-180,latitude,radius))),color,opacity);
}
function label(text:string,color='#d8ecf5',size=.42){
 if(typeof document==='undefined')return null;
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=96;
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 ctx.font='bold 36px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;
 ctx.fillText(text,128,48);
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false}));sprite.scale.set(size*2.66,size,1);return sprite;
}
const placeLabel=(root:THREE.Group,name:string,p:THREE.Vector3,color?:string,size?:number)=>{const l=label(name,color,size);if(l){l.position.copy(p);root.add(l);}};
function marker(color:number,radius=.052){
 const m=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,.027,24),new THREE.MeshBasicMaterial({color,toneMapped:false}));return m;
}
/** All 3D paths use the same samples as the 2D diagram. The globe locates latitude only. */
export function createCoriolisObjects(config:CoriolisConfig){
 const root=new THREE.Group(),earth=new THREE.Group(),earthSurface=new THREE.Mesh(createGlobeGeometry(R,-180,180,80,40),new THREE.MeshStandardMaterial({color:0x356880,roughness:.87,metalness:0}));
 halo(earth,R);earth.position.copy(globeCenter);earth.add(earthSurface,atmosphereRim(R,0x66baff,.36));root.add(earth);
 earth.add(ring(0,R+.012,0xf1f0db,.85));
 const graticule=[-60,-30,30,60].map(lat=>Array.from({length:97},(_,i)=>new THREE.Vector3(...globePoint(i*3.75-180,lat,R+.012))));
 for(let lon=-180;lon<180;lon+=30)graticule.push(Array.from({length:61},(_,i)=>new THREE.Vector3(...globePoint(lon,-90+i*3,R+.012))));
 batchLines(earth,graticule,0xb4dae6,.25);
 const selectedColor=config.latitude>0?0x71e5ff:config.latitude<0?0xffbc82:WHITE;
 if(Math.abs(config.latitude)<89.9)earth.add(ring(config.latitude,R+.026,selectedColor,.95));
 const selectedMarker=new THREE.Mesh(new THREE.SphereGeometry(.058,16,10),new THREE.MeshBasicMaterial({color:selectedColor,toneMapped:false}));
 selectedMarker.position.set(...globePoint(0,config.latitude,R+.05));earth.add(selectedMarker);
 const axis=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,2*R+.48,12),new THREE.MeshBasicMaterial({color:0x92a6b4,transparent:true,opacity:.72}));axis.position.copy(globeCenter);root.add(axis);
 placeLabel(root,'Bắc',globeCenter.clone().add(new THREE.Vector3(0,R+.38,0)),'#d6e8f2',.21);
 placeLabel(root,'Nam',globeCenter.clone().add(new THREE.Vector3(0,-R-.23,0)),'#d6e8f2',.21);
 const topBase=new THREE.Mesh(new THREE.BoxGeometry(BOARD_W,.13,BOARD_W),new THREE.MeshStandardMaterial({color:0x123953,roughness:.85,metalness:.13}));
 topBase.position.set(CX,-.08,0);root.add(topBase);
 const border=new THREE.LineSegments(new THREE.EdgesGeometry(topBase.geometry),new THREE.LineBasicMaterial({color:0x7692a2,transparent:true,opacity:.6}));border.position.copy(topBase.position);root.add(border);
 const grid:THREE.Vector3[][]=[],axes:THREE.Vector3[][]=[];
 for(let d=-120;d<=120;d+=30){
  const dest=d===0?axes:grid;
  dest.push([new THREE.Vector3(CX+d*S,0,-BOARD_W/2),new THREE.Vector3(CX+d*S,0,BOARD_W/2)],
    [new THREE.Vector3(CX-BOARD_W/2,0,d*S),new THREE.Vector3(CX+BOARD_W/2,0,d*S)]);
 }
 batchLines(root,grid,0x6b99ad,.64);batchLines(root,axes,0x9dbfcf,.85);
 const bezel=new THREE.Mesh(new THREE.BoxGeometry(BOARD_W+.02,.026,BOARD_W+.02),new THREE.MeshBasicMaterial({color:0x5296a8}));
 bezel.position.set(CX,-.059,0);root.add(bezel);
 const origin=plotOrigin(config),point=(x:number,y:number,h=GROUND)=>new THREE.Vector3(CX+(x+origin.x)*S,h,-(y+origin.y)*S);
 placeLabel(root,'Bắc',new THREE.Vector3(CX,.13,-BOARD_W/2-.12),'#dceef8',.19);
 placeLabel(root,'Nam',new THREE.Vector3(CX,.13,BOARD_W/2+.12),'#dceef8',.19);
 placeLabel(root,'Tây',new THREE.Vector3(CX-BOARD_W/2-.18,.13,0),'#dceef8',.19);
 placeLabel(root,'Đông',new THREE.Vector3(CX+BOARD_W/2+.18,.13,0),'#dceef8',.19);
 const samples=coriolisTrace(config),refStart=point(0,0,.065),end=samples.at(-1)!,refEnd=point(end.straightX,end.straightY,.065);
 // One flat batch preserves the visible stroke width even on mobile WebGL.
 const dash:number[]=[],side=refEnd.clone().sub(refStart).cross(new THREE.Vector3(0,1,0)).setLength(.012);
 for(let i=0;i<18;i++){
  const a=refStart.clone().lerp(refEnd,i/18),b=refStart.clone().lerp(refEnd,(i+.56)/18);
  for(const [pt,sign] of [[a,-1],[a,1],[b,-1],[b,-1],[a,1],[b,1]] as const)dash.push(...pt.clone().addScaledVector(side,sign).toArray());
 }
 const reference=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(dash,3)),
   new THREE.MeshBasicMaterial({color:WHITE,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));
 reference.name='straight-comparison';root.add(reference);
 const wake=directionalFlow([{at:t=>{const s=coriolisSample(config,t*CORIOLIS_MAX_MINUTES);return point(s.x,s.y,.12);}}],
   {name:'coriolis-wake',radius:.049,tail:.22,color:BLUE,once:true,samples:samples.length-1});
 root.add(wake.mesh);
 const points=samples.map(s=>point(s.x,s.y,.098));
 const predicted=tube(points,.014,BLUE,.29),path=tube(points,.028,BLUE);
 const indices=path.geometry.index!.count;root.add(predicted,path);
 const separation=new THREE.BufferAttribute(new Float32Array(6),3);
 const gap=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',separation),
   new THREE.LineBasicMaterial({color:0xffda85,transparent:true,opacity:.85,depthWrite:false}));
 gap.frustumCulled=false;gap.name='lateral-separation';root.add(gap);
 const initial=marker(WHITE,.045);initial.position.copy(point(0,0,.07));root.add(initial);
 const ref=marker(WHITE,.045);root.add(ref);
 const cursor=marker(BLUE,.066);root.add(cursor);
 const arrow=new THREE.ArrowHelper(new THREE.Vector3(0,0,-1),point(0,0,.115),.36,AMBER,.09,.075);root.add(arrow);
 const force=new THREE.ArrowHelper(new THREE.Vector3(1,0,0),point(0,0,.155),.4,PINK,.09,.075);root.add(force);
 const setMinutes=(minutes:number)=>{
  const s=coriolisSample(config,minutes),progress=s.minutes/CORIOLIS_MAX_MINUTES;
  const slices=samples.length-1;
  path.geometry.setDrawRange(0,Math.floor(progress*slices)*(indices/slices));
  wake.mesh.visible=progress>0;wake.setPhase(progress);
  cursor.position.copy(point(s.x,s.y,.108));ref.position.copy(point(s.straightX,s.straightY,.075));
  gap.visible=ref.position.distanceToSquared(cursor.position)>.016;
  separation.setXYZ(0,ref.position.x,.089,ref.position.z);separation.setXYZ(1,cursor.position.x,.089,cursor.position.z);separation.needsUpdate=true;
  arrow.position.copy(point(s.x,s.y,.16));arrow.setDirection(new THREE.Vector3(s.u,0,-s.v).normalize());
  const forceLength=Math.max(.09,.48*s.acceleration/(2*EARTH_OMEGA*30));force.visible=s.acceleration>1e-12;
  if(force.visible){force.position.copy(point(s.x,s.y,.16));force.setDirection(new THREE.Vector3(s.accelEast,0,-s.accelNorth).normalize());force.setLength(forceLength,Math.min(.09,forceLength*.35),Math.min(.075,forceLength*.28));}
  earth.rotation.y=config.rotating?EARTH_OMEGA*s.minutes*60:0;
 };
 setMinutes(0);
 return {root,earth,earthSurface,path,cursor,ref,arrow,force,setMinutes};
}
type View='3d'|'top';
export function CoriolisScene({config,minutes,onError,onReady,onToggle}:{config:CoriolisConfig;minutes:number;onError:()=>void;onReady:(ready:boolean)=>void;onToggle:()=>void}){
 const host=useRef<HTMLDivElement>(null),latest=useRef({config,minutes,onError,onReady,onToggle});latest.current={config,minutes,onError,onReady,onToggle};
 const commands=useRef<{rebuild:()=>void;update:()=>void;view:(v:View)=>void;zoom:(d:number)=>void}>({rebuild(){},update(){},view(){},zoom(){}});
 useEffect(()=>{
  const el=host.current!;const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.1,90);
  let renderer:THREE.WebGLRenderer|CanvasScene|undefined,controls:OrbitControls|undefined,observer:ResizeObserver|undefined,objects:ReturnType<typeof createCoriolisObjects>|undefined,texture:THREE.Texture|undefined;
  let disposed=false,failed=false,ready=false,w=0,h=0;
  const fail=()=>{if(!disposed&&!failed){failed=true;latest.current.onReady(false);latest.current.onError();}};
  const render=()=>{if(disposed||failed||!renderer||!w||!h)return;try{renderer.render(scene,camera);if(!ready){ready=true;latest.current.onReady(true);}}catch{fail();}};
  const reset=(v:View='3d')=>{
   if(!controls)return;
   controls.target.set(-.02,.43,0);
   const distance=10.7/Math.min(1,camera.aspect);
   const position=v==='top'?new THREE.Vector3(0,1,.001):new THREE.Vector3(0,.91,1.12).normalize();
   camera.position.copy(controls.target).add(position.multiplyScalar(distance));controls.update();render();
  };
  const resize=()=>{if(disposed||failed)return;const width=el.clientWidth,height=el.clientHeight;if(width<=0||height<=0)return;if(width===w&&height===h)return;const first=!w;w=width;h=height;camera.aspect=w/h;camera.updateProjectionMatrix();renderer?.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1400000/(w*h))));renderer?.setSize(w,h,false);if(first)reset();else {const offset=camera.position.clone().sub(controls!.target);const min=9.8/Math.min(1,camera.aspect);if(offset.length()<min){camera.position.copy(controls!.target).add(offset.setLength(min));controls!.update();}render();}};
  const applyTexture=()=>{if(!objects||!texture)return;const mat=objects.earthSurface.material;mat.map=texture.clone();mat.map.needsUpdate=true;mat.color.set(0xbcc9d4);mat.needsUpdate=true;};
  let builtConfig:CoriolisConfig|undefined;
  const rebuild=()=>{if(disposed||failed||builtConfig===latest.current.config)return;try{if(objects){scene.remove(objects.root);disposeObject(objects.root);}objects=createCoriolisObjects(latest.current.config);builtConfig=latest.current.config;applyTexture();scene.add(objects.root);objects.setMinutes(latest.current.minutes);render();}catch{fail();}};
  const update=()=>{if(disposed||failed)return;objects?.setMinutes(latest.current.minutes);render();};
  const zoom=(factor:number)=>{if(!controls)return;const v=camera.position.clone().sub(controls.target).multiplyScalar(factor).clampLength(4,40);camera.position.copy(controls.target).add(v);controls.update();render();};
  const key=(e:KeyboardEvent)=>{if(e.altKey||e.metaKey||e.ctrlKey)return;if(e.code==='Space'||e.key===' '){e.preventDefault();if(!e.repeat)latest.current.onToggle();}else if(e.key==='Home'){e.preventDefault();reset();}else if(e.key==='+'||e.key==='-'){e.preventDefault();zoom(e.key==='+'?.82:1.22);}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&controls){e.preventDefault();const s=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));s.theta+=e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0;s.phi=THREE.MathUtils.clamp(s.phi+(e.key==='ArrowUp'?-.12:e.key==='ArrowDown'?.12:0),.01,1.49);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(s));controls.update();render();}};
  const lost=(e:Event)=>{e.preventDefault();fail();};
  try{
   renderer=createSceneRenderer({antialias:true,alpha:true,powerPreference:'low-power'},1.02);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','Trái Đất và mặt phẳng Coriolis 3D. Kéo để xoay; phím mũi tên, cộng trừ, Home; Space phát hoặc dừng.');el.append(renderer.domElement);
   addStudioLights(scene);controls=new OrbitControls(camera,renderer.domElement);controls.enablePan=false;controls.minDistance=4;controls.maxDistance=40;controls.minPolarAngle=.01;controls.maxPolarAngle=1.49;controls.addEventListener('change',render);
   renderer.domElement.addEventListener('keydown',key);renderer.domElement.addEventListener('webglcontextlost',lost);commands.current={rebuild,update,view:reset,zoom};
   rebuild();observer=typeof ResizeObserver==='undefined'?undefined:new ResizeObserver(resize);observer?.observe(el);window.addEventListener('resize',resize);resize();
   if(typeof Image!=='undefined')new THREE.TextureLoader().load(EARTH_ATLAS_URL,t=>{if(disposed||failed){t.dispose();return;}texture=prepareEarthAtlas(t);applyTexture();render();},undefined,()=>{});
  }catch{fail();}
  return()=>{disposed=true;commands.current={rebuild(){},update(){},view(){},zoom(){}};observer?.disconnect();window.removeEventListener('resize',resize);controls?.removeEventListener('change',render);controls?.dispose();renderer?.domElement.removeEventListener('keydown',key);renderer?.domElement.removeEventListener('webglcontextlost',lost);if(objects)disposeObject(objects.root);texture?.dispose();renderer?.dispose();renderer?.domElement.remove();};
 },[]);
 // Keep WebGL context stable when changing conditions or scrubbing.
 useEffect(()=>commands.current.rebuild(),[config]);
 useEffect(()=>commands.current.update(),[minutes]);
 return <><div className="ge-coriolis-canvas" ref={host}/><div className="ge-coriolis-viewtools" role="group" aria-label="Điều khiển góc nhìn 3D">
 <button type="button" className="ge-button ge-button-quiet" onClick={()=>commands.current.view('top')}>Nhìn từ trên</button>
 <button type="button" className="ge-button ge-button-quiet" onClick={()=>commands.current.view('3d')}>Góc nghiêng</button>
 <button type="button" className="ge-button ge-button-quiet" onClick={()=>commands.current.zoom(.82)}>Phóng to</button>
 <button type="button" className="ge-button ge-button-quiet" onClick={()=>commands.current.zoom(1.22)}>Thu nhỏ</button></div></>;
}
