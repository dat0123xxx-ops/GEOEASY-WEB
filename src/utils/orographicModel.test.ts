import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULT_OROGRAPHIC,orographicRun,orographicTerrain,normalizeOrographic,captureOrographic,compareOrographic,type OrographicConfig} from '../features/orographicLearning/orographicModel';
import {terrainHeight} from '../features/terrainLearning/terrainGeometry';
import {createOrographicObjects} from '../features/orographicLearning/OrographicScene';
test('wind reversal swaps the geographic slopes and every sampled air height agrees with the same triangulated terrain',()=>{
 for(const wind of ['west-east','east-west'] as const)for(const height of [500,1500,2500] as const){const c={...DEFAULT_OROGRAPHIC,wind,height},r=orographicRun(c),d=orographicTerrain(c);
  assert.equal(r.windward,wind==='west-east'?'tây':'đông');assert.equal(r.steps[0].x,wind==='west-east'?0:4000);assert.equal(r.steps.at(-1)!.x,wind==='west-east'?4000:0);
  for(const s of r.steps)assert.equal(s.height,terrainHeight(d,{x:s.x,y:750})+100);
  assert.equal(r.steps[4].lift,height);assert.equal(r.steps[8].lift,0);
 }
});
test('uplift alone does not force cloud or rain, cloud without rain is represented, and descending cloud/rain remains explicitly unknown',()=>{
 for(const wind of ['west-east','east-west'] as const)for(const moisture of ['limited','rich'] as const)for(const height of [500,1500,2500] as const)for(const precipitation of [false,true]){
  const r=orographicRun({wind,moisture,height,precipitation});if(moisture==='limited'||height===500)assert.equal(r.cloudSteps,0);if(!precipitation)assert.equal(r.rainSteps,0);
  for(const s of r.steps){if(s.rain)assert.equal(s.cloud,true);if(s.index>4){assert.equal(s.cloud,null);assert.equal(s.rain,null);assert.equal(s.tendency,'ấm lên khi hạ');}}
 }
 const wet=orographicRun(DEFAULT_OROGRAPHIC);assert.equal(wet.cloudSteps,2);assert.equal(wet.rainSteps,2);const cloudOnly=orographicRun({...DEFAULT_OROGRAPHIC,precipitation:false});assert.equal(cloudOnly.cloudSteps,2);assert.equal(cloudOnly.rainSteps,0);
});
test('weather captures freeze inputs; one-variable guards reject changed held conditions and invalid controls normalize safely',()=>{
 const input={...DEFAULT_OROGRAPHIC},a=captureOrographic(input),b=captureOrographic({...input,moisture:'limited'});assert.deepEqual(compareOrographic(a,b,'moisture'),[]);input.height=500;assert.equal(a.config.height,1500);assert.equal(Reflect.set(a.config,'height',2500),false);
 assert(compareOrographic(a,captureOrographic({...b.config,wind:'east-west'}),'moisture').includes('hướng gió'));assert.equal(compareOrographic(a,a,'wind').length,1);
 assert.deepEqual(normalizeOrographic({wind:'__proto__',moisture:'__proto__',height:NaN,precipitation:'true'} as unknown as OrographicConfig),{wind:'west-east',moisture:'rich',height:1500,precipitation:false});
});
test('procedural wind/cloud/rain geometry is owned by each scene and disposed once, with no state copied from an older scenario',()=>{
 const c={...DEFAULT_OROGRAPHIC},d=orographicTerrain(c),wet=createOrographicObjects(d,c,4),dry=createOrographicObjects(d,{...c,moisture:'limited'},4),resources=new Map<any,number>();
 assert.equal(wet.group.children.length,dry.group.children.length);assert.equal(wet.group.getObjectByName('condensation-symbol')?.visible,true);assert.equal(dry.group.getObjectByName('condensation-symbol')?.visible,false);
 for(const objects of [wet,dry]){objects.group.traverse(o=>{const m=o as any;for(const r of [m.geometry,...(Array.isArray(m.material)?m.material:[m.material])].filter(Boolean))if(!resources.has(r)){resources.set(r,0);r.addEventListener('dispose',()=>resources.set(r,resources.get(r)!+1));}});objects.dispose();}
 for(const n of resources.values())assert.equal(n,1);
});
