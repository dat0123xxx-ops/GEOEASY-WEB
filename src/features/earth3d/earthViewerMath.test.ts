import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { DEFAULT_CALIBRATION_CONFIG,latLonToLocalPosition,geoToEarthMeshLocal } from './geoCoordinates';
import { createGlobeFrameScheduler,globeFitDistance,globeKeyboardRotation,globeNavigationQuaternion,globePixelRatio,globeZoomDistance } from './earthViewerMath';

test('root coordinates agree with original GLB transforms without self-referential roundtripping',()=>{
  const bytes=readFileSync(new URL('../../../public/assets/geoeasy/earth.glb',import.meta.url));
  const json=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString());
  const matrix=new THREE.Matrix4();for(const node of json.nodes)if(node.matrix)matrix.multiply(new THREE.Matrix4().fromArray(node.matrix));
  for(const [lat,lon] of [[0,0],[21.0285,105.8542],[51.5074,-0.1278],[40.7128,-74.006],[-33.8688,151.2093],[90,0],[-90,0]]) {
    const actual=geoToEarthMeshLocal(lat,lon,0).applyMatrix4(matrix).multiplyScalar(2.5/100);
    assert.ok(actual.distanceTo(latLonToLocalPosition(lat,lon))<1e-5);
  }
  assert.equal(DEFAULT_CALIBRATION_CONFIG.status,'unverified');
});

test('sphere fitting stays in both frustum dimensions in portrait and landscape',()=>{
  for(const aspect of [0.45,0.6,1,1.6,3]) {
    const camera=new THREE.PerspectiveCamera(45,aspect,.1,1000);
    camera.position.set(0,0,globeFitDistance(2.5,aspect,45));camera.lookAt(0,0,0);camera.updateMatrixWorld(true);
    for(let lat=-90;lat<=90;lat+=15)for(let lon=-180;lon<=180;lon+=15) {
      const p=latLonToLocalPosition(lat,lon).project(camera);assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1);
    }
  }
});

test('navigation faces the current camera and keeps projected north upright',()=>{
  for(const [lat,lon] of [[21,106],[-34,151],[0,0],[51,0]])for(const view of [new THREE.Vector3(3,2,4),new THREE.Vector3(-2,-1,5)]) {
    const point=latLonToLocalPosition(lat,lon).normalize(),q=globeNavigationQuaternion(point,view),direction=view.clone().normalize();
    assert.ok(point.clone().applyQuaternion(q).dot(direction)>1-1e-10);
    const north=new THREE.Vector3(0,1,0).applyQuaternion(q);north.addScaledVector(direction,-north.dot(direction)).normalize();
    const up=new THREE.Vector3(0,1,0).addScaledVector(direction,-direction.y).normalize();assert.ok(north.dot(up)>1-1e-10);
  }
  for(const lat of [-90,90])assert.ok(globeNavigationQuaternion(latLonToLocalPosition(lat,0),new THREE.Vector3(0,1,0)).toArray().every(Number.isFinite));
});

test('zoom respects bounds and the render buffer stays under its pixel budget',()=>{
  assert.equal(globeZoomDistance(3.2,true,3.2,15),3.2);assert.equal(globeZoomDistance(15,false,3.2,15),15);
  assert.ok(globeZoomDistance(10,true,3.2,15)<10&&globeZoomDistance(10,false,3.2,15)>10);
  for(const [w,h,dpr] of [[375,640,3],[1920,1080,2],[3840,2160,3]]) {const ratio=globePixelRatio(w,h,dpr);assert.ok(ratio<=1.5&&w*h*ratio**2<=2_000_000+1e-8);}
});

test('frame requests coalesce and stop while idle, hidden or disposed',()=>{
  let next=0,draws=0,continuous=false;const pending=new Map<number,(time:number)=>void>();
  const scheduler=createGlobeFrameScheduler(()=>{draws++;return continuous;},{request:cb=>{pending.set(++next,cb);return next;},cancel:id=>pending.delete(id)});
  const tick=()=>{const [id,cb]=pending.entries().next().value!;pending.delete(id);cb(1000);};
  scheduler.invalidate();scheduler.invalidate();assert.equal(pending.size,1);tick();assert.equal(draws,1);assert.equal(pending.size,0);
  continuous=true;scheduler.invalidate();tick();assert.equal(pending.size,1);scheduler.setActive(false);assert.equal(pending.size,0);
  scheduler.invalidate();assert.equal(pending.size,0);scheduler.setActive(true);assert.equal(pending.size,1);scheduler.dispose();assert.equal(pending.size,0);scheduler.invalidate();assert.equal(pending.size,0);
});

test('arrow rotation follows screen directions after orbiting the camera and preserves the original quaternion',()=>{
  for(const euler of [new THREE.Euler(),new THREE.Euler(.42,1.2,-.3),new THREE.Euler(-.7,-1.8,.1)]){
    const camera=new THREE.Quaternion().setFromEuler(euler),initial=new THREE.Quaternion().setFromEuler(new THREE.Euler(.2,.8,-.1));
    const before=initial.clone();
    const front=new THREE.Vector3(0,0,1).applyQuaternion(camera);
    const local=front.clone().applyQuaternion(initial.clone().invert());
    for(const [key,axis,sign] of [['ArrowRight','x',1],['ArrowLeft','x',-1],['ArrowUp','y',1],['ArrowDown','y',-1]] as const){
      const result=globeKeyboardRotation(initial,key,camera)!;
      const screen=local.clone().applyQuaternion(result).applyQuaternion(camera.clone().invert());
      assert.ok(screen[axis]*sign>0.08);assert.ok(Math.abs(result.length()-1)<1e-12);
    }
    assert.ok(initial.angleTo(before)<1e-7);
    let restored=initial.clone();
    for(const key of ['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'])restored=globeKeyboardRotation(restored,key,camera)!;
    assert.ok(restored.angleTo(initial)<1e-7);
    assert.equal(globeKeyboardRotation(initial,'Tab',camera),null);
    assert.equal(globeKeyboardRotation(initial,'Escape',camera),null);
  }
});
