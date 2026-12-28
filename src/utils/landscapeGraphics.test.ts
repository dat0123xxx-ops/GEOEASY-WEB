import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {CanvasScene} from '../features/modelMotion/CanvasScene';
import {createTerrainObjects} from '../features/terrainLearning/terrainSceneObjects';
import {TERRAIN_DATASETS} from '../features/terrainLearning/terrainGeometry';
import {createOrographicObjects} from '../features/orographicLearning/OrographicScene';
import {orographicTerrain,DEFAULT_OROGRAPHIC} from '../features/orographicLearning/orographicModel';
import {createWaterObjects} from '../features/waterLearning/WaterScene';
import {WATERSHED_TERRAIN} from '../features/waterLearning/waterModel';
import {createSolarObjects} from '../features/solarLearning/solarSceneObjects';
import {DEFAULT_SOLAR_CONFIG} from '../features/solarLearning/solarGeometry';
import {createCoriolisObjects} from '../features/coriolisLearning/CoriolisScene';
import {DEFAULT_CORIOLIS} from '../features/coriolisLearning/coriolisModel';
import {buildEarthScene} from '../features/earthSystems3d/sceneBuilders';
import {createGlobeGeometry,disposeObject} from '../features/earthSystems3d/geometry';
import {createEarthState} from './earthLearningSession';
import geography from '../content/data/earth-geography.json';
import type {EarthGeoData} from '../types/earthSystems';

function fixture(){
 let last:ImageData;
 const ctx={
  createImageData(width:number,height:number){return {width,height,data:new Uint8ClampedArray(width*height*4)};},
  putImageData(image:ImageData){last=image;},
 };
 const canvas={setAttribute(){},style:{},width:0,height:0,getContext:()=>ctx};
 const renderer=new CanvasScene(canvas as unknown as HTMLCanvasElement);
 renderer.setSize(240,180,false);
 const camera=new THREE.PerspectiveCamera(42,4/3,.1,150);
 const scene=new THREE.Scene();
 function draw(){
  renderer.render(scene,camera);
  return last.data.slice();
 }
 return {canvas,renderer,camera,scene,draw};
}
test('CPU mode resolves overlapping geometry, hidden groups, camera movement and a bounded backing store',()=>{
 const {canvas,scene,camera,draw,renderer}=fixture();
 try{
  const disk=new THREE.PlaneGeometry(2,2);
  const red=new THREE.Mesh(disk,new THREE.MeshBasicMaterial({color:0xff0000}));
  const blue=new THREE.Mesh(disk,new THREE.MeshBasicMaterial({color:0x0000ff}));
  const group=new THREE.Group();group.add(red);scene.add(group,blue);
  red.position.z=.5;camera.position.z=4;const center=(90*240+120)*4;
  assert.deepEqual([...draw().slice(center,center+4)],[255,0,0,255]);
  group.visible=false;
  assert.deepEqual([...draw().slice(center,center+4)],[0,0,255,255]);
  camera.position.x=5;
  assert.equal(draw()[center+3],0);
  renderer.setPixelRatio(4);renderer.setSize(3200,2000);
  assert(canvas.width*canvas.height<=480000);
 }finally{disposeObject(scene);renderer.dispose();}
 assert.equal(canvas.width,0);
});
test('Earth cuts, plates, weather, biosphere and model surfaces remain visible without WebGL',()=>{
 const {scene,renderer,camera,draw}=fixture();
 const check=(root:THREE.Group,description:string)=>{
  scene.add(root);
  const box=new THREE.Box3().setFromObject(root),center=box.getCenter(new THREE.Vector3());
  camera.position.copy(center).add(new THREE.Vector3(-.2,.48,1).setLength(box.getSize(new THREE.Vector3()).length()*1.25));
  camera.lookAt(center);
  const bytes=draw(),colors=new Set<number>();let pixels=0;
  for(let i=0;i<bytes.length;i+=4)if(bytes[i+3]){pixels++;colors.add(bytes[i]*65536+bytes[i+1]*256+bytes[i+2]);}
  assert(pixels>275,description+' must draw a solid surface');
  assert(colors.size>18,description+' must show shading');
  scene.remove(root);disposeObject(root);
 };
 try{
  for(const key of ['structure','plates','spheres','atmosphere'] as const){
   const state=createEarthState(key);
   check(buildEarthScene(state,geography as EarthGeoData,true).root,key);
   if(key==='plates')check(buildEarthScene({...state,plateView:'contact',progress:.65},geography as EarthGeoData,true).root,'plate contact');
  }
  check(createTerrainObjects(TERRAIN_DATASETS[0],[],[]).group,'terrain');
  check(createWaterObjects(WATERSHED_TERRAIN,'east',true).group,'watershed');
  check(createOrographicObjects(orographicTerrain(DEFAULT_OROGRAPHIC),DEFAULT_OROGRAPHIC,1).group,'wind');
  check(createCoriolisObjects(DEFAULT_CORIOLIS).root,'Coriolis');
  const solar=createSolarObjects();solar.update(DEFAULT_SOLAR_CONFIG);check(solar.group,'solar');
  const globe=new THREE.Group();globe.add(new THREE.Mesh(createGlobeGeometry(1),new THREE.MeshStandardMaterial({color:0x2876aa})));
  check(globe,'globe');
 }finally{renderer.dispose();}
});
test('windward guides change sides with the wind and stay attached while the flow moves',()=>{
 const air=createOrographicObjects(orographicTerrain(DEFAULT_OROGRAPHIC),DEFAULT_OROGRAPHIC,0);
 try{
  const [up,down]=air.group.userData.sceneNotes;
  assert(up.anchor.x<0&&down.anchor.x>0);const initial=up.anchor.clone();
  air.updateMotion(DEFAULT_OROGRAPHIC,5,.28);assert(up.anchor.equals(initial));
  air.updateMotion({...DEFAULT_OROGRAPHIC,wind:'east-west'},5,0);
  assert(up.anchor.x>0&&down.anchor.x<0);
  assert.equal(up.text,'Đón gió');assert.equal(down.text,'Khuất gió');
 }finally{air.dispose();}
});
test('both outlet annotations point to the correct channel and selection does not change elevation',()=>{
 const a=createWaterObjects(WATERSHED_TERRAIN,'west',true),b=createWaterObjects(WATERSHED_TERRAIN,'east',true);
 try{
  assert.equal(a.group.userData.sceneNotes[1].anchor.x,-1.5);assert.equal(b.group.userData.sceneNotes[1].anchor.x,1.5);
  assert.deepEqual(a.surface.geometry.getAttribute('position').array,b.surface.geometry.getAttribute('position').array);
  assert.notDeepEqual(a.surface.geometry.getAttribute('color').array,b.surface.geometry.getAttribute('color').array);
 }finally{a.dispose();b.dispose();}
});
