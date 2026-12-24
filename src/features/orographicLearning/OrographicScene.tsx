import React,{useEffect,useMemo,useRef} from 'react';
import * as THREE from 'three';
import {cloudPuffs} from '../modelMotion/cinematicMaterials';
import {TerrainScene,type SceneFrame} from '../terrainLearning/TerrainScene';
import {createTerrainObjects} from '../terrainLearning/terrainSceneObjects';
import type {TerrainData,ContourSegment,TerrainRoute} from '../terrainLearning/terrainGeometry';
import {orographicTerrain,orographicRun,type OrographicConfig} from './orographicModel';
const contours:ContourSegment[]=[],routes:TerrainRoute[]=[];
/** Smooth display streamlines are qualitative, not a numerical fluid simulation.
 * The sampled observation point stays on the original 100 m teaching path.
 * The cloud/rain zone is anchored to the windward samples, not to the moving point. */
export function createOrographicObjects(data:TerrainData,config:OrographicConfig,stepIndex:number){
 const objects=createTerrainObjects(data,contours,routes),point=(x:number,h:number,z=0)=>new THREE.Vector3((x-2000)/100,h/100,z);
 const lanes=[{z:-4,h:170},{z:0,h:170},{z:4,h:170},{z:-2,h:420},{z:2,h:420}];
 const duration=9,segments=96,tracersPerLane=9;
 const flow=new THREE.Group();flow.name='wind-streamlines';objects.group.add(flow);
 const lineMat=new THREE.LineBasicMaterial({color:0x387fa4,transparent:true,opacity:.42,depthWrite:false});
 const tracerMat=new THREE.LineBasicMaterial({color:0x126b9a,transparent:true,opacity:.94,depthWrite:false});
 const lineBuffers=lanes.map(()=>{
  const buf=new THREE.Float32BufferAttribute(new Float32Array((segments+1)*3),3);
  const line=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',buf),lineMat);line.frustumCulled=false;flow.add(line);return buf;
 });
 const traces=new THREE.Float32BufferAttribute(new Float32Array(lanes.length*tracersPerLane*6*3),3);traces.setUsage(THREE.DynamicDrawUsage);
 const traceMesh=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',traces),tracerMat);traceMesh.name='wind-direction-tracers';traceMesh.frustumCulled=false;flow.add(traceMesh);
 // A small, neutral observation marker is distinct from the blue airflow arrows.
 const marker=new THREE.Mesh(new THREE.OctahedronGeometry(.22),new THREE.MeshBasicMaterial({color:0xf5c86a}));marker.name='observation-point';objects.group.add(marker);
 const cloud=new THREE.Group();cloud.name='condensation-symbol';objects.group.add(cloud);
 const puffs=Array.from({length:4},(_,i)=>{const puff=cloudPuffs(false,1.05+(i%2)*.18);cloud.add(puff);return puff;});
 const dropsPerPatch=9,drops=new THREE.Float32BufferAttribute(new Float32Array(puffs.length*dropsPerPatch*6),3);drops.setUsage(THREE.DynamicDrawUsage);
 const rain=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',drops),new THREE.LineBasicMaterial({color:0x3a81a9,transparent:true,opacity:.78,depthWrite:false}));rain.name='precipitation-symbol';
 rain.frustumCulled=false;objects.group.add(rain);
 let run=orographicRun(config),lastConfig:OrographicConfig|null=null;
 const ground=(x:number)=>run.config.height*Math.max(0,1-Math.abs(x-2000)/2000);
 const flowPoint=(u:number,lane:typeof lanes[number])=>{
  const x=(run.config.wind==='west-east'?u:1-u)*4000,q=(x-2000)/2000;
  // Round the summit above the piecewise-linear mountain; never cut through terrain.
  const smooth=run.config.height*(1+0.08-Math.hypot(q,.08));
  return point(x,Math.max(ground(x),smooth)+lane.h,lane.z);
 };
 const write=(buf:THREE.BufferAttribute,i:number,p:THREE.Vector3)=>buf.setXYZ(i,p.x,p.y,p.z);
 const updateMotion=(next:OrographicConfig,phase:number,_seconds:number)=>{
  if(lastConfig!==next){
   run=orographicRun(next);lastConfig=next;
   lanes.forEach((lane,j)=>{
    for(let i=0;i<=segments;i++)write(lineBuffers[j],i,flowPoint(i/segments,lane));
    lineBuffers[j].needsUpdate=true;
   });
  }
  const safe=Math.max(0,Math.min(8,phase)),a=run.steps[Math.floor(safe)],b=run.steps[Math.min(8,Math.floor(safe)+1)],t=safe-Math.floor(safe);
  marker.position.copy(point(a.x+(b.x-a.x)*t,a.height+(b.height-a.height)*t));
  // Multiple short directional traces continuously traverse the stationary paths.
  const cycle=((phase/duration)%1+1)%1;
  lanes.forEach((lane,j)=>{
   for(let i=0;i<tracersPerLane;i++){
    const tail=(cycle+i/tracersPerLane+j*.036)%1,tip=Math.min(1,tail+.036);
    const p=flowPoint(tail,lane),v=flowPoint(tip,lane),delta=v.clone().sub(p).normalize(),side=new THREE.Vector3(-delta.y,delta.x,0);
    const base=(j*tracersPerLane+i)*6;
    write(traces,base,p);write(traces,base+1,v);
    for(const [k,sign] of [-1,1].entries()){
     write(traces,base+2+k*2,v);
     write(traces,base+3+k*2,v.clone().addScaledVector(delta,-.36).addScaledVector(side,sign*.17));
    }
   }
  });traces.needsUpdate=true;
  // Cloud locations correspond to the same samples flagged in the table (including the crest).
  // They describe the model's windward region, not the state of the current observation point.
  const wet=run.steps.filter(s=>s.cloud),dir=run.config.wind==='west-east'?1:-1;
  cloud.visible=wet.length>0;rain.visible=run.rainSteps>0;
  puffs.forEach((p,i)=>{
   const s=wet[i];p.visible=!!s;
   if(s)p.position.copy(point(s.x-dir*85,s.height+185,(i%2?1:-1)*.7));
  });
  wet.forEach((s,j)=>{
   for(let i=0;i<dropsPerPatch;i++){
    // Keep rain entirely on the windward side (or directly below the crest).
    const x=s.x-dir*(50+(i%3)*65),z=(Math.floor(i/3)-1)*.85,low=ground(x)+18,high=s.height+125;
    const fall=(phase*.82+i*.117+j*.17)%1,h=high-(high-low)*fall;
    const index=(j*dropsPerPatch+i)*2;
    write(drops,index,point(x,h,z));write(drops,index+1,point(x,Math.max(low,h-45),z));
   }
  });
  drops.needsUpdate=true;rain.geometry.setDrawRange(0,wet.length*dropsPerPatch*2);
 };
 updateMotion(config,stepIndex,0);return {...objects,updateMotion};
}
export function OrographicScene({config,step,onError,onReady,phaseRef,frameRef,onPause,onToggle}:{config:OrographicConfig;step:number;onError:()=>void;onReady?:(ready:boolean)=>void;phaseRef?:React.MutableRefObject<number>;frameRef?:SceneFrame;onPause?:()=>void;onToggle?:()=>void}){
 const data=useMemo(()=>orographicTerrain(config),[config.height]),current=useRef({config,step}),objects=useRef<ReturnType<typeof createOrographicObjects>|null>(null);current.current={config,step};
 const factory=useMemo(()=>(d:TerrainData)=>{const built=createOrographicObjects(d,current.current.config,current.current.step);objects.current=built;return {...built,advance:(seconds:number)=>built.updateMotion(current.current.config,phaseRef?.current??current.current.step,seconds)};},[data,phaseRef]);
 useEffect(()=>{objects.current?.updateMotion(config,phaseRef?.current??step,0);frameRef?.current(0);},[config,step,phaseRef,frameRef]);
 return <TerrainScene data={data} contours={contours} routes={routes} exaggeration={1} showContours={false} createObjects={factory} frameRef={frameRef} onPause={onPause} onToggle={onToggle} onError={onError} onReady={onReady} canvasLabel="Gió vượt núi 3D: đường và mũi tên xanh biểu thị dòng khí, dấu vàng là điểm quan sát của bảng; mây và mưa ở vùng đón gió giả định. Space phát/tạm dừng; phím mũi tên và cộng trừ đổi góc nhìn. Có mặt cắt2D và bảng thay thế."/>;
}
