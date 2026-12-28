import {annotate} from '../modelMotion/sceneGuides';
import React,{useEffect,useMemo,useRef} from 'react';
import * as THREE from 'three';
import {ridgeBlock} from './ridgeBlock';
import {cloudPuffs} from '../modelMotion/cinematicMaterials';
import {TerrainScene,type SceneFrame} from '../terrainLearning/TerrainScene';
import {createTerrainObjects} from '../terrainLearning/terrainSceneObjects';
import {type TerrainData,type ContourSegment,type TerrainRoute} from '../terrainLearning/terrainGeometry';
import {ORO_WIDTH,orographicTerrain,type OrographicConfig} from './orographicModel';
import {airPoint,displayColor,flowProgress,FLOW_STREAKS_PER_LANE,ORO_LANES,REFERENCE_LANE,weatherZone,orographicGround,type AirLane} from './orographicFlow';
const contours:ContourSegment[]=[],routes:TerrainRoute[]=[];
const STREAK_SEGMENTS=10,RAIN_COUNT=90;


export function createOrographicObjects(data:TerrainData,config:OrographicConfig,stepIndex:number){
 const objects=createTerrainObjects(data,contours,routes);
 ridgeBlock(objects.group);
 // Soften the lighting without displacing any source vertex. The mountain is a fictional 3D ridge,
 // not a rectangular extrusion of its reference cross-section.
 const surface=objects.surface.geometry,pos=surface.getAttribute('position'),normal=surface.getAttribute('normal'),colors=surface.getAttribute('color'),sums=new Map<string,THREE.Vector3>();
 const key=(i:number)=>`${pos.getX(i)},${pos.getZ(i)}`;
 const low=new THREE.Color('#225e50'),mid=new THREE.Color('#7daf5c'),high=new THREE.Color('#be9f80');
 for(let i=0;i<pos.count;i++){const k=key(i),n=sums.get(k)??new THREE.Vector3();n.add(new THREE.Vector3().fromBufferAttribute(normal,i));sums.set(k,n);}
 for(let i=0;i<pos.count;i++){
  const n=sums.get(key(i))!.clone().normalize();normal.setXYZ(i,n.x,n.y,n.z);
  const h=pos.getY(i)/(config.height/100),f=Math.max(0,Math.min(1,h)),rock=Math.max(0,Math.min(1,(f-.62)/.38+(1-n.y)*.3));
  const color=low.clone().lerp(mid,Math.min(1,f*1.6)).lerp(high,rock*.93);
  // Deterministic color variation only; no unverified vegetation or snowline is implied.
  const x=pos.getX(i),z=pos.getZ(i);
  const flutes=Math.sin(x*2.25+z*1.1+Math.sin(z*1.25)*.4)*Math.cos(z*.91-x*.42);
  const crags=Math.max(0,Math.sin(3*x+z*1.7)+.75*Math.sin(x*1.8+z*.54)-.6);
  color.lerp(high,Math.min(.72,crags*f*.75));
  color.multiplyScalar(.96+.17*flutes+.06*Math.cos(x*5-z*.7)-.13*crags);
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
 const tracks=new THREE.Mesh(ribbonGeometry(80,ORO_LANES.length),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:.34,depthWrite:false,toneMapped:false}));tracks.name='wind-streamlines';tracks.frustumCulled=false;
 const streaks=new THREE.Mesh(ribbonGeometry(STREAK_SEGMENTS,ORO_LANES.length*FLOW_STREAKS_PER_LANE),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:.96,depthWrite:false,toneMapped:false}));streaks.name='wind-streaks';streaks.frustumCulled=false;
 const reference=new THREE.Mesh(ribbonGeometry(12,1),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));reference.name='reference-observation';reference.frustumCulled=false;
 objects.group.add(tracks,streaks,reference);
 // Cache the ridge profile, normal and colour at 4 subdivisions per terrain cell.
 // No repeated terrain lookups, array creation, or trigonometry in the frame loop.
 const N=320;
 function prepare(lane:AirLane,c:OrographicConfig){
  const points=Array.from({length:N+1},(_,j)=>airPoint(data,c,j/N,lane));
  return points.map((p,i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(N,i+1)],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
   return {x:p.x,y:p.y,z:p.z,nx:-dy/len,ny:dx/len,rgb:displayColor(i/N)};
  });
 }
 type Lane=ReturnType<typeof prepare>;
 const taper=Array.from({length:STREAK_SEGMENTS+1},(_,j)=>j===STREAK_SEGMENTS?0:(j===STREAK_SEGMENTS-2?1.34:Math.pow(j/STREAK_SEGMENTS,.72)));
 // Each joint is shared by both adjacent triangles. The lateral component keeps
 // each streak visible from above as well as from the cross-section.
 const strip=new Float32Array(81*9);
 function ribbon(mesh:THREE.Mesh,offset:number,path:Lane,start:number,end:number,segments:number,width:number,moving:boolean){
  const p=mesh.geometry.getAttribute('position') as THREE.BufferAttribute,colors=mesh.geometry.getAttribute('color') as THREE.BufferAttribute;
  const fade=moving?Math.min(1,(1-end)/.028,end/.028):1;
  for(let i=0;i<=segments;i++){
   const t=(start+(end-start)*i/segments)*N,n=Math.min(N-1,Math.floor(t)),u=t-n,a=path[n],b=path[n+1];
   const w=width*fade*(moving?taper[i]:1),x=a.x+u*(b.x-a.x),y=a.y+u*(b.y-a.y),dx=w*(a.nx+u*(b.nx-a.nx)),dy=w*(a.ny+u*(b.ny-a.ny));
   const k=i*9;
   strip[k]=x+dx;strip[k+1]=y+dy;strip[k+2]=a.z+w*.83;
   strip[k+3]=x-dx;strip[k+4]=y-dy;strip[k+5]=a.z-w*.83;
   const light=moving?.62+.68*i/segments:1;
   for(let j=0;j<3;j++)strip[k+6+j]=(a.rgb[j]+u*(b.rgb[j]-a.rgb[j]))*light+(moving?.46*(i/segments)**6:0);
  }
  for(let i=0;i<segments;i++)for(let j=0;j<6;j++){
   const k=(i+(j===2||j>=4?1:0))*9,side=j===1||j===3||j===4?3:0,idx=offset+i*6+j;
   p.setXYZ(idx,strip[k+side],strip[k+side+1],strip[k+side+2]);
   if(mesh!==reference)colors.setXYZ(idx,strip[k+6],strip[k+7],strip[k+8]);
  }
 }
 let lanes:Lane[]=[],referencePath:Lane=[],lastPhase=-1;
 const rainPaths=new Float32Array(RAIN_COUNT*4);
 const cloud=new THREE.Group();cloud.name='condensation-symbol';objects.group.add(cloud);
 // Multiple cloud banks stay over the windward slope while the wind moves through them.
 const banks=Array.from({length:4},(_,i)=>{const puff=cloudPuffs(false,1);puff.scale.set(2.15+i*.12,1.36,2.15);cloud.add(puff);return puff;});
 const drops=new THREE.Float32BufferAttribute(new Float32Array(RAIN_COUNT*6),3);drops.setUsage(THREE.DynamicDrawUsage);
 const rain=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',drops),new THREE.LineBasicMaterial({color:0x8bdcff,transparent:true,opacity:.9,depthWrite:false,toneMapped:false}));rain.name='precipitation-symbol';rain.frustumCulled=false;objects.group.add(rain);
 const windward=new THREE.Vector3(),leeward=new THREE.Vector3();
 annotate(objects.group,windward,'Đón gió');
 annotate(objects.group,leeward,'Khuất gió',true);
 let lastKey='',elapsed=0,zone=weatherZone(config);
 const updateMotion=(next:OrographicConfig,phase:number,seconds:number)=>{
  elapsed=(elapsed+Math.max(0,seconds))%240;
  const nextKey=`${next.wind}/${next.height}/${next.moisture}/${next.precipitation}`;
  const changed=lastKey!==nextKey;
  if(changed){
   lastKey=nextKey;zone=weatherZone(next);
   lanes=ORO_LANES.map(lane=>prepare(lane,next));referencePath=prepare(REFERENCE_LANE,next);
   for(const [anchor,t] of [[windward,.23],[leeward,.77]] as const){
    const p=referencePath[Math.round(t*N)];
    anchor.set(p.x,p.y,p.z);
   }
   lanes.forEach((lane,i)=>ribbon(tracks,i*80*6,lane,0,1,80,.034,false));
   tracks.geometry.getAttribute('position').needsUpdate=true;tracks.geometry.getAttribute('color').needsUpdate=true;
   cloud.visible=zone!==null;rain.visible=!!zone?.rain;
   if(zone?.rain)for(let i=0;i<RAIN_COUNT;i++){
    const u=(i*.61803398875)%1,v=(i*.41421356)%1,t=zone.start+(zone.end-zone.start)*(.10+.76*u),cross=260+v*980;
    const a=airPoint(data,next,t,{cross,clearance:290,lift:1});
    rainPaths.set([a.x,a.y,a.z,orographicGround(data,a.x*100+ORO_WIDTH/2,cross)/100],4*i);
   }
   if(zone){banks.forEach((p,i)=>{
    const t=zone!.start+(zone!.end-zone!.start)*(.15+.66*(i%2)),cross=475+550*Math.floor(i/2),a=airPoint(data,next,t,{cross,clearance:320,lift:1});
    p.position.set(a.x,a.y+1.25,a.z);p.rotation.y=(i%2)*.42;});}
  }
  // The selected reference point only highlights a short line segment; never changes the steady field.
  const t=Math.max(0,Math.min(1,phase/8));
  if(changed||lastPhase!==t){
   lastPhase=t;
   ribbon(reference,0,referencePath,Math.max(0,t-.017),Math.min(1,t+.017),12,.1,false);
   reference.geometry.getAttribute('position').needsUpdate=true;
  }
  if(!changed&&seconds<=0)return;
  for(let i=0;i<lanes.length;i++)for(let j=0;j<FLOW_STREAKS_PER_LANE;j++){
   const head=flowProgress(elapsed*(.15+Math.floor(i/5)/120)+j/FLOW_STREAKS_PER_LANE+i*.073);
   ribbon(streaks,(i*FLOW_STREAKS_PER_LANE+j)*STREAK_SEGMENTS*6,lanes[i],Math.max(0,head-.115),head,STREAK_SEGMENTS,.145,true);
  }
  streaks.geometry.getAttribute('position').needsUpdate=true;streaks.geometry.getAttribute('color').needsUpdate=true;
  if(zone?.rain){for(let i=0;i<RAIN_COUNT;i++){
   const k=i*4,ground=rainPaths[k+3],fall=(elapsed*1.1+i*.131)%1;
   const top=ground+(rainPaths[k+1]-ground)*(1-fall),bottom=Math.max(ground+.08,top-.36);
   drops.setXYZ(i*2,rainPaths[k],top+.08,rainPaths[k+2]);drops.setXYZ(i*2+1,rainPaths[k],bottom,rainPaths[k+2]);
  }drops.needsUpdate=true;}
 };
 updateMotion(config,stepIndex,0);
 // The scene must frame the airflow and cloud above the crest, not just the solid terrain.
 return {...objects,updateMotion,frameHeight:config.height/100+9,initialDirection:[.24,.61,1.5] as const};
}
export function OrographicScene({config,step,onError,onReady,phaseRef,frameRef,onPause,onToggle}:{config:OrographicConfig;step:number;onError:()=>void;onReady?:(ready:boolean)=>void;phaseRef?:React.MutableRefObject<number>;frameRef?:SceneFrame;onPause?:()=>void;onToggle?:()=>void}){
 const data=useMemo(()=>orographicTerrain(config),[config.height]),current=useRef({config,step}),objects=useRef<ReturnType<typeof createOrographicObjects>|null>(null);current.current={config,step};
 const factory=useMemo(()=>(d:TerrainData)=>{const built=createOrographicObjects(d,current.current.config,current.current.step);objects.current=built;return {...built,advance:(seconds:number)=>built.updateMotion(current.current.config,phaseRef?.current??current.current.step,seconds)};},[data,phaseRef]);
 useEffect(()=>{objects.current?.updateMotion(config,phaseRef?.current??step,0);frameRef?.current(0);},[config,step,phaseRef,frameRef]);
 return <TerrainScene data={data} contours={contours} routes={routes} exaggeration={1} showContours={false} createObjects={factory} frameRef={frameRef} onPause={onPause} onToggle={onToggle} canvasClassName="ge-orographic-canvas" onError={onError} onReady={onReady} canvasLabel="Gió vượt núi 3D: các luồng sáng liên tục chỉ hướng gió, xanh khi nâng, cam khi hạ; cụm mây ở sườn đón gió nếu đạt ngưỡng giả định. Space phát hoặc tạm dừng; mũi tên và cộng trừ đổi góc nhìn. Có mặt cắt 2D và bảng thay thế."/>;
}
