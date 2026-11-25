import React,{useMemo} from 'react';
import * as THREE from 'three';
import {TerrainScene} from '../terrainLearning/TerrainScene';
import {createTerrainObjects} from '../terrainLearning/terrainSceneObjects';
import {terrainBounds,terrainHeight,type TerrainData,type ContourSegment,type TerrainRoute} from '../terrainLearning/terrainGeometry';
import {FLOW_CELLS,OUTLETS,WATERSHED_TERRAIN,type BasinId} from './waterModel';

const contours:ContourSegment[]=[],routes:TerrainRoute[]=[];
export function createWaterObjects(data:TerrainData,basin:BasinId,raining:boolean){
 const objects=createTerrainObjects(data,contours,routes),b=terrainBounds(data);
 const point=(x:number,y:number,lift=5)=>new THREE.Vector3((x-b.width/2)/100,(terrainHeight(data,{x,y})+lift)/100,-(y-b.depth/2)/100);
 const arrows:number[]=[],rain:number[]=[];
 for(const cell of FLOW_CELLS.filter(c=>c.outlet===OUTLETS[basin==='west'?0:1])){
  const next=cell.next===null?{x:cell.x,y:0}:FLOW_CELLS[cell.next];
  const dx=next.x-cell.x,dy=next.y-cell.y,length=Math.hypot(dx,dy),head=18;
  const tip={x:cell.x+dx*.8,y:cell.y+dy*.8},start=point(cell.x,cell.y),end=point(tip.x,tip.y);
  for(const side of [-1,1])arrows.push(...end.toArray(),...point(tip.x-dx/length*head+side*dy/length*head*.45,tip.y-dy/length*head-side*dx/length*head*.45).toArray());
  arrows.push(...start.toArray(),...end.toArray());
  if(raining)rain.push(...point(cell.x,cell.y,100).toArray(),...point(cell.x,cell.y,40).toArray());
 }
 objects.group.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(arrows,3)),new THREE.LineBasicMaterial({color:0x083f73})));
 const divide=Array.from({length:13},(_,i)=>point(300,i*50,8));
 const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(divide),new THREE.LineDashedMaterial({color:0x191d19,dashSize:.12,gapSize:.08}));line.computeLineDistances();objects.group.add(line);
 for(const x of [150,450])objects.group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:13},(_,i)=>point(x,i*50,6))),new THREE.LineBasicMaterial({color:0x083f73})));
 if(raining)objects.group.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(rain,3)),new THREE.LineBasicMaterial({color:0x126aa0})));
 return objects;
}
export function WaterScene({basin,raining,exaggeration,onError}:{basin:BasinId;raining:boolean;exaggeration:number;onError:()=>void}){
 const factory=useMemo(()=>(data:TerrainData)=>createWaterObjects(data,basin,raining),[basin,raining]);
 return <TerrainScene data={WATERSHED_TERRAIN} contours={contours} routes={routes} showContours={false} exaggeration={exaggeration} createObjects={factory} onError={onError} canvasLabel="Lưu vực 3D. Nét đứt là đường phân thủy, mũi tên xanh chỉ hướng xuống thấp. Dùng phím mũi tên, cộng trừ hoặc các nút góc nhìn. Có bản đồ 2D và bảng thay thế."/>;
}
