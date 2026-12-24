import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createOrographicObjects} from '../features/orographicLearning/OrographicScene';
import {DEFAULT_OROGRAPHIC,orographicTerrain} from '../features/orographicLearning/orographicModel';

test('windward precipitation stays in its zone while rain falls, with stable geometry and no stale culling',()=>{
 for(const wind of ['west-east','east-west'] as const){
  const config={...DEFAULT_OROGRAPHIC,wind},objects=createOrographicObjects(orographicTerrain(config),config,3);
  try{
   const rain=objects.group.getObjectByName('precipitation-symbol') as THREE.LineSegments;
   const geometry=rain.geometry,positions=geometry.getAttribute('position') as THREE.BufferAttribute;
   assert.equal(rain.visible,true);assert.equal(positions.usage,THREE.DynamicDrawUsage);
   geometry.computeBoundingSphere();assert(geometry.boundingSphere);
   const firstPositions=Array.from(positions.array);
   objects.updateMotion(config,4,.2);
   assert.equal(rain.geometry,geometry);assert.equal(geometry.getAttribute('position'),positions);
   assert.equal(rain.visible,true);assert.notDeepEqual(Array.from(positions.array),firstPositions);
   for(let i=0;i<positions.count;i++)assert(wind==='west-east'?positions.getX(i)<=0:positions.getX(i)>=0,'rain stays on the windward half');
   assert.equal(rain.frustumCulled,false,'moving vertices must not use the first phase cached sphere for culling');
   objects.updateMotion({...config,precipitation:false},4,0);assert.equal(rain.visible,false);
   objects.updateMotion(config,5,0);assert.equal(rain.visible,true,'a steady windward rain zone does not disappear when the reference marker descends');
  }finally{objects.dispose();}
 }
});
