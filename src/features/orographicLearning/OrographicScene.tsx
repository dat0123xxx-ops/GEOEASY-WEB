import React,{useEffect,useMemo,useRef} from 'react';
import * as THREE from 'three';
import {cloudPuffs} from '../modelMotion/cinematicMaterials';
import {TerrainScene,type SceneFrame} from '../terrainLearning/TerrainScene';
import {createTerrainObjects} from '../terrainLearning/terrainSceneObjects';
import {type TerrainData,type ContourSegment,type TerrainRoute} from '../terrainLearning/terrainGeometry';
import {ORO_WIDTH,orographicTerrain,type OrographicConfig} from './orographicModel';
import {airPoint,displayColor,flowProgress,FLOW_STREAKS_PER_LANE,ORO_LANES,REFERENCE_LANE,weatherZone,orographicGround,type AirLane} from './orographicFlow';
const contours:ContourSegment[]=[],routes:TerrainRoute[]=[];
const STREAK_SEGMENTS=10,RAIN_COUNT=90;
const vertex=(a:Float32Array,index:number,x:number,y:number,z:number)=>{a[index*3]=x;a[index*3+1]=y;a[index*3+2]=z;};

export function createOrographicObjects(data:TerrainData,config:OrographicConfig,stepIndex:number){
 const objects=createTerrainObjects(data,contours,routes);
 // Soften the lighting without displacing any source vertex. The mountain is a fictional 3D ridge,
 // not a rectangular extrusion of its reference cross-section.
 const surface=objects.surface.geometry,pos=surface.getAttribute('position'),normal=surface.getAttribute('normal'),colors=surface.getAttribute('color'),sums=new Map<string,THREE.Vector3>();
 const key=(i:number)=>`${pos.getX(i)},${pos.getZ(i)}`;
 const low=new THREE.Color('#315a42'),mid=new THREE.Color('#638260'),high=new THREE.Color('#92887a');
 for(let i=0;i<pos.count;i++){const k=key(i),n=sums.get(k)??new THREE.Vector3();n.add(new THREE.Vector3().fromBufferAttribute(normal,i));sums.set(k,n);}
 for(let i=0;i<pos.count;i++){
  const n=sums.get(key(i))!.clone().normalize();normal.setXYZ(i,n.x,n.y,n.z);
  const h=pos.getY(i)/(config.height/100),f=Math.max(0,Math.min(1,h)),rock=Math.max(0,Math.min(1,(f-.62)/.38+(1-n.y)*.3));
  const color=low.clone().lerp(mid,Math.min(1,f*1.6)).lerp(high,rock*.8);
  // Deterministic color variation only; no unverified vegetation or snowline is implied.
  color.multiplyScalar(.92+.08*Math.sin(pos.getX(i)*1.41+pos.getZ(i)*.8)*Math.cos(pos.getZ(i)*1.7));
  colors.setXYZ(i,color.r,color.g,color.b);
 }
 normal.needsUpdate=true;colors.needsUpdate=true;
 // Tapered ribbons are readable from a distance; all wind graphics use unlit material.
 // A steady field has multiple paths and multiple independent moving streaks, never an "air ball".
 const ribbonGeometry=(segments:number,count:number)=>{
  const p=new THREE.BufferAttribute(new Float32Array(segments*count*18),3),c=new THREE.BufferAttribute(new Float32Array(segments*count*18),3);
  p.setUsage(THREE.DynamicDrawUsage);c.setUsage(THREE.DynamicDrawUsage);
  return new THREE.BufferGeometry().setAttribute('position',p).setAttribute('color',c);
 };
 const tracks=new THREE.Mesh(ribbonGeometry(80,ORO_LANES.length),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:.28,depthWrite:false,toneMapped:false}));tracks.name='wind-streamlines';tracks.frustumCulled=false;
 const streaks=new THREE.Mesh(ribbonGeometry(STREAK_SEGMENTS,ORO_LANES.length*FLOW_STREAKS_PER_LANE),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:.96,depthWrite:false,toneMapped:false}));streaks.name='wind-streaks';streaks.frustumCulled=false;
 const reference=new THREE.Mesh(ribbonGeometry(12,1),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));reference.name='reference-observation';reference.frustumCulled=false;
 objects.group.add(tracks,streaks,reference);
 function ribbon(mesh:THREE.Mesh,offset:number,lane:AirLane,c:OrographicConfig,start:number,end:number,segments:number,width:number,taper:boolean){
  const p=mesh.geometry.getAttribute('position') as THREE.BufferAttribute,colors=mesh.geometry.getAttribute('color') as THREE.BufferAttribute;
  const sample=(t:number,w:number)=>{const a=airPoint(data,c,t,lane),b=airPoint(data,c,Math.max(0,t-.001),lane),d=airPoint(data,c,Math.min(1,t+.001),lane);
   const dx=d.x-b.x,dy=d.y-b.y,len=Math.hypot(dx,dy)||1;return{a:[a.x-dy/len*w,a.y+dx/len*w,a.z],b:[a.x+dy/len*w,a.y-dx/len*w,a.z]};};
  for(let i=0;i<segments;i++){
   const t0=start+(end-start)*i/segments,t1=start+(end-start)*(i+1)/segments;
   const w=(j:number)=>!taper?width:width*(j===segments?0:j===segments-2?1.45:.15+.85*Math.sin(Math.PI*.8*j/segments));
   const a=sample(t0,w(i)),b=sample(t1,w(i+1)),values=[a.a,a.b,b.a,a.b,b.b,b.a],color=displayColor((t0+t1)/2);
   for(let j=0;j<6;j++){const idx=offset+i*6+j;vertex(p.array as Float32Array,idx,values[j][0],values[j][1],values[j][2]);vertex(colors.array as Float32Array,idx,...color);}
  }
 }
 const cloud=new THREE.Group();cloud.name='condensation-symbol';objects.group.add(cloud);
 // Multiple cloud banks stay over the windward slope while the wind moves through them.
 const banks=Array.from({length:4},(_,i)=>{const puff=cloudPuffs(false,1);puff.scale.set(2.15+i*.12,.95,2.15);cloud.add(puff);return puff;});
 const drops=new THREE.Float32BufferAttribute(new Float32Array(RAIN_COUNT*6),3);drops.setUsage(THREE.DynamicDrawUsage);
 const rain=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',drops),new THREE.LineBasicMaterial({color:0x8bdcff,transparent:true,opacity:.9,depthWrite:false,toneMapped:false}));rain.name='precipitation-symbol';rain.frustumCulled=false;objects.group.add(rain);
 let lastKey='',elapsed=0,zone=weatherZone(config);
 const updateMotion=(next:OrographicConfig,phase:number,seconds:number)=>{
  elapsed=(elapsed+Math.max(0,seconds))%240;
  const nextKey=`${next.wind}/${next.height}/${next.moisture}/${next.precipitation}`;
  if(lastKey!==nextKey){
   lastKey=nextKey;zone=weatherZone(next);
   ORO_LANES.forEach((lane,i)=>ribbon(tracks,i*80*6,lane,next,0,1,80,.025,false));
   tracks.geometry.getAttribute('position').needsUpdate=true;tracks.geometry.getAttribute('color').needsUpdate=true;
   cloud.visible=zone!==null;rain.visible=!!zone?.rain;
   if(zone){banks.forEach((p,i)=>{
    const t=zone!.start+(zone!.end-zone!.start)*(.15+.66*(i%2)),cross=475+550*Math.floor(i/2),a=airPoint(data,next,t,{cross,clearance:320,lift:1});
    p.position.set(a.x,a.y+1.25,a.z);p.rotation.y=(i%2)*.42;});}
  }
  // The selected reference point only highlights a short line segment; never changes the steady field.
  const t=Math.max(0,Math.min(1,phase/8));
  ribbon(reference,0,REFERENCE_LANE,next,Math.max(0,t-.017),Math.min(1,t+.017),12,.095,false);
  reference.geometry.getAttribute('position').needsUpdate=true;
  ORO_LANES.forEach((lane,i)=>{for(let j=0;j<FLOW_STREAKS_PER_LANE;j++){
   const head=flowProgress(elapsed*.15+j/FLOW_STREAKS_PER_LANE+i*.073);
   ribbon(streaks,(i*FLOW_STREAKS_PER_LANE+j)*STREAK_SEGMENTS*6,lane,next,Math.max(0,head-.105),head,STREAK_SEGMENTS,.115,true);
  }});
  streaks.geometry.getAttribute('position').needsUpdate=true;streaks.geometry.getAttribute('color').needsUpdate=true;
  if(zone?.rain){for(let i=0;i<RAIN_COUNT;i++){
   const u=(i*.61803398875)%1,v=(i*.41421356)%1,t=zone.start+(zone.end-zone.start)*(.10+.76*u),cross=260+v*980;
   const a=airPoint(data,next,t,{cross,clearance:290,lift:1}),ground=orographicGround(data,a.x*100+ORO_WIDTH/2,cross)/100;
   const fall=(elapsed*1.1+i*.131)%1,top=ground+(a.y-ground)*(1-fall),bottom=Math.max(ground+.08,top-.36);
   drops.setXYZ(i*2,a.x,top+.08,a.z);drops.setXYZ(i*2+1,a.x,bottom,a.z);
  }drops.needsUpdate=true;}
 };
 updateMotion(config,stepIndex,0);
 // The scene must frame the airflow and cloud above the crest, not just the solid terrain.
 return {...objects,updateMotion,frameHeight:config.height/100+9,initialDirection:[.22,.52,1.5] as const};
}
export function OrographicScene({config,step,onError,onReady,phaseRef,frameRef,onPause,onToggle}:{config:OrographicConfig;step:number;onError:()=>void;onReady?:(ready:boolean)=>void;phaseRef?:React.MutableRefObject<number>;frameRef?:SceneFrame;onPause?:()=>void;onToggle?:()=>void}){
 const data=useMemo(()=>orographicTerrain(config),[config.height]),current=useRef({config,step}),objects=useRef<ReturnType<typeof createOrographicObjects>|null>(null);current.current={config,step};
 const factory=useMemo(()=>(d:TerrainData)=>{const built=createOrographicObjects(d,current.current.config,current.current.step);objects.current=built;return {...built,advance:(seconds:number)=>built.updateMotion(current.current.config,phaseRef?.current??current.current.step,seconds)};},[data,phaseRef]);
 useEffect(()=>{objects.current?.updateMotion(config,phaseRef?.current??step,0);frameRef?.current(0);},[config,step,phaseRef,frameRef]);
 return <TerrainScene data={data} contours={contours} routes={routes} exaggeration={1} showContours={false} createObjects={factory} frameRef={frameRef} onPause={onPause} onToggle={onToggle} canvasClassName="ge-orographic-canvas" onError={onError} onReady={onReady} canvasLabel="Gió vượt núi 3D: các luồng sáng liên tục chỉ hướng gió, xanh khi nâng, cam khi hạ; cụm mây ở sườn đón gió nếu đạt ngưỡng giả định. Space phát hoặc tạm dừng; mũi tên và cộng trừ đổi góc nhìn. Có mặt cắt 2D và bảng thay thế."/>;
}
