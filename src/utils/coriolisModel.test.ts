import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {coriolisSample,coriolisTrace,normalizeCoriolis,coriolisParameter,coriolisSide,plotOrigin,EARTH_OMEGA,DEFAULT_CORIOLIS,PLOT_HALF_KM,CORIOLIS_MAX_MINUTES} from '../features/coriolisLearning/coriolisModel';
import {createCoriolisObjects} from '../features/coriolisLearning/CoriolisScene';
import {disposeObject} from '../features/earthSystems3d/geometry';
const close=(a:number,b:number,tolerance=1e-7)=>assert.ok(Math.abs(a-b)<tolerance,`${a} != ${b}`);
test('horizontal Coriolis has opposite signs in both hemispheres, zero at equator or no rotation, and strengthens with latitude',()=>{
 for(const phi of [0,5,30,45,60,90]){
  const n={...DEFAULT_CORIOLIS,latitude:phi},s={...n,latitude:-phi};
  close(coriolisParameter(n),-coriolisParameter(s));close(coriolisParameter(n),2*EARTH_OMEGA*Math.sin(phi*Math.PI/180));
  if(phi)assert.equal(coriolisSide(n),'phải'),assert.equal(coriolisSide(s),'trái');else assert.equal(coriolisSide(n),'không lệch');
  if(phi<90)assert(Math.abs(coriolisParameter(n))<coriolisParameter({...n,latitude:90}));
  assert.equal(coriolisParameter({...n,rotating:false}),0);
 }
});
test('all four headings bend to the correct side, not a fixed geographic direction; speed stays constant',()=>{
 for(const bearing of [0,90,180,270]){
  for(const latitude of [-90,-45,-5,0,5,45,90]){
   const config={...DEFAULT_CORIOLIS,latitude,bearing};const r=coriolisSample(config,120);
   close(r.speed,config.speed);close(r.turnDegrees,2*EARTH_OMEGA*Math.sin(latitude*Math.PI/180)*7200*180/Math.PI);
   if(latitude>0)assert(r.sideKm>0);else if(latitude<0)assert(r.sideKm<0);else close(r.sideKm,0);
   const z=coriolisSample({...config,rotating:false},120);close(z.x,z.straightX);close(z.y,z.straightY);close(z.speed,config.speed);
  }
 }
 const north=coriolisSample(DEFAULT_CORIOLIS,120);assert(north.x>0&&north.y>0);
 const southward=coriolisSample({...DEFAULT_CORIOLIS,bearing:180},120);assert(southward.x<0&&southward.y<0);
});
test('analytical trajectory differentiates to correct velocity, acceleration is perpendicular and speed scales displacement',()=>{
 for(const latitude of [-80,-30,0,45,89])for(const bearing of [0,90,180,270]){
  const c={...DEFAULT_CORIOLIS,latitude,bearing},r=coriolisSample(c,60),a=coriolisSample(c,60-.0001),b=coriolisSample(c,60+.0001);
  close((b.x-a.x)*1000/.012,r.u,1e-5);close((b.y-a.y)*1000/.012,r.v,1e-5);
  close((b.u-a.u)/.012,r.f*r.v,1e-7);close((b.v-a.v)/.012,-r.f*r.u,1e-7);
  close(r.u*r.f*r.v-r.v*r.f*r.u,0);
  close(coriolisSample({...c,speed:10},60).sideKm,r.sideKm*10/25);
 }
});
test('one equal-scale view includes all supported traces and reference paths, including poles',()=>{
 for(let latitude=-90;latitude<=90;latitude+=5)for(const bearing of [0,90,180,270])for(const speed of [10,30]){
  const c={...DEFAULT_CORIOLIS,latitude,bearing,speed},origin=plotOrigin(c);
  for(const s of coriolisTrace(c)){assert(Number.isFinite(s.x+s.y+s.u+s.v));for(const coord of [s.x+origin.x,s.y+origin.y,s.straightX+origin.x,s.straightY+origin.y])assert(Math.abs(coord)<PLOT_HALF_KM);}
 }
 assert.deepEqual(normalizeCoriolis({latitude:100,bearing:-90,speed:Infinity,rotating:true}),{latitude:90,bearing:270,speed:25,rotating:true});
});
test('3D geometry tracks the same simulated values, path range, and real Earth rotation; no-rotation overlaps the reference',()=>{
 for(const rotating of [true,false])for(const latitude of [-45,0,45]){
  const c={...DEFAULT_CORIOLIS,latitude,rotating},obj=createCoriolisObjects(c);
  try{
   const start=obj.cursor.position.clone();obj.setMinutes(60);const half=obj.path.geometry.drawRange.count;
   assert(half>0);obj.setMinutes(120);assert(obj.path.geometry.drawRange.count>half);
   close(obj.earth.rotation.y,rotating?EARTH_OMEGA*7200:0);
   const s=coriolisSample(c,120);close(obj.cursor.position.x-start.x,s.x*3.7/(2*PLOT_HALF_KM));
   close(start.z-obj.cursor.position.z,s.y*3.7/(2*PLOT_HALF_KM));
   const d=new THREE.Vector3(0,1,0).applyQuaternion(obj.arrow.quaternion);close(d.x,s.u/s.speed);close(d.z,-s.v/s.speed);
   if(obj.force.visible){const a=new THREE.Vector3(0,1,0).applyQuaternion(obj.force.quaternion);close(a.dot(d),0);close(a.x,s.accelEast/s.acceleration);close(a.z,-s.accelNorth/s.acceleration);}
   if(!rotating||latitude===0){assert(!obj.force.visible);close(obj.cursor.position.x,obj.ref.position.x);close(obj.cursor.position.z,obj.ref.position.z);}
   obj.root.traverse(o=>{const g=(o as THREE.Mesh).geometry;if(g){const a=g.getAttribute('position');if(a)for(let i=0;i<a.count;i++)assert(Number.isFinite(a.getX(i)+a.getY(i)+a.getZ(i)));}});
   obj.setMinutes(0);assert.equal(obj.path.geometry.drawRange.count,0);assert(obj.cursor.position.distanceTo(start)<1e-8);
  }finally{disposeObject(obj.root);}
 }
});
test('zero duration, time clamping, and very small latitude are finite and accurate',()=>{
 const r=coriolisSample(DEFAULT_CORIOLIS,0);close(r.x,0);close(r.y,0);close(r.turnDegrees,0);
 close(coriolisSample(DEFAULT_CORIOLIS,999).minutes,CORIOLIS_MAX_MINUTES);
 close(coriolisSample({...DEFAULT_CORIOLIS,latitude:1e-12},120).y,180);
});
