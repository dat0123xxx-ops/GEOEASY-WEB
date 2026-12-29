import * as THREE from 'three';
import {addStudioLights} from '../modelMotion/cinematicMaterials';
import type {CaseId} from './navigation';
import {drylands} from './dryland';
import {zones} from './zonality';
import {river} from './river';
import {basins} from './basins';
import {clamp,V,type World} from './land';

export function buildWorld(id:CaseId):World{
  const scene=new THREE.Scene();
  addStudioLights(scene);
  if(id==='latitude'||id==='longitude'||id==='height')return zones(scene,id);
  if(id==='oxbow')return river(scene);
  if(id==='bare'||id==='protect'||id==='compare')return drylands(scene,id);
  return basins(scene,id);
}
export interface View {yaw:number;pitch:number;top:boolean}
export const initial:View={yaw:0,pitch:0,top:false};
export function turn(view:View,x:number,y:number,planet=false):View{
  return {yaw:clamp(view.yaw+x,planet?-.96:-1.34,planet?.96:1.34),
    pitch:clamp(view.pitch+y,planet?-.51:-.86,planet?.51:1.21),top:false};
}
export function orient(camera:THREE.PerspectiveCamera,world:World,view:View,w:number,h:number){
  const {earth,size:[a,b,c],center}=world;
  const yaw=view.top?0:world.yaw+view.yaw;
  const angle=view.top?Math.PI*.499:clamp(world.pitch+view.pitch,earth?-.48:.18,earth?.58:1.53);
  const {cos,sin,tan,abs}=Math;
  const normal=V(sin(yaw)*cos(angle),sin(angle),cos(yaw)*cos(angle));
  const right=V(cos(yaw),0,-sin(yaw)),up=normal.clone().cross(right);
  const target=V(0,center,0);
  camera.aspect=w/h;
  const tangent=tan(camera.fov*Math.PI/360);
  // Bound the entire cross-section, including raised peaks and the closest edge after a turn.
  const margin=(earth?1.02:1)*Math.max(.7,(h-62)/h);
  let dist=0;
  for(const x of [-a,a])for(const y of [-b,b])for(const z of [-c,c]){
    const p=V(x,y,z);
    const large=Math.max(abs(right.dot(p))/(camera.aspect*.938),abs(up.dot(p))/margin);
    dist=Math.max(dist,p.dot(normal)+large/tangent);
  }
  if(earth)dist=Math.max(dist,(3/tangent)/margin+1);
  camera.position.copy(normal).multiplyScalar(dist).add(target);
  camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld();
}
