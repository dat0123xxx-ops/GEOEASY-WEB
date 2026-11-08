import test from 'node:test';
import assert from 'node:assert/strict';
import {createEarthState,readEarthSession,saveEarthSession,clearEarthSession,sanitizeEarthState} from './earthLearningSession';

function memoryStore(){const values=new Map<string,string>();return {values,getItem:(key:string)=>values.get(key)??null,setItem:(key:string,value:string)=>{values.set(key,value);},removeItem:(key:string)=>{values.delete(key);}};}
test('observation choices round trip across full-page and inline views within the same lesson',()=>{
  const store=memoryStore(),state={...createEarthState('plates'),selected:'pacific',plateView:'contact' as const,boundary:'transform' as const,progress:.79};
  assert.equal(saveEarthSession(store,state,'geo6-b10'),true);assert.deepEqual(readEarthSession(store,'plates','geo6-b10'),state);
  assert.deepEqual(readEarthSession(store,'plates','geo10-b06'),createEarthState('plates'));assert.deepEqual(readEarthSession(store,'plates'),createEarthState('plates'));
  const spheres={...createEarthState('spheres','soil'),spheres:[],interaction:''};saveEarthSession(store,spheres,'geo6-b22');assert.deepEqual(readEarthSession(store,'spheres','geo6-b22'),spheres,'An intentionally empty view remains restorable with the show-all control');
});
test('reset removes only the selected model/session scope and restores the lesson focus',()=>{
  const store=memoryStore();saveEarthSession(store,{...createEarthState('structure'),peel:3,selected:'inner-core'},'geo6-b10');saveEarthSession(store,{...createEarthState('plates'),selected:'pacific'},'geo6-b10');
  clearEarthSession(store,'structure','geo6-b10');assert.deepEqual(readEarthSession(store,'structure','geo6-b10','mantle'),createEarthState('structure','mantle'));assert.equal(readEarthSession(store,'plates','geo6-b10').selected,'pacific');
});
test('corrupted, obsolete or blocked storage cannot stop a model from opening',()=>{
  const store=memoryStore();saveEarthSession(store,createEarthState('structure'),'geo6-b10');const key=Array.from(store.values.keys())[0];
  for(const raw of ['broken-json',JSON.stringify({version:0,state:createEarthState('structure')}),JSON.stringify({version:1,state:createEarthState('plates')})]){store.setItem(key,raw);assert.deepEqual(readEarthSession(store,'structure','geo6-b10'),createEarthState('structure'));}
  const blocked={getItem(){throw new Error('blocked');},setItem(){throw new Error('quota');},removeItem(){throw new Error('blocked');}};
  assert.deepEqual(readEarthSession(blocked,'spheres',undefined,'soil'),createEarthState('spheres','soil'));assert.equal(saveEarthSession(blocked,createEarthState('plates')),false);assert.doesNotThrow(()=>clearEarthSession(blocked,'plates'));
});
test('restored values are bounded, selected parts are visible, and unclassified boundaries stay on the globe',()=>{
  const raw={...createEarthState('structure'),peel:3,selected:'crust',progress:Infinity};const copy=JSON.stringify(raw);const checked=sanitizeEarthState('structure',raw);assert.equal(checked.selected,'inner-core');assert.equal(checked.progress,.45);assert.equal(JSON.stringify(raw),copy,'Do not mutate the saved input');
  const plates=sanitizeEarthState('plates',{...createEarthState('plates'),plateView:'contact',boundary:'other',progress:100});assert.equal(plates.boundary,'convergent');assert.equal(plates.progress,1);
  assert.equal(sanitizeEarthState('plates',{...plates,plateView:'globe',boundary:'other'}).boundary,'other');
  const spheres=sanitizeEarthState('spheres',{...createEarthState('spheres'),spheres:['soil','soil','unknown'],interaction:'rain'});assert.deepEqual(spheres.spheres,['soil']);assert.equal(spheres.interaction,'');
});
