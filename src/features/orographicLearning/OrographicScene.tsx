import React,{useEffect,useMemo,useRef} from 'react';
import * as THREE from 'three';
import {TerrainScene,type SceneFrame} from '../terrainLearning/TerrainScene';
import {createTerrainObjects} from '../terrainLearning/terrainSceneObjects';
import type {TerrainData,ContourSegment,TerrainRoute} from '../terrainLearning/terrainGeometry';
import {orographicTerrain,orographicRun,type OrographicConfig} from './orographicModel';
const contours:ContourSegment[]=[],routes:TerrainRoute[]=[];
export function createOrographicObjects(data:TerrainData,config:OrographicConfig,stepIndex:number){
 const objects=createTerrainObjects(data,contours,routes),point=(x:number,h:number)=>new THREE.Vector3((x-2000)/100,h/100,0);
 const positions=new THREE.Float32BufferAttribute(new Float32Array(27),3),heads=new THREE.Float32BufferAttribute(new Float32Array(8*12),3),lineMat=new THREE.LineBasicMaterial({color:0x245d87});
 objects.group.add(new THREE.Line(new THREE.BufferGeometry().setAttribute('position',positions),lineMat),new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',heads),lineMat));
 const air=new THREE.Mesh(new THREE.SphereGeometry(.65,16,12),new THREE.MeshStandardMaterial({color:0x39799f,roughness:.35}));air.name='air-parcel';objects.group.add(air);
 const cloud=new THREE.Group();cloud.name='condensation-symbol';
 const cloudGeometry=new THREE.SphereGeometry(.85,12,8),cloudMaterial=new THREE.MeshStandardMaterial({color:0xf1ecdd,roughness:1});
 for(const [dx,dy,scale]of [[-1,0,.8],[-.25,.25,1],[.65,.08,.85],[1.2,-.1,.55]]){const lobe=new THREE.Mesh(cloudGeometry,cloudMaterial);lobe.position.set(dx,dy,0);lobe.scale.set(scale,scale*.8,scale);cloud.add(lobe);}objects.group.add(cloud);
 const drops=new THREE.Float32BufferAttribute(new Float32Array(18),3);drops.setUsage(THREE.DynamicDrawUsage);
 const rain=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',drops),lineMat);rain.name='precipitation-symbol';
 // The six vertices follow the parcel; a sphere cached at an earlier phase would cull valid rain.
 rain.frustumCulled=false;objects.group.add(rain);
 let lastConfig:OrographicConfig|null=null,run=orographicRun(config),elapsed=0;
 const updateMotion=(next:OrographicConfig,phase:number,seconds:number)=>{
  elapsed+=seconds;if(lastConfig!==next){run=orographicRun(next);lastConfig=next;
   run.steps.forEach((s,i)=>{const p=point(s.x,s.height);positions.setXYZ(i,p.x,p.y,p.z);});positions.needsUpdate=true;
   const points=run.steps.map(s=>point(s.x,s.height));for(let i=0;i<8;i++){const p=points[i],delta=points[i+1].clone().sub(p).normalize(),tip=p.clone().lerp(points[i+1],.75),side=new THREE.Vector3(-delta.y,delta.x,0);for(const [j,sign]of [-1,1].entries()){const end=tip.clone().addScaledVector(delta,-1).addScaledVector(side,sign*.45);heads.setXYZ(i*4+j*2,tip.x,tip.y,tip.z);heads.setXYZ(i*4+j*2+1,end.x,end.y,end.z);}}heads.needsUpdate=true;
  }
  const safe=Math.max(0,Math.min(8,phase)),a=run.steps[Math.floor(safe)],b=run.steps[Math.min(8,Math.floor(safe)+1)],t=safe-Math.floor(safe),x=a.x+(b.x-a.x)*t,h=a.height+(b.height-a.height)*t,lift=h-100;
  air.position.copy(point(x,h));cloud.position.copy(point(x,h+300));cloud.visible=safe>0&&safe<=4&&lift>=run.threshold;rain.visible=cloud.visible&&next.precipitation;
  for(let i=0;i<3;i++){const fall=(elapsed*1.2+i*.31)%1,start=point(x+(i-1)*70,h+180-fall*140),end=start.clone().add(new THREE.Vector3(0,-.55,0));drops.setXYZ(i*2,start.x,start.y,start.z);drops.setXYZ(i*2+1,end.x,end.y,end.z);}drops.needsUpdate=true;
 };
 updateMotion(config,stepIndex,0);return {...objects,updateMotion};
}
export function OrographicScene({config,step,onError,onReady,phaseRef,frameRef,onPause,onToggle}:{config:OrographicConfig;step:number;onError:()=>void;onReady?:(ready:boolean)=>void;phaseRef?:React.MutableRefObject<number>;frameRef?:SceneFrame;onPause?:()=>void;onToggle?:()=>void}){
 const data=useMemo(()=>orographicTerrain(config),[config.height]),current=useRef({config,step}),objects=useRef<ReturnType<typeof createOrographicObjects>|null>(null);current.current={config,step};
 const factory=useMemo(()=>(d:TerrainData)=>{const built=createOrographicObjects(d,current.current.config,current.current.step);objects.current=built;return {...built,advance:(seconds:number)=>built.updateMotion(current.current.config,phaseRef?.current??current.current.step,seconds)};},[data,phaseRef]);
 useEffect(()=>{objects.current?.updateMotion(config,phaseRef?.current??step,0);frameRef?.current(0);},[config,step,phaseRef,frameRef]);
 return <TerrainScene data={data} contours={contours} routes={routes} exaggeration={1} showContours={false} createObjects={factory} frameRef={frameRef} onPause={onPause} onToggle={onToggle} onError={onError} onReady={onReady} canvasLabel="Gió vượt núi3D: cầu xanh là khối khí, khối sáng là mây. Space phát/tạm dừng; phím mũi tên và cộng trừ đổi góc nhìn. Có mặt cắt2D và bảng thay thế."/>;
}
