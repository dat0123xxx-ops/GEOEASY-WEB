import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {visibleSceneTarget} from '../features/earthSystems3d/sceneSelection';
import {buildEarthScene} from '../features/earthSystems3d/sceneBuilders';
import {disposeObject} from '../features/earthSystems3d/geometry';
import {createEarthState} from './earthLearningSession';
import geography from '../content/data/earth-geography.json';
import type {EarthGeoData} from '../types/earthSystems';

const ray=new THREE.Raycaster(new THREE.Vector3(0,0,6),new THREE.Vector3(0,0,-1));
test('hidden objects and hidden ancestors cannot capture a click on a visible object',()=>{
  const root=new THREE.Group(),hidden=new THREE.Group(),geometry=new THREE.BoxGeometry(1,1,1),material=new THREE.MeshBasicMaterial();
  hidden.userData.selection='hidden-sphere';hidden.visible=false;
  const front=new THREE.Mesh(geometry,material);front.position.z=2;hidden.add(front);root.add(hidden);
  const back=new THREE.Mesh(geometry,material);back.userData.selection='visible-sphere';root.add(back);root.updateMatrixWorld(true);
  try{
    const hits=ray.intersectObject(root,true);
    assert.equal(hits[0].object,front,'real Three.js raycast includes hidden descendants');
    assert.deepEqual(visibleSceneTarget(hits),{kind:'selection',id:'visible-sphere'});
    back.visible=false;assert.equal(visibleSceneTarget(ray.intersectObject(root,true)),null);
    back.visible=true;front.visible=false;hidden.visible=true;
    assert.deepEqual(visibleSceneTarget(ray.intersectObject(root,true)),{kind:'selection',id:'visible-sphere'});
  }finally{disposeObject(root);}
});

test('the visible globe still occludes selections and boundaries behind its surface',()=>{
  const root=new THREE.Group(),geometry=new THREE.BoxGeometry(1,1,1),material=new THREE.MeshBasicMaterial();
  const front=new THREE.Mesh(geometry,material);front.userData.occluder=true;front.position.z=2;root.add(front);
  const back=new THREE.Mesh(geometry,material);back.userData.boundary='convergent';root.add(back);root.updateMatrixWorld(true);
  try{assert.equal(visibleSceneTarget(ray.intersectObject(root,true)),null);front.visible=false;assert.deepEqual(visibleSceneTarget(ray.intersectObject(root,true)),{kind:'boundary',id:'convergent'});}
  finally{disposeObject(root);}
});

test('all-hidden natural spheres remain unselectable in the real library scene',()=>{
  const scene=buildEarthScene({...createEarthState('spheres'),spheres:[],interaction:''},geography as EarthGeoData,true);
  scene.root.updateMatrixWorld(true);
  try{const hits=ray.intersectObject(scene.root,true);assert(hits.length>0);assert.equal(visibleSceneTarget(hits),null);}
  finally{disposeObject(scene.root);}
});

test('software natural-sphere scene releases every created geometry and material',()=>{
  const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),released=new Set<THREE.BufferGeometry|THREE.Material>();
  const setAttribute=THREE.BufferGeometry.prototype.setAttribute,setValues=THREE.Material.prototype.setValues;
  THREE.BufferGeometry.prototype.setAttribute=function(...args){if(!geometries.has(this)){geometries.add(this);this.addEventListener('dispose',()=>released.add(this));}return setAttribute.apply(this,args);};
  THREE.Material.prototype.setValues=function(...args){if(!materials.has(this)){materials.add(this);this.addEventListener('dispose',()=>released.add(this));}return setValues.apply(this,args);};
  try{
    const scene=buildEarthScene({...createEarthState('spheres'),interaction:''},geography as EarthGeoData,true);
    disposeObject(scene.root);
    assert(geometries.size>10);assert(materials.size>10);
    for(const resource of [...geometries,...materials])assert(released.has(resource),`${resource.type} was created outside scene ownership and never disposed`);
  }finally{THREE.BufferGeometry.prototype.setAttribute=setAttribute;THREE.Material.prototype.setValues=setValues;}
});
