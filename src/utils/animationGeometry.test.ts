import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {createEarthState} from './earthLearningSession';
import {buildTectonicScene} from '../features/earthSystems3d/tectonicScenes';
import {buildWeatherScene} from '../features/earthSystems3d/weatherScenes';
import {disposeObject} from '../features/earthSystems3d/geometry';
import {createWaterObjects} from '../features/waterLearning/WaterScene';
import {WATERSHED_TERRAIN} from '../features/waterLearning/waterModel';
import {createOrographicObjects} from '../features/orographicLearning/OrographicScene';
import {DEFAULT_OROGRAPHIC,orographicTerrain} from '../features/orographicLearning/orographicModel';
import geography from '../content/data/earth-geography.json';
import type {EarthGeoData,TectonicScenarioId} from '../types/earthSystems';

function vertices(root:THREE.Group){const out:number[]=[];root.updateMatrixWorld(true);root.traverse(o=>{if(!o.visible||!o.parent?.visible)return;const mesh=o as THREE.Mesh;if(!mesh.geometry)return;const positions=mesh.geometry.getAttribute('position');if(!positions)return;for(let i=0;i<positions.count;i++){const p=new THREE.Vector3().fromBufferAttribute(positions as THREE.BufferAttribute,i).applyMatrix4(mesh.matrixWorld);out.push(p.x,p.y,p.z);}});return out;}
test('tectonic incremental poses match a fresh scientific build while retaining mesh/material objects within a stage',()=>{
 for(const id of ['collision','subduction','divergent','transform'] as TectonicScenarioId[]){
  const from=id==='subduction'?.6:.1,to=id==='subduction'?.8:.2,base={...createEarthState('plates',id),tectonicScenario:id,plateView:'contact' as const},a=buildTectonicScene({...base,progress:from},true),b=buildTectonicScene({...base,progress:to},true),original=a.root.children.slice();
  try{assert(a.advance);a.advance({...base,progress:to});assert.deepEqual(a.root.children,original);const actual=vertices(a.root),expected=vertices(b.root);assert.equal(actual.length,expected.length,id);for(let i=0;i<actual.length;i++)assert(Math.abs(actual[i]-expected[i])<2e-5,`${id} vertex${i}: ${actual[i]} !=${expected[i]}`);for(const label of a.labels){const match=b.labels.find(l=>l.id===label.id)!;assert(label.point.distanceTo(match.point)<1e-7);}}
  finally{disposeObject(a.root);disposeObject(b.root);}
 }
});
test('formation reuses a fixed particle pool and column geometry without changing thermal counts or shape',()=>{
 const base=createEarthState('atmosphere','formation'),a=buildWeatherScene({...base,progress:.3},geography as EarthGeoData,true),b=buildWeatherScene({...base,progress:.4},geography as EarthGeoData,true),original=a.root.children.slice();
 try{a.advance!({...base,progress:.4});assert.deepEqual(a.root.children,original);const actual=vertices(a.root),expected=vertices(b.root);assert.equal(actual.length,expected.length);for(let i=0;i<actual.length;i++)assert(Math.abs(actual[i]-expected[i])<1e-6);}
 finally{disposeObject(a.root);disposeObject(b.root);}
});
test('rain/flow/air updates preserve scene geometry and materials, and dry/unknown weather states hide the appropriate symbols',()=>{
 const water=createWaterObjects(WATERSHED_TERRAIN,'west',true),c={...DEFAULT_OROGRAPHIC},air=createOrographicObjects(orographicTerrain(c),c,4);
 try{for(const model of [water,air]){const original=model.group.children.slice(),surface=Array.from(model.surface.geometry.getAttribute('position').array);if('updateMotion' in model&&model===water){for(let i=0;i<60;i++)water.updateMotion(i<30,true,1/30);assert.equal(water.group.getObjectByName('symbolic-rain')?.visible,false);}else{for(let i=0;i<60;i++)air.updateMotion(c,4+i/20,1/30);assert.equal(air.group.getObjectByName('condensation-symbol')?.visible,false);assert.equal(air.group.getObjectByName('precipitation-symbol')?.visible,false);air.updateMotion({...c,precipitation:false},3,0);assert.equal(air.group.getObjectByName('condensation-symbol')?.visible,true);assert.equal(air.group.getObjectByName('precipitation-symbol')?.visible,false);}assert.deepEqual(model.group.children,original);assert.deepEqual(Array.from(model.surface.geometry.getAttribute('position').array),surface);}}
 finally{water.dispose();air.dispose();}
});
test('Blender normal detail is a small RGB256px asset and never changes terrain vertex data',()=>{
 const png=readFileSync(new URL('../../public/assets/geoeasy/terrain-detail-normal.png',import.meta.url));assert.equal(png.subarray(1,4).toString(),'PNG');assert.equal(png.readUInt32BE(16),256);assert.equal(png.readUInt32BE(20),256);assert(png.length<70000);assert.equal(png[24],8);assert.equal(png[25],2);
 const objects=createWaterObjects(WATERSHED_TERRAIN,'west',false);try{assert.equal(objects.surface.material.roughness,.88);assert.equal(objects.surface.material.metalness,0);assert.equal(objects.surface.geometry.getAttribute('uv').count,objects.surface.geometry.getAttribute('position').count);}finally{objects.dispose();}
});
