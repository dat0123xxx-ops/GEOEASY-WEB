import * as THREE from 'three';
import {solarState,type SolarConfig} from './solarGeometry';

/** Procedural teaching geometry; no geographic texture or GLB calibration is implied. */
export function createSolarObjects(){
 const group=new THREE.Group(),earth=new THREE.Group(),surface=new THREE.Group();
 const planet=new THREE.Mesh(new THREE.SphereGeometry(.7,40,24),new THREE.MeshLambertMaterial({color:0xd5e4d9}));
 const sun=new THREE.Mesh(new THREE.SphereGeometry(.62,32,20),new THREE.MeshBasicMaterial({color:0xd5b870}));
 group.add(sun,earth);earth.add(surface);surface.add(planet);
 const line=(points:THREE.Vector3[],color:number,closed=false)=>new THREE.Line(
  new THREE.BufferGeometry().setFromPoints(closed?[...points,points[0]]:points),new THREE.LineBasicMaterial({color,transparent:true,opacity:.75}));
 for(const latitude of [-60,-30,0,30,60]){
  const phi=THREE.MathUtils.degToRad(latitude);
  surface.add(line(Array.from({length:96},(_,i)=>{const t=i/96*Math.PI*2;return new THREE.Vector3(.704*Math.cos(phi)*Math.cos(t),.704*Math.sin(phi),.704*Math.cos(phi)*Math.sin(t));}),latitude===0?0x467b67:0x7f9b90,true));
 }
 for(let longitude=0;longitude<180;longitude+=30){
  const theta=THREE.MathUtils.degToRad(longitude);
  surface.add(line(Array.from({length:96},(_,i)=>{const t=i/96*Math.PI*2;return new THREE.Vector3(.704*Math.cos(t)*Math.cos(theta),.704*Math.sin(t),.704*Math.cos(t)*Math.sin(theta));}),0x76958a,true));
 }
 const axis=line([new THREE.Vector3(0,-1.03,0),new THREE.Vector3(0,1.03,0)],0x579c86);earth.add(axis);
 const observer=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),new THREE.MeshBasicMaterial({color:0x31aca9}));surface.add(observer);
 group.add(line(Array.from({length:128},(_,i)=>{const a=i/128*Math.PI*2;return new THREE.Vector3(-4*Math.cos(a),0,4*Math.sin(a));}),0x999b91,true));
 const light=new THREE.DirectionalLight(0xfff5d8,2.6);
 // Three's default directional-light position is (0, 1, 0); the teaching Sun is at the origin.
 light.position.copy(sun.position);light.target=earth;group.add(light,new THREE.AmbientLight(0xb6c6c0,.3));
 function update(config:SolarConfig){
  const state=solarState(config),a=state.config.orbitDeg*Math.PI/180;
  earth.position.set(-4*Math.cos(a),0,4*Math.sin(a));
  earth.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...state.axis));
  const localSun=new THREE.Vector3(...state.sunDirection).applyQuaternion(earth.quaternion.clone().invert());
  surface.rotation.y=Math.atan2(-localSun.z,localSun.x)+(state.config.solarHour-12)*Math.PI/12;
  const phi=state.config.latitudeDeg*Math.PI/180;
  observer.position.set(.737*Math.cos(phi),.737*Math.sin(phi),0);
  group.updateMatrixWorld(true);
 }
 function dispose(){
  const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();
  group.traverse(object=>{const mesh=object as THREE.Mesh;if(mesh.geometry)geometries.add(mesh.geometry);if(mesh.material)for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material])materials.add(m);});
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
 }
 return{group,earth,surface,observer,update,dispose};
}
