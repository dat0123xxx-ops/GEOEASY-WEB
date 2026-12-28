import {annotate} from '../modelMotion/sceneGuides';
import React,{useEffect,useMemo,useRef} from 'react';
import * as THREE from 'three';
import {directionalFlow} from '../modelMotion/directionalFlow';
import {naturalMaterial} from '../modelMotion/cinematicMaterials';
import {TerrainScene,type SceneFrame} from '../terrainLearning/TerrainScene';
import {createTerrainObjects} from '../terrainLearning/terrainSceneObjects';
import {terrainBounds,terrainHeight,terrainProfile,type TerrainData,type ContourSegment,type TerrainRoute} from '../terrainLearning/terrainGeometry';
import {FLOW_CELLS,OUTLETS,WATERSHED_TERRAIN,type BasinId} from './waterModel';

const contours:ContourSegment[]=[],routes:TerrainRoute[]=[];
export function createWaterObjects(data:TerrainData,basin:BasinId,raining:boolean,flowing=raining){
 const objects=createTerrainObjects(data,contours,routes),b=terrainBounds(data),cells=FLOW_CELLS.filter(c=>c.outlet===OUTLETS[basin==='west'?0:1]);
 const point=(x:number,y:number,lift=5)=>new THREE.Vector3((x-b.width/2)/100,(terrainHeight(data,{x,y})+lift)/100,-(y-b.depth/2)/100);
 annotate(objects.group,point(300,455,9),'Đường phân thủy',true);
 annotate(objects.group,point(basin==='west'?150:450,0,7),'Cửa ra',false,true);
 // Separate the active basin without covering the downhill vectors or moving any vertex.
 const ground=objects.surface.geometry.getAttribute('position'),tints=objects.surface.geometry.getAttribute('color');
 for(let i=0;i<ground.count;i++){
  const x=ground.getX(i),z=ground.getZ(i),selected=basin==='west'?x<0:x>0;
  const shade=new THREE.Color().fromBufferAttribute(tints,i);
  if(selected)shade.lerp(new THREE.Color(0x389e76),.37);
  shade.multiplyScalar(.97+.04*Math.cos(z*4.2+x*3.5));
  tints.setXYZ(i,shade.r,shade.g,shade.b);
 }
 const arrows:number[]=[];
 for(const cell of cells){
  const next=cell.next===null?{x:cell.x,y:0}:FLOW_CELLS[cell.next],dx=next.x-cell.x,dy=next.y-cell.y,length=Math.hypot(dx,dy),head=18;
  const tip={x:cell.x+dx*.8,y:cell.y+dy*.8},start=point(cell.x,cell.y),end=point(tip.x,tip.y);
  for(const side of [-1,1])arrows.push(...end.toArray(),...point(tip.x-dx/length*head+side*dy/length*head*.45,tip.y-dy/length*head-side*dx/length*head*.45).toArray());
  arrows.push(...start.toArray(),...end.toArray());
 }
 objects.group.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(arrows,3)),new THREE.LineBasicMaterial({color:0x073d61,linewidth:1.5})));
 const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:13},(_,i)=>point(300,i*50,8))),new THREE.LineDashedMaterial({color:0x191d19,dashSize:.12,gapSize:.08}));line.computeLineDistances();objects.group.add(line);
 // A narrow illustrative ribbon follows the same piecewise-planar surface and channel centreline.
 for(const x of [150,450]){
  const positions:number[]=[];
  for(let y=0;y<600;y+=15){
   const a=point(x-8,y,3),b=point(x+8,y,3),c=point(x-8,y+15,3),d=point(x+8,y+15,3);
   positions.push(...a.toArray(),...b.toArray(),...c.toArray(),...b.toArray(),...d.toArray(),...c.toArray());
  }
  const geometry=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.computeVertexNormals();
  const ribbon=new THREE.Mesh(geometry,naturalMaterial(x===(basin==='west'?150:450)?0x0088bc:0x376a87,'water',{side:THREE.DoubleSide}));ribbon.name='illustrative-channel';objects.group.add(ribbon);
 }
 for(const x of [150,450])objects.group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:13},(_,i)=>point(x,i*50,6))),new THREE.LineBasicMaterial({color:0x073d61,linewidth:1.5})));
 const rainPositions=new THREE.Float32BufferAttribute(new Float32Array(cells.length*6),3),flowPositions=new THREE.Float32BufferAttribute(new Float32Array(cells.length*3),3);
 rainPositions.setUsage(THREE.DynamicDrawUsage);flowPositions.setUsage(THREE.DynamicDrawUsage);
 const rain=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',rainPositions),new THREE.LineBasicMaterial({color:0x64b9e9,transparent:true,opacity:.88}));rain.name='symbolic-rain';
 const flow=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',flowPositions),new THREE.PointsMaterial({color:0xd1faff,size:.063,sizeAttenuation:true}));flow.name='symbolic-downhill-flow';objects.group.add(rain,flow);
 // These tiny moving buffers cannot reuse the bounding sphere from their first frame.
 rain.frustumCulled=false;flow.frustumCulled=false;
 // Cache the exact planar breaks once; each frame only interpolates the same surface.
 const paths=cells.map(cell=>{const next=cell.next===null?{x:cell.x,y:0}:FLOW_CELLS[cell.next],length=Math.hypot(next.x-cell.x,next.y-cell.y);return{
  x:(cell.x-b.width/2)/100,z:-(cell.y-b.depth/2)/100,dx:(next.x-cell.x)/100,dz:-(next.y-cell.y)/100,ground:terrainHeight(data,cell)/100,
  profile:terrainProfile(data,[cell,next]).map(p=>({t:p.distance/length,height:p.height/100})),
 };});
 // Each cell feeds its actual downhill neighbour. The six centre cells
 // of the selected catchment share one unbroken north-to-south current.
 const feeders=directionalFlow(cells.map((cell,i)=>{
   const next=cell.next===null?{x:cell.x,y:0}:FLOW_CELLS[cell.next];
   return {at:(t:number)=>point(cell.x+(next.x-cell.x)*t,cell.y+(next.y-cell.y)*t,8),offset:i*.17};
 }),{name:'downhill-tails',radius:.034,color:0x049fdf,tail:.38,samples:8});
 const channelX=basin==='west'?150:450;
 const current=directionalFlow([{at:t=>point(channelX,600*(1-t),9),offset:.08}],
   {name:'channel-current',radius:.05,color:0x47d7ff,count:5,tail:.105,samples:24});
 objects.group.add(feeders.mesh,current.mesh);
 let elapsed=0;
 const updateMotion=(isRaining:boolean,isFlowing:boolean,seconds:number)=>{
  elapsed+=seconds;rain.visible=isRaining;flow.visible=isFlowing;
  feeders.mesh.visible=current.mesh.visible=isFlowing;
  if(isFlowing){feeders.setPhase(elapsed*.35);current.setPhase(elapsed*.13);}
  if(!isRaining&&!isFlowing)return;
  for(let i=0;i<paths.length;i++){
   const path=paths[i];
   if(isRaining){const fall=(elapsed*.8+i*.37)%1,height=path.ground+.05+(1-fall)*1.85;rainPositions.setXYZ(i*2,path.x,height,path.z);rainPositions.setXYZ(i*2+1,path.x,height+.32,path.z);}
   if(isFlowing){
    const t=(elapsed*.35+i*.17)%1;let upper=1;while(upper<path.profile.length-1&&path.profile[upper].t<t)upper++;
    const a=path.profile[upper-1],b=path.profile[upper],u=(t-a.t)/(b.t-a.t),height=a.height+(b.height-a.height)*u;
    flowPositions.setXYZ(i,path.x+path.dx*t,height+.08,path.z+path.dz*t);
   }
  }
  if(isRaining)rainPositions.needsUpdate=true;if(isFlowing)flowPositions.needsUpdate=true;
 };
 updateMotion(raining,flowing,0);
 return {...objects,updateMotion,initialDirection:[.09,1.44,1.25] as const};
}
export function WaterScene({basin,raining,flowing=raining,exaggeration,onError,onReady,frameRef,onPause,onToggle}:{basin:BasinId;raining:boolean;flowing?:boolean;exaggeration:number;onError:()=>void;onReady?:(ready:boolean)=>void;frameRef?:SceneFrame;onPause?:()=>void;onToggle?:()=>void}){
 const current=useRef({raining,flowing}),objects=useRef<ReturnType<typeof createWaterObjects>|null>(null);current.current={raining,flowing};
 const factory=useMemo(()=>(data:TerrainData)=>{const built=createWaterObjects(data,basin,current.current.raining,current.current.flowing);objects.current=built;return{...built,advance:(seconds:number)=>built.updateMotion(current.current.raining,current.current.flowing,seconds)};},[basin]);
 useEffect(()=>{objects.current?.updateMotion(raining,flowing,0);frameRef?.current(0);},[raining,flowing,frameRef]);
 return <TerrainScene data={WATERSHED_TERRAIN} contours={contours} routes={routes} showContours={false} exaggeration={exaggeration} createObjects={factory} frameRef={frameRef} onPause={onPause} onToggle={onToggle} onError={onError} onReady={onReady} canvasLabel="Lưu vực 3D. Nét đứt phân thủy, mũi tên xanh chỉ hướng xuống thấp. Space phát/tạm dừng; mũi tên, cộng trừ đổi góc nhìn. Có bản đồ2D và bảng thay thế."/>;
}
