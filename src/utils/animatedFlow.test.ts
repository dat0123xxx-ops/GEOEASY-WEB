import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {directionalFlow,straightLane} from '../features/modelMotion/directionalFlow';
import {createSolarObjects} from '../features/solarLearning/solarSceneObjects';
import {DEFAULT_SOLAR_CONFIG} from '../features/solarLearning/solarGeometry';
import {createCoriolisObjects} from '../features/coriolisLearning/CoriolisScene';
import {DEFAULT_CORIOLIS} from '../features/coriolisLearning/coriolisModel';
import {EarthGrid} from '../features/earth3d/EarthGrid';
import {DEFAULT_CALIBRATION_CONFIG} from '../features/earth3d/geoCoordinates';
import {buildEarthScene} from '../features/earthSystems3d/sceneBuilders';
import {disposeObject} from '../features/earthSystems3d/geometry';
import {createEarthState} from './earthLearningSession';
import {MONSOON_REGIONS} from '../content/atmosphere';
import geography from '../content/data/earth-geography.json';
import type {EarthGeoData} from '../types/earthSystems';

const data = geography as EarthGeoData;
const getMesh = (root:THREE.Object3D,name:string) => {
  const mesh = root.getObjectByName(name);
  assert.ok(mesh instanceof THREE.Mesh,name);
  return mesh;
};

test('looping streaks reuse buffers and never bridge the inlet and outlet or steal a click',()=>{
  for(const software of [true,false]){
    const {mesh,setPhase} = directionalFlow([straightLane(new THREE.Vector3(),new THREE.Vector3(10,0,0))],
      {name:'check',color:'blue',radius:.1,tail:.2,software});
    const position = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const array = position.array;
    for(const phase of [.9,.999,1,1.02,.4]){
      setPhase(phase);
      const version = position.version;
      setPhase(phase);
      assert.equal(position.version,version);
      assert.equal(position.array,array);
      assert.ok(array.every(Number.isFinite));
      const head = 10*(phase%1);
      for(let i=0;i<position.count;i++)assert.ok(position.getX(i)>=Math.max(0,head-2)-.0001 && position.getX(i)<=head+.0001);
    }
    assert.deepEqual(new THREE.Raycaster(new THREE.Vector3(3,0,1),new THREE.Vector3(0,0,-1)).intersectObject(mesh),[]);
    disposeObject(mesh);
  }
});

test('month changes reuse the globe, change ITCZ latitude and keep pressure labels paired with visible routes',()=>{
  for(const {id} of MONSOON_REGIONS)for(const software of [true,false]){
    const state = createEarthState('atmosphere','monsoon');
    state.weather.region=id;
    const scene = buildEarthScene(state,data,software);
    const globe = scene.root.children[0];
    const convergence = scene.labels.find(l=>l.id==='itcz')!;
    const january = convergence.point.y;
    for(const season of [0,.5,1,0]){
      scene.advance!({...state,weather:{...state.weather,season},progress:.39});
      assert.equal(scene.root.children[0],globe);
      if(season===1)assert.ok(convergence.point.y>january);
      if(season===0)assert.equal(convergence.point.y,january);
      for(const month of [1,7]){
        const group=scene.root.getObjectByName('monsoon-'+month)!;
        assert.equal(group.visible,month===1?season!==1:season!==0);
        for(const kind of ['low','high'])assert.equal(scene.labels.find(l=>l.id===month+'-'+kind)!.visible,group.visible);
        const air=getMesh(group,'air-parcel');
        if(group.visible){
          assert.ok(air.position.length()>2);
          assert.equal(air.material.opacity,season===.5?.5:1);
        }
      }
    }
    disposeObject(scene.root);
  }
});

test('all four sphere interactions animate a process while holding the viewpoint',()=>{
  for(const interaction of ['rain','evaporation','infiltration','roots'] as const){
    const scene=buildEarthScene({...createEarthState('spheres'),interaction},data,true);
    const position=getMesh(scene.root,'sphere-'+interaction).geometry.attributes.position;
    const before=position.array.slice();
    assert.equal(scene.holdView,true);
    scene.animate!(.1);
    assert.notDeepEqual(position.array,before);
    assert.ok(position.array.every(Number.isFinite));
    disposeObject(scene.root);
  }
});

test('sunlight travels toward the illuminated side and remains outside Earth through the year',()=>{
  const solar=createSolarObjects();
  const rays=getMesh(solar.group,'parallel-sunlight');
  const position=rays.geometry.attributes.position;
  for(const orbitDeg of [0,90,180,270,333])for(const solarHour of [0,5.5,10,15,20]){
    solar.update({...DEFAULT_SOLAR_CONFIG,orbitDeg,solarHour});
    const axis=solar.earth.position.clone().normalize();
    for(let i=0;i<position.count;i++){
      const p=new THREE.Vector3().fromBufferAttribute(position,i).applyMatrix4(rays.matrixWorld);
      assert.ok(p.dot(axis)>0 && p.dot(axis)<4);
      assert.ok(p.distanceTo(solar.earth.position)>.7);
    }
  }
  solar.dispose();
});

test('Coriolis wake stops at the cursor and disappears on reset even at zero deflection',()=>{
  for(const latitude of [-45,0,45]){
    const m=createCoriolisObjects({...DEFAULT_CORIOLIS,latitude});
    const wake=getMesh(m.root,'coriolis-wake');
    for(const minute of [1,37.2,120,0]){
      m.setMinutes(minute);
      assert.equal(wake.visible,minute>0);
      assert.equal(m.force.visible,latitude!==0);
      const pos=wake.geometry.attributes.position;
      const head=new THREE.Vector3().fromBufferAttribute(pos,pos.count-1);
      assert.ok(Math.hypot(head.x-m.cursor.position.x,head.z-m.cursor.position.z)<.001);
    }
    disposeObject(m.root);
  }
});

test('equatorial rotation cue remains idle when stopped or hidden and is disposed with grid',()=>{
  const grid=new EarthGrid(DEFAULT_CALIBRATION_CONFIG);
  const cue=getMesh(grid.group,'equatorial-rotation');
  const position=cue.geometry.attributes.position;
  assert.equal(cue.visible,false);
  grid.showRotation(true,.1);
  assert.equal(cue.visible,true);
  const version=position.version;
  grid.showRotation(false,.1);
  assert.equal(cue.visible,false);
  grid.setVisible(false);
  grid.showRotation(true,.1);
  assert.equal(position.version,version);
  let disposed=false;
  cue.geometry.addEventListener('dispose',()=>{disposed=true;});
  grid.dispose();
  assert.ok(disposed);
});
