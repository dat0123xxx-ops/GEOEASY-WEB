import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createOrographicObjects} from '../features/orographicLearning/OrographicScene';
import {DEFAULT_OROGRAPHIC,orographicTerrain,orographicRun} from '../features/orographicLearning/orographicModel';

test('clouds are anchored to the windward samples while directional traces and rain move; controls keep the underlying model',()=>{
 const config={...DEFAULT_OROGRAPHIC},objects=createOrographicObjects(orographicTerrain(config),config,0);
 try{
  const cloud=objects.group.getObjectByName('condensation-symbol') as THREE.Group;
  const rain=objects.group.getObjectByName('precipitation-symbol') as THREE.LineSegments;
  const flow=objects.group.getObjectByName('wind-streamlines') as THREE.Group;
  const arrows=flow.getObjectByName('wind-direction-tracers') as THREE.LineSegments;
  const marker=objects.group.getObjectByName('observation-point')!;
  const positions=rain.geometry.getAttribute('position') as THREE.BufferAttribute;
  const arrowPositions=arrows.geometry.getAttribute('position') as THREE.BufferAttribute;
  assert.equal(objects.group.getObjectByName('air-parcel'),undefined);
  assert.equal(cloud.children.filter(p=>p.visible).length,2);
  const clouds=cloud.children.filter(p=>p.visible).map(p=>p.position.clone());
  const oldDrops=Array.from(positions.array),oldArrows=Array.from(arrowPositions.array);
  for(const phase of [0,1,2,3,4,5,6,7,8]){
   objects.updateMotion(config,phase,0);
   const s=orographicRun(config).steps[phase];
   assert.equal(marker.position.x,(s.x-2000)/100);
   assert.equal(marker.position.y,s.height/100);
   assert.deepEqual(cloud.children.filter(p=>p.visible).map(p=>p.position),clouds);
   assert.equal(rain.visible,true,'rain zone is spatial, not prediction at the current table point');
  }
  assert.notDeepEqual(Array.from(arrowPositions.array),oldArrows);
  assert.notDeepEqual(Array.from(positions.array),oldDrops);
  assert.equal(rain.frustumCulled,false);
  assert.equal(positions.usage,THREE.DynamicDrawUsage);
  for(const wind of ['west-east','east-west'] as const)for(const height of [500,1500,2500] as const)for(const moisture of ['rich','limited'] as const){
   const c={...config,wind,height,moisture};objects.updateMotion(c,3.4,0);
   const r=orographicRun(c),dir=wind==='west-east'?1:-1;
   assert.equal(cloud.visible,r.cloudSteps>0);
   assert.equal(rain.visible,r.rainSteps>0);
   assert.equal(cloud.children.filter(p=>p.visible).length,r.cloudSteps);
   for(const p of cloud.children.filter(p=>p.visible))assert(p.position.x*dir<=0);
   for(const obj of flow.children.filter(o=>o!==arrows) as THREE.Line[]){
    const attr=obj.geometry.getAttribute('position');
    for(let i=0;i<attr.count;i++){
     const x=attr.getX(i),floor=height/100*Math.max(0,1-Math.abs(x)/20);
     assert(attr.getY(i)>floor);
    }
   }
   for(let i=0;i<arrowPositions.count;i+=6)assert((arrowPositions.getX(i+1)-arrowPositions.getX(i))*dir>=0);
   assert.equal(rain.geometry.drawRange.count,r.cloudSteps*9*2);
  }
  objects.updateMotion({...config,precipitation:false},4,0);
  assert.equal(cloud.visible,true);assert.equal(rain.visible,false);
 }finally{objects.dispose();}
});
