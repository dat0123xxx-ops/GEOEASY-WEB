import React,{useMemo} from 'react';
import * as THREE from 'three';
import {TerrainScene} from '../terrainLearning/TerrainScene';
import {createTerrainObjects} from '../terrainLearning/terrainSceneObjects';
import type {TerrainData,ContourSegment,TerrainRoute} from '../terrainLearning/terrainGeometry';
import {orographicTerrain,orographicRun,type OrographicConfig} from './orographicModel';
const contours:ContourSegment[]=[],routes:TerrainRoute[]=[];
export function createOrographicObjects(data:TerrainData,config:OrographicConfig,stepIndex:number){
 const objects=createTerrainObjects(data,contours,routes),run=orographicRun(config),current=run.steps[stepIndex],point=(x:number,h:number)=>new THREE.Vector3((x-2000)/100,h/100,0);
 const positions=run.steps.map(s=>point(s.x,s.height));objects.group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(positions),new THREE.LineBasicMaterial({color:0x245d87})));
 for(const [i,p]of positions.entries())if(i<8){const delta=positions[i+1].clone().sub(p).normalize(),tip=p.clone().lerp(positions[i+1],.75),side=new THREE.Vector3(-delta.y,delta.x,0);for(const sign of [-1,1])objects.group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([tip,tip.clone().addScaledVector(delta,-1).addScaledVector(side,sign*.45)]),new THREE.LineBasicMaterial({color:0x245d87})));}
 const air=new THREE.Mesh(new THREE.SphereGeometry(.65,16,12),new THREE.MeshBasicMaterial({color:0x245d87}));air.position.copy(point(current.x,current.height));objects.group.add(air);
 if(current.cloud){for(const dx of [-.8,0,.8]){const cloud=new THREE.Mesh(new THREE.SphereGeometry(.85,12,8),new THREE.MeshLambertMaterial({color:0xf1ecdd}));cloud.position.copy(point(current.x,current.height+300)).add(new THREE.Vector3(dx,0,0));objects.group.add(cloud);}}
 if(current.rain){const segments:number[]=[];for(const dx of [-70,0,70])segments.push(...point(current.x+dx,current.height+170).toArray(),...point(current.x+dx,current.height+20).toArray());objects.group.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(segments,3)),new THREE.LineBasicMaterial({color:0x245d87})));}
 return objects;
}
export function OrographicScene({config,step,onError}:{config:OrographicConfig;step:number;onError:()=>void}){
 const data=useMemo(()=>orographicTerrain(config),[config.height]);
 const factory=useMemo(()=>(d:TerrainData)=>createOrographicObjects(d,config,step),[config,step]);
 return <TerrainScene data={data} contours={contours} routes={routes} exaggeration={1} showContours={false} createObjects={factory} onError={onError} canvasLabel="Gió vượt núi 3D: mũi tên chỉ đường khí, cầu xanh là khối khí đang xem, khối sáng là mây. Dùng nút góc nhìn hoặc phím mũi tên, cộng trừ, Home; có mặt cắt2D và bảng thay thế."/>;
}
