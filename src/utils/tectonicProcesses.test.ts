import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {TECTONIC_SCENARIOS} from '../content/tectonicProcesses';
import {EARTH_SYSTEM_SOURCES,getEarthModulesForLesson} from '../content/earthSystems';
import {collisionSection,tectonicFrame,tectonicStage} from './tectonicProcesses';
import {createEarthState,readEarthSession,saveEarthSession,sanitizeEarthState} from './earthLearningSession';
import {buildTectonicScene,layeredVolume} from '../features/earthSystems3d/tectonicScenes';
import {disposeObject} from '../features/earthSystems3d/geometry';

test('four sourced mechanisms distinguish mountain collision, subduction, spreading and strike slip',()=>{
  assert.deepEqual(TECTONIC_SCENARIOS.map(item=>item.id),['collision','subduction','divergent','transform']);
  assert.deepEqual(TECTONIC_SCENARIOS.map(item=>item.boundary),['convergent','convergent','divergent','transform']);
  for(const scenario of TECTONIC_SCENARIOS){
    assert.equal(scenario.reviewStatus,'in_review');assert.equal(scenario.stages.length,4);assert.equal(scenario.question.options.length,4);
    assert.ok(scenario.question.answer>=0&&scenario.question.answer<4);assert.equal(new Set(scenario.features.map(item=>item.id)).size,3);
    assert.ok(scenario.sourceIds.length>=2);for(const sourceId of scenario.sourceIds)assert.ok(EARTH_SYSTEM_SOURCES.some(source=>source.id===sourceId));
  }
});
test('collision starts flat, then shortens, folds, uplifts and thickens the crust',()=>{
  const initial=tectonicFrame('collision',0),final=tectonicFrame('collision',1);assert.ok(final.halfWidth<initial.halfWidth);
  const start=collisionSection(0,0,0),end=collisionSection(0,0,1);assert.ok(end.top>start.top&&end.bottom<start.bottom);
  const profile=Array.from({length:101},(_,i)=>collisionSection(i/50-1,0,1));
  let peaks=0;
  for(let i=0;i<profile.length;i++){
    const u=i/50-1,flat=collisionSection(u,0,0);assert.equal(flat.top,.18);assert.equal(flat.bottom,-.36);
    if(i>0&&i<profile.length-1&&profile[i].top>profile[i-1].top&&profile[i].top>profile[i+1].top)peaks++;
    for(const p of [0,.25,.5,.75,1]){const section=collisionSection(u,0,p);assert.ok(Object.values(section).every(Number.isFinite));assert.ok(section.top>section.bottom);}
  }
  assert.ok(peaks>=3,'The rising surface contains multiple real folds rather than a rigid cone');
});
test('spreading widens, subduction deepens, and locked transform blocks release only in the later stage',()=>{
  assert.ok(tectonicFrame('divergent',1).gapHalf>tectonicFrame('divergent',0).gapHalf);
  assert.ok(tectonicFrame('subduction',1).slabDepth>tectonicFrame('subduction',0).slabDepth);
  assert.equal(tectonicFrame('transform',.49).leftZ,0);assert.equal(tectonicFrame('transform',.49).release,false);
  const slipped=tectonicFrame('transform',1);assert.ok(slipped.leftZ>0);assert.equal(slipped.leftZ,-slipped.rightZ);assert.equal(slipped.release,true);
  assert.deepEqual(tectonicFrame('collision',Infinity),tectonicFrame('collision',0));assert.deepEqual(tectonicFrame('divergent',2),tectonicFrame('divergent',1));
  assert.deepEqual([0,1/3,2/3,1].map(tectonicStage),[0,1,2,3]);
});
test('folded rock volumes are closed indexed geometry with finite positions and normals',()=>{
  const geometry=layeredVolume(4,2,(u,z)=>collisionSection(u,z,1).top,(u,z)=>collisionSection(u,z,1).bottom,20,4);
  const positions=geometry.getAttribute('position'),normal=geometry.getAttribute('normal'),index=geometry.getIndex()!,edges=new Map<string,number>();
  assert.ok(Array.from(positions.array).every(Number.isFinite));assert.ok(Array.from(normal.array).every(Number.isFinite));
  for(let i=0;i<index.count;i+=3)for(const [a,b] of [[index.getX(i),index.getX(i+1)],[index.getX(i+1),index.getX(i+2)],[index.getX(i+2),index.getX(i)]]){const key=[a,b].sort((a,b)=>a-b).join(':');edges.set(key,(edges.get(key)??0)+1);}
  assert.ok(Array.from(edges.values()).every(count=>count===2),'Each edge belongs to two faces, including the exposed cut sides');geometry.dispose();
});
test('all four mechanisms build valid selectable 3D scenes across phases in both rendering paths',()=>{
  for(const scenario of TECTONIC_SCENARIOS)for(const software of [true,false])for(const progress of [0,.33,.66,1]){
    const built=buildTectonicScene({...createEarthState('plates'),plateView:'contact',tectonicScenario:scenario.id,progress},software);let vertices=0;
    built.root.traverse(object=>{const geometry=(object as THREE.Mesh).geometry;if(geometry){const position=geometry.getAttribute('position');vertices+=position.count;assert.ok(Array.from(position.array).every(Number.isFinite));}});
    assert.ok(vertices>100);assert.ok(built.labels.every(label=>scenario.features.some(feature=>feature.id===label.id)));
    assert.ok(built.labels.every(label=>label.point.toArray().every(Number.isFinite)));disposeObject(built.root);
  }
});
test('continental collision does not invent a volcano, while subduction shows local melt above its slab',()=>{
  const collision=buildTectonicScene({...createEarthState('plates','collision'),progress:1},true);
  assert.equal(collision.root.getObjectByName('volcanic-mountain'),undefined);assert.equal(collision.root.getObjectByName('local-melt-above-slab'),undefined);disposeObject(collision.root);
  for(const progress of [.55,.75,1]){
    const built=buildTectonicScene({...createEarthState('plates','subduction'),progress},true);built.root.updateMatrixWorld(true);
    const magma=built.root.getObjectByName('local-melt-above-slab')!,slab=built.root.getObjectByName('descending-slab')!;
    const ray=new THREE.Raycaster(new THREE.Vector3(magma.position.x,1,0),new THREE.Vector3(0,-1,0)),hits=ray.intersectObject(slab);
    assert.ok(hits.length>0);assert.ok(magma.position.y>hits[0].point.y,'Melt is above the descending plate, not a replacement for the plate');
    assert.ok(built.root.getObjectByName('volcanic-mountain'));disposeObject(built.root);
  }
});
test('lesson entry and resets select mountain collision or subduction intentionally',()=>{
  for(const id of ['geo6-b11','geo10-b07']){const link=getEarthModulesForLesson(id).find(item=>item.module==='plates')!,state=createEarthState('plates',link.focus);assert.equal(state.plateView,'contact');assert.equal(state.tectonicScenario,'collision');assert.equal(state.progress,0);}
  const link=getEarthModulesForLesson('geo6-b12')[0];assert.equal(createEarthState('plates',link.focus).tectonicScenario,'subduction');
  assert.equal(createEarthState('plates').plateView,'globe','The general plate library still opens its geographic globe');
});
test('session restoration preserves the new scenario, migrates old contacts, and rejects unrelated feature IDs',()=>{
  const values=new Map<string,string>(),store={getItem:(key:string)=>values.get(key)??null,setItem:(key:string,value:string)=>{values.set(key,value);},removeItem:(key:string)=>{values.delete(key);}};
  const saved={...createEarthState('plates','collision'),tectonicFeature:'folded-range',progress:.83};saveEarthSession(store,saved,'geo6-b11');assert.deepEqual(readEarthSession(store,'plates','geo6-b11','collision'),saved);
  const legacy:any={...createEarthState('plates'),plateView:'contact',boundary:'convergent',progress:.7};delete legacy.tectonicScenario;delete legacy.tectonicFeature;
  assert.equal(sanitizeEarthState('plates',legacy).tectonicScenario,'subduction');assert.equal(sanitizeEarthState('plates',{...legacy,boundary:'transform'}).tectonicScenario,'transform');
  assert.equal(sanitizeEarthState('plates',{...saved,tectonicScenario:'subduction'}).tectonicFeature,'');
  assert.equal(sanitizeEarthState('plates',{...saved,tectonicScenario:'unknown'},'collision').tectonicScenario,'collision');
});
