import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {DEFAULT_OROGRAPHIC,orographicRun,orographicTerrain,ORO_CENTER} from '../features/orographicLearning/orographicModel';
import {airPoint,orographicGround,ORO_LANES,REFERENCE_LANE,weatherZone,FLOW_STREAKS_PER_LANE} from '../features/orographicLearning/orographicFlow';
import {terrainHeight,terrainBounds} from '../features/terrainLearning/terrainGeometry';
import {createOrographicObjects} from '../features/orographicLearning/OrographicScene';
test('curved 3D ridge keeps all nine heights and has varied transverse relief instead of a prism',()=>{
 for(const height of [500,1500,2500] as const){
  const config={...DEFAULT_OROGRAPHIC,height},d=orographicTerrain(config),r=orographicRun(config);
  assert.equal(terrainBounds(d).max,height);
  assert.equal(d.heights.length,31);assert.equal(d.heights[0].length,81);
  for(const s of r.steps)assert.equal(terrainHeight(d,{x:s.x,y:ORO_CENTER}),s.lift);
  assert(terrainHeight(d,{x:2000,y:250})<height*.8);
  assert(terrainHeight(d,{x:250,y:ORO_CENTER})<height/8,'rounder foot');
  assert(terrainHeight(d,{x:1750,y:ORO_CENTER})>height*.875,'rounder crest');
 }
});
test('all wind lanes rise and descend continuously, clear the real mesh and reverse geographic direction',()=>{
 for(const height of [500,1500,2500] as const){
  const c={...DEFAULT_OROGRAPHIC,height},d=orographicTerrain(c);
  for(const wind of ['west-east','east-west'] as const){
   const config={...c,wind},r=orographicRun(config);
   for(const lane of [...ORO_LANES,REFERENCE_LANE]){
    let previous=airPoint(d,config,0,lane);
    for(let i=1;i<=80;i++){
     const t=i/80,p=airPoint(d,config,t,lane),x=p.x*100+2000,y=750-p.z*100;
     assert(wind==='west-east'?p.x>previous.x:p.x<previous.x);
     assert(p.y*100>=terrainHeight(d,{x,y})+lane.clearance-1e-7);
     assert(Math.abs(orographicGround(d,x,y)-terrainHeight(d,{x,y}))<1e-6);
     assert(i<=40?p.y>=previous.y-1e-7:p.y<=previous.y+1e-7);
     previous=p;
    }
   }
   for(const s of r.steps)assert.equal(airPoint(d,config,s.index/8,REFERENCE_LANE).y,s.height/100);
  }
 }
});
test('no ball: stable continuously animated stream ribbons and fixed windward cloud location',()=>{
 const c={...DEFAULT_OROGRAPHIC},d=orographicTerrain(c),m=createOrographicObjects(d,c,0);
 try{
  assert.equal(m.group.getObjectByName('air-parcel'),undefined);
  const trails=m.group.getObjectByName('wind-streaks') as THREE.Mesh,cloud=m.group.getObjectByName('condensation-symbol')!,rain=m.group.getObjectByName('precipitation-symbol') as THREE.LineSegments;
  const buffer=trails.geometry.getAttribute('position');assert.equal(buffer.count,ORO_LANES.length*FLOW_STREAKS_PER_LANE*10*6);
  const before=Array.from(buffer.array),cloudBefore=cloud.children.map(p=>p.position.toArray());
  assert(cloud.visible&&rain.visible);assert(cloudBefore.every(p=>p[0]<=0));
  m.updateMotion(c,6,.1);assert.notDeepEqual(Array.from(buffer.array),before);
  assert.deepEqual(cloud.children.map(p=>p.position.toArray()),cloudBefore);
  assert.equal(trails.geometry.getAttribute('position'),buffer);
  const stopped=Array.from(buffer.array);m.updateMotion(c,6,0);assert.deepEqual(Array.from(buffer.array),stopped);
  m.updateMotion({...c,wind:'east-west'},6,0);assert(cloud.children.every(p=>p.position.x>=0));
  for(const [moisture,precipitation] of [['limited',true],['rich',false]] as const){
   m.updateMotion({...c,moisture,precipitation},0,0);assert.equal(cloud.visible,moisture==='rich');assert.equal(rain.visible,false);
  }
 }finally{m.dispose();}
});
test('weather zone requires valid moisture and uplift, rain needs its separate switch, and lee remains unassessed',()=>{
 for(const height of [500,1500,2500] as const)for(const moisture of ['rich','limited'] as const)for(const precipitation of [true,false])for(const wind of ['west-east','east-west'] as const){
  const config={height,moisture,precipitation,wind},z=weatherZone(config);
  assert.equal(!!z,moisture==='rich'&&height>=1500);
  if(z){assert(z.start>=0&&z.start<z.end&&z.end===.5);assert.equal(z.rain,precipitation);}
  assert(orographicRun(config).steps.slice(5).every(s=>s.cloud===null&&s.rain===null));
 }
});
