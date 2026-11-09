import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {globePoint,globeArc,boundaryPose} from './earthSystems';
import {createGlobeGeometry,createSectionCap,disposeObject} from '../features/earthSystems3d/geometry';
import {buildEarthScene,EarthSceneState} from '../features/earthSystems3d/sceneBuilders';
import geography from '../content/data/earth-geography.json';
import {EarthGeoData} from '../types/earthSystems';
import {defaultWeatherState} from '../content/atmosphere';

const almost=(actual:number,expected:number)=>assert.ok(Math.abs(actual-expected)<1e-6,`${actual} != ${expected}`);
test('geographic vectors and texture coordinates share cardinal axes and radius',()=>{
  const zero=globePoint(0,0);almost(zero[0],0);almost(zero[1],0);almost(zero[2],2);
  const east=globePoint(90,0);almost(east[0],2);almost(east[2],0);almost(globePoint(0,90)[1],2);
  for(const [lon,lat] of [[-180,-89],[105,20],[-30,-15],[180,90]])almost(Math.hypot(...globePoint(lon,lat)),2);
  assert.throws(()=>globePoint(0,91));assert.throws(()=>globePoint(NaN,0));
  const globe=createGlobeGeometry(2,-180,180,36,18),position=globe.getAttribute('position'),uv=globe.getAttribute('uv');
  for(let i=0;i<position.count;i++){const point=globePoint(uv.getX(i)*360-180,uv.getY(i)*180-90);almost(position.getX(i),point[0]);almost(position.getY(i),point[1]);almost(position.getZ(i),point[2]);}globe.dispose();
});
test('boundary arcs cross the antimeridian without drawing through the planet',()=>{
  const points=globeArc([179,0],[-179,0],2.018);assert.ok(points.length<=4);for(const point of points){almost(Math.hypot(...point),2.018);assert.ok(point[2]<-2);}
  for(const item of geography.boundaries)for(const line of item.lines)for(let i=1;i<line.length;i++)for(const point of globeArc(line[i-1],line[i]))assert.ok(point.every(Number.isFinite));
});
test('cutaway caps stay between their radial boundaries and have finite normals',()=>{
  for(const inner of [0,.385,1.09,1.91]){const cap=createSectionCap(inner,2,50),positions=cap.getAttribute('position'),normals=cap.getAttribute('normal');for(let i=0;i<positions.count;i++){const radius=Math.hypot(positions.getX(i),positions.getY(i),positions.getZ(i));assert.ok(radius>=inner-1e-6&&radius<=2+1e-6);assert.ok([normals.getX(i),normals.getY(i),normals.getZ(i)].every(Number.isFinite));}cap.dispose();}
});
test('contact mechanisms separate, approach and slide without classifying unknown boundaries',()=>{
  const d0=boundaryPose('divergent',0),d1=boundaryPose('divergent',1);assert.ok(d1.leftX<d0.leftX&&d1.rightX>d0.rightX);
  const c0=boundaryPose('convergent',0),c1=boundaryPose('convergent',1);assert.ok(c1.rightX-c1.leftX<c0.rightX-c0.leftX&&c1.depth>c0.depth);
  const t=boundaryPose('transform',1);assert.equal(t.leftZ,-t.rightZ);
  assert.deepEqual(boundaryPose('divergent',2),d1);assert.throws(()=>boundaryPose('other',.5));
});
test('all software fallback scenes build real 3D objects without a browser or a GPU',()=>{
  const base:EarthSceneState={module:'structure',selected:'crust',cutaway:true,peel:0,spheres:['lithosphere','soil','hydrosphere','biosphere','atmosphere'],interaction:'rain',plateView:'globe',boundary:'all',progress:.5,tectonicScenario:'collision',tectonicFeature:'',weather:defaultWeatherState()};
  for(const module of ['structure','spheres','plates'] as const){const scene=buildEarthScene({...base,module},geography as EarthGeoData,true);assert.ok(scene.root.children.length>0);let vertices=0;scene.root.traverse(object=>{const geometry=(object as THREE.Mesh).geometry;if(geometry){const positions=geometry.getAttribute('position');vertices+=positions.count;assert.ok(Array.from(positions.array).every(Number.isFinite));}});assert.ok(vertices>100);disposeObject(scene.root);}
  const core=buildEarthScene({...base,peel:3},geography as EarthGeoData,true);assert.deepEqual(core.labels.map(label=>label.id),['inner-core']);disposeObject(core.root);
  for(const tectonicScenario of ['collision','subduction','divergent','transform'] as const){const scene=buildEarthScene({...base,module:'plates',plateView:'contact',tectonicScenario},geography as EarthGeoData,true);assert.ok(scene.root.children.length>=5);disposeObject(scene.root);}
});
