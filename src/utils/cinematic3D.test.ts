import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {applyEarthAtlas,atmosphereRim,cloudPuffs,naturalMaterial,prepareEarthAtlas} from '../features/modelMotion/cinematicMaterials';
import {disposeObject} from '../features/earthSystems3d/geometry';
import {createSolarObjects} from '../features/solarLearning/solarSceneObjects';
import {createTerrainObjects} from '../features/terrainLearning/terrainSceneObjects';
import {TERRAIN_DATASETS,terrainBounds,terrainTriangles} from '../features/terrainLearning/terrainGeometry';

test('cinematic shaders use local color grain only, with distinct program cache keys',()=>{
 const rock=naturalMaterial(0x887766,'rock'),water=naturalMaterial(0x2277aa,'water');
 try{
  assert.notEqual(rock.customProgramCacheKey(),water.customProgramCacheKey());
  for(const material of [rock,water]){
   const shader={vertexShader:'#include <common>\n#include <begin_vertex>',fragmentShader:'#include <common>\n#include <color_fragment>'};
   material.onBeforeCompile(shader as any,{} as any);
   assert.match(shader.vertexShader,/geLocal = position/);
   assert.doesNotMatch(shader.vertexShader,/transformed\s*[+*=]/);
   assert.match(shader.fragmentShader,/diffuseColor.rgb \*=/);
  }
 }finally{rock.dispose();water.dispose();}
});
test('original Earth image is compact and texture clones are owned by each scene, not shared across disposal',()=>{
 const bytes=fs.readFileSync(new URL('../../public/assets/geoeasy/3d/earth-surface.webp',import.meta.url));
 assert.equal(bytes.subarray(8,12).toString(),'WEBP');assert(bytes.length<500_000);
 const source=prepareEarthAtlas(new THREE.Texture()),a=createSolarObjects(),b=createSolarObjects();
 let sourceDisposals=0;source.addEventListener('dispose',()=>sourceDisposals++);
 const planet=(group:THREE.Object3D)=>{let result:THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>|undefined;group.traverse(o=>{if(o.userData.earthAtlasSurface)result=o as typeof result;});return result!;};
 try{
  const m=planet(a.group),before=Array.from(m.geometry.getAttribute('position').array);
  applyEarthAtlas(a.group,source);applyEarthAtlas(b.group,source);
  const texture=m.material.map!;assert(texture!==source&&texture!==planet(b.group).material.map);
  assert.deepEqual(Array.from(m.geometry.getAttribute('position').array),before);assert.equal(texture.colorSpace,THREE.SRGBColorSpace);
  applyEarthAtlas(a.group,source);assert.equal(m.material.map,texture);
 }finally{a.dispose();b.dispose();}
 assert.equal(sourceDisposals,0);source.dispose();assert.equal(sourceDisposals,1);
});
test('the solid terrain block preserves each source height and closes exactly at the datum',()=>{
 for(const data of TERRAIN_DATASETS){
  const model=createTerrainObjects(data,[],[]),bounds=terrainBounds(data);
  try{
   const positions=model.surface.geometry.getAttribute('position');
   assert.equal(positions.count,terrainTriangles(data).length*3);
   const expected=terrainTriangles(data).flatMap(t=>t.map(p=>p.height/100));
   for(let i=0;i<positions.count;i++)assert(Math.abs(positions.getY(i)-expected[i])<1e-5);
   const side=model.group.getObjectByName('illustrative-terrain-block-sides') as THREE.Mesh;
   const base=model.group.getObjectByName('illustrative-zero-datum') as THREE.Mesh;
   assert(side&&base);side.geometry.computeBoundingBox();const box=side.geometry.boundingBox!;
   assert.equal(box.min.y,0);assert(Math.abs(box.max.x-bounds.width/200)<1e-5);assert(Math.abs(box.max.z-bounds.depth/200)<1e-5);
  }finally{model.dispose();}
 }
});
test('optical rims never intercept raycasts and cloud puffs use bounded shared resources',()=>{
 const rim=atmosphereRim(2),cloud=cloudPuffs();
 try{
  const hits:THREE.Intersection[]=[];rim.raycast(new THREE.Raycaster(new THREE.Vector3(0,0,5),new THREE.Vector3(0,0,-1)),hits);
  assert.equal(hits.length,0);assert.equal(cloud.children.length,8);
  const meshes=cloud.children as THREE.Mesh[];assert.equal(new Set(meshes.map(m=>m.geometry)).size,1);assert.equal(new Set(meshes.map(m=>m.material)).size,1);
 }finally{disposeObject(rim);disposeObject(cloud);}
});
