import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {FLOW_CELLS,OUTLETS,WATERSHED_TERRAIN,basinArea,DEFAULT_WATER,simulateWater,normalizeWater,captureWaterTrial,compareWaterTrials,waterTrialPreset,councilOptions,type WaterConfig} from '../features/waterLearning/waterModel';
import {terrainHeight} from '../features/terrainLearning/terrainGeometry';
import {createWaterObjects} from '../features/waterLearning/WaterScene';

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('D8 drains two exact 0.18 km² basins downhill on the actual triangulated surface without crossing the divide',()=>{
 assert.deepEqual(OUTLETS,[1,4]);assert.equal(FLOW_CELLS.length,36);assert.equal(basinArea('west'),180000);assert.equal(basinArea('east'),180000);
 for(const start of FLOW_CELLS){
  let cell=start;const visited=new Set<number>();
  while(cell.next!==null){assert(!visited.has(cell.id));visited.add(cell.id);const next=FLOW_CELLS[cell.next];assert(next.height<cell.height);assert.equal(cell.x<300,next.x<300);
   let previous=cell.height;for(let i=1;i<=20;i++){const h=terrainHeight(WATERSHED_TERRAIN,{x:cell.x+(next.x-cell.x)*i/20,y:cell.y+(next.y-cell.y)*i/20});assert(h<=previous+1e-8);previous=h;}cell=next;
  }
  assert.equal(cell.id,start.outlet);assert.equal(cell.y,50);assert.equal(cell.id,start.x<300?1:4);
  assert(terrainHeight(WATERSHED_TERRAIN,{x:cell.x,y:0})<cell.height);
 }
});
test('surface box handles no rain, impermeable ground, saturated soil and mm-to-m³ independently known cases',()=>{
 const zero=simulateWater({...DEFAULT_WATER,rainMm:0,wetness:1});for(const s of zero.steps)for(const key of ['rain','infiltration','stored','outflow'] as const)assert.equal(s[key],0);
 const paved=simulateWater({...DEFAULT_WATER,rainMm:10,cover:'paved'});close(paved.final.rain,1800);close(paved.final.infiltration,0);close(paved.final.stored,180);close(paved.final.outflow,1620);
 const full=simulateWater({...DEFAULT_WATER,wetness:1});close(full.final.infiltration,0);close(full.final.stored,720);close(full.final.outflow,10080);
 assert.equal(full.soilInitialMm,80);assert.equal(full.soilFinalMm,80);assert.equal(full.final.minute,80);
 const first=paved.steps[1];close(first.meanSurfaceOutflow,first.stepOutflow/600);
});
test('every step conserves rain as infiltration plus surface storage plus outflow across wetness, duration, cover and measure boundaries',()=>{
 for(const rainMm of [0,5,60,120])for(const wetness of [0,.5,1])for(const durationMinutes of [30,120])for(const cover of ['natural','compacted','paved'] as const)for(const measure of ['none','infiltration','retention','combined'] as const){
  const r=simulateWater({...DEFAULT_WATER,rainMm,wetness,durationMinutes,cover,measure});let rain=0,out=0;
  for(const s of r.steps){for(const n of Object.values(s))assert(Number.isFinite(n)&&n>=0);close(s.rain,s.infiltration+s.stored+s.outflow);assert(s.rain>=rain&&s.outflow>=out);rain=s.rain;out=s.outflow;}
  assert(r.soilFinalMm<=80+1e-8);close((r.soilFinalMm-r.soilInitialMm)*r.area/1000,r.final.infiltration);
 }
 const dry=simulateWater({...DEFAULT_WATER,wetness:0}),wet=simulateWater({...DEFAULT_WATER,wetness:.9});assert(dry.final.infiltration>wet.final.infiltration);
 assert(simulateWater({...DEFAULT_WATER,durationMinutes:120}).final.infiltration>simulateWater({...DEFAULT_WATER,durationMinutes:30}).final.infiltration);
});
test('trial captures are immutable and one-variable comparison rejects identical targets or a changed held variable',()=>{
 for(const variable of ['cover','wetness','measure'] as const){const config={...DEFAULT_WATER},a=captureWaterTrial(waterTrialPreset(config,variable,'A')),b=captureWaterTrial(waterTrialPreset(config,variable,'B'));assert.deepEqual(compareWaterTrials(a,b,variable),[]);assert.equal(compareWaterTrials(a,a,variable).length,1);const changed=captureWaterTrial({...b.config,rainMm:b.config.rainMm+5});assert(compareWaterTrials(a,changed,variable).includes('lượng mưa'));}
 const input={...DEFAULT_WATER},a=captureWaterTrial(input),old=JSON.stringify(a);input.rainMm=0;assert.equal(JSON.stringify(a),old);assert(Object.isFrozen(a)&&Object.isFrozen(a.config)&&Object.isFrozen(a.final));assert.equal(Reflect.set(a.final,'rain',0),false);
 const unsafe=normalizeWater({...DEFAULT_WATER,rainMm:Infinity,durationMinutes:-1,wetness:2,cover:'__proto__',measure:'toString'} as unknown as WaterConfig);assert.equal(unsafe.rainMm,60);assert.equal(unsafe.durationMinutes,30);assert.equal(unsafe.wetness,1);assert.equal(unsafe.cover,'natural');assert.equal(unsafe.measure,'none');
});
test('council keeps hydrologic inputs fixed and enforces both cost and optional three-unit reserve without a universal winning option',()=>{
 assert(councilOptions(DEFAULT_WATER,4,false).every(o=>!o.feasible));assert.deepEqual(councilOptions(DEFAULT_WATER,10,true).filter(o=>o.feasible).map(o=>o.id),['infiltration']);
 const normal=councilOptions(DEFAULT_WATER,10,false);assert(normal.every(o=>o.feasible));assert.equal(normal.reduce((a,b)=>a.result.outflow<b.result.outflow?a:b).id,'combined');
 const saturated=councilOptions({...DEFAULT_WATER,wetness:1},10,false);assert.equal(saturated.reduce((a,b)=>a.result.outflow<b.result.outflow?a:b).id,'retention');
 for(const o of normal){close(o.result.rain,10800);close(o.result.rain,o.result.infiltration+o.result.stored+o.result.outflow);assert.equal(o.remaining,10-o.cost);}
});
test('water scene owns all added flow, divide and rain resources and disposal releases each once',()=>{
 const objects=createWaterObjects(WATERSHED_TERRAIN,'west',true),resources=new Map<any,number>();
 objects.group.traverse(o=>{const m=o as any;for(const r of [m.geometry,...(Array.isArray(m.material)?m.material:[m.material])].filter(Boolean))if(!resources.has(r)){resources.set(r,0);r.addEventListener('dispose',()=>resources.set(r,resources.get(r)!+1));}});
 assert(resources.size>10);objects.dispose();for(const count of resources.values())assert.equal(count,1);
});
test('water animation follows the exact source triangles with stable buffers and skips hidden symbol uploads',()=>{
 for(const basin of ['west','east'] as const){
  const objects=createWaterObjects(WATERSHED_TERRAIN,basin,true),cells=FLOW_CELLS.filter(c=>c.outlet===OUTLETS[basin==='west'?0:1]);
  try{
   const rain=objects.group.getObjectByName('symbolic-rain') as THREE.LineSegments,flow=objects.group.getObjectByName('symbolic-downhill-flow') as THREE.Points;
   const rainPositions=rain.geometry.getAttribute('position') as THREE.BufferAttribute,flowPositions=flow.geometry.getAttribute('position') as THREE.BufferAttribute;
   assert.equal(rain.frustumCulled,false);assert.equal(flow.frustumCulled,false);
   for(let frame=1;frame<=90;frame++){
    objects.updateMotion(true,true,1/30);
    for(let i=0;i<cells.length;i++){
     const cell=cells[i],next=cell.next===null?{x:cell.x,y:0}:FLOW_CELLS[cell.next],t=(frame/30*.35+i*.17)%1,x=cell.x+(next.x-cell.x)*t,y=cell.y+(next.y-cell.y)*t;
     assert(Math.abs(flowPositions.getX(i)-(x-300)/100)<1e-5);assert(Math.abs(flowPositions.getZ(i)+(y-300)/100)<1e-5);
     assert(Math.abs(flowPositions.getY(i)-(terrainHeight(WATERSHED_TERRAIN,{x,y})+8)/100)<1e-5,'cached profile must keep every original planar break');
    }
   }
   assert.equal(rain.geometry.getAttribute('position'),rainPositions);assert.equal(flow.geometry.getAttribute('position'),flowPositions);
   const rainVersion=rainPositions.version,flowVersion=flowPositions.version;
   objects.updateMotion(false,false,.1);assert.equal(rain.visible,false);assert.equal(flow.visible,false);assert.equal(rainPositions.version,rainVersion);assert.equal(flowPositions.version,flowVersion);
   objects.updateMotion(false,true,.1);assert.equal(rainPositions.version,rainVersion);assert.equal(flowPositions.version,flowVersion+1);
  }finally{objects.dispose();}
 }
});
