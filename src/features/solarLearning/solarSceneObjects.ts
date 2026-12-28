import {annotate} from '../modelMotion/sceneGuides';
import * as THREE from 'three';
import {directionalFlow,straightLane} from '../modelMotion/directionalFlow';
import {solarState,type SolarConfig} from './solarGeometry';

import {createGlobeGeometry,disposeObject} from '../earthSystems3d/geometry';
import {halo,atmosphereRim,withSurfaceDetail} from '../modelMotion/cinematicMaterials';

/** Teaching geometry; surface imagery is illustrative, not a geographic calibration. */
export function createSolarObjects(){
 const group=new THREE.Group(),earth=new THREE.Group(),surface=new THREE.Group();
 const planet=new THREE.Mesh(createGlobeGeometry(.7,-180,180,64,32),new THREE.MeshStandardMaterial({color:0x88b4cd,roughness:.92}));
 const sun=new THREE.Mesh(new THREE.SphereGeometry(.62,64,40),withSurfaceDetail(new THREE.MeshBasicMaterial({color:0xffb44d,toneMapped:false}),'sun'));
 annotate(sun,new THREE.Vector3(0,.56,0),'Mặt Trời',true);
 annotate(earth,new THREE.Vector3(0,.72,0),'Trái Đất');
 planet.userData.earthAtlasSurface=true;group.add(sun,earth);earth.add(surface);surface.add(planet,atmosphereRim(.7,0x65baff,.23));sun.add(atmosphereRim(.62,0xffa040,.4));
 halo(sun,.62,true);halo(earth,.7);
 const line=(points:THREE.Vector3[],color:number,closed=false)=>new THREE.Line(
  new THREE.BufferGeometry().setFromPoints(closed?[...points,points[0]]:points),new THREE.LineBasicMaterial({color,transparent:true,opacity:.75}));
 for(const latitude of [-60,-30,0,30,60]){
  const phi=THREE.MathUtils.degToRad(latitude);
  surface.add(line(Array.from({length:96},(_,i)=>{const t=i/96*Math.PI*2;return new THREE.Vector3(.704*Math.cos(phi)*Math.cos(t),.704*Math.sin(phi),.704*Math.cos(phi)*Math.sin(t));}),latitude===0?0xc0f7dc:0x82b6d0,true));
 }
 for(let longitude=0;longitude<180;longitude+=30){
  const theta=THREE.MathUtils.degToRad(longitude);
  surface.add(line(Array.from({length:96},(_,i)=>{const t=i/96*Math.PI*2;return new THREE.Vector3(.704*Math.cos(t)*Math.cos(theta),.704*Math.sin(t),.704*Math.cos(t)*Math.sin(theta));}),0x82b6d0,true));
 }
 const axis=line([new THREE.Vector3(0,-1.03,0),new THREE.Vector3(0,1.03,0)],0xa6eadb);earth.add(axis);
 const observer=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),new THREE.MeshBasicMaterial({color:0x9effef}));surface.add(observer);
 group.add(line(Array.from({length:128},(_,i)=>{const a=i/128*Math.PI*2;return new THREE.Vector3(-4*Math.cos(a),0,4*Math.sin(a));}),0x829eb6,true));
 // Parallel rays stop just before the illuminated hemisphere. The group
 // follows the orbital angle, separately from the tilt and the daily rotation.
 const rays=new THREE.Group();group.add(rays);
 const sunlight=directionalFlow([[0,0],[.32,0],[-.32,0],[0,.32],[0,-.32]].map(([y,z],i)=>{
  const start=Math.sqrt(.62**2-y*y-z*z),stop=4-Math.sqrt(.7**2-y*y-z*z)-.026;
  const from=new THREE.Vector3(-start,y,z),to=new THREE.Vector3(-stop,y,z);
  return straightLane(from,to,i*.137+.13);
 }),{name:'parallel-sunlight',color:0xffb338,radius:.021,tail:.29,count:2,samples:4,opacity:.89});
 rays.add(sunlight.mesh);
 const light=new THREE.DirectionalLight(0xfff5d8,2.6);
 // Three's default directional-light position is (0, 1, 0); the teaching Sun is at the origin.
 light.position.copy(sun.position);light.target=earth;group.add(light,new THREE.AmbientLight(0x9ebbdc,.19));
 function update(config:SolarConfig){
  const state=solarState(config),a=state.config.orbitDeg*Math.PI/180;
  earth.position.set(-4*Math.cos(a),0,4*Math.sin(a));
  rays.rotation.y=a;
  sunlight.setPhase(state.config.solarHour/12);
  earth.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...state.axis));
  const localSun=new THREE.Vector3(...state.sunDirection).applyQuaternion(earth.quaternion.clone().invert());
  surface.rotation.y=Math.atan2(-localSun.z,localSun.x)+(state.config.solarHour-12)*Math.PI/12;
  const phi=state.config.latitudeDeg*Math.PI/180;
  observer.position.set(.737*Math.cos(phi),.737*Math.sin(phi),0);
  group.updateMatrixWorld(true);
 }
 function dispose(){disposeObject(group);}

 return{group,earth,surface,observer,update,dispose};
}
