import test from 'node:test';
import assert from 'node:assert/strict';
import { createSharedResource } from './sharedResource';
test('concurrent model requests share one load/decode and reuse the asset later',async()=>{
  let calls=0,finish!:(value:{asset:string})=>void;const progress:number[]=[];
  const load=createSharedResource<{asset:string}>(report=>{calls++;report(50);return new Promise(resolve=>finish=resolve);});
  const a=load(p=>progress.push(p)),b=load(p=>progress.push(p));await Promise.resolve();assert.equal(calls,1);
  finish({asset:'original-GLB'});const [first,second]=await Promise.all([a,b]);assert.equal(first,second);assert.equal(await load(),first);assert.equal(calls,1);assert.ok(progress.includes(100));
});
test('a failed shared load allows one fresh retry',async()=>{
  let calls=0;const load=createSharedResource(async()=>{calls++;if(calls===1)throw Error('network');return 'ready';});
  const first=await Promise.allSettled([load(),load()]);assert.ok(first.every(r=>r.status==='rejected'));assert.equal(calls,1);
  assert.equal(await load(),'ready');assert.equal(calls,2);
});
test('a viewer opened during a shared transfer immediately receives its last progress',async()=>{
  let report!:(percent:number)=>void,finish!:(value:string)=>void,calls=0;
  const load=createSharedResource<string>(progress=>{calls++;report=progress;return new Promise(resolve=>finish=resolve);});
  const first:number[]=[],second:number[]=[];
  const a=load(value=>first.push(value));await Promise.resolve();report(73);
  const b=load(value=>second.push(value));
  assert.deepEqual(second,[73],'Reopening a pending model must not show0% until another network event');
  finish('original');await Promise.all([a,b]);
  assert.equal(calls,1);assert.deepEqual(second,[73,100]);
});
test('a retry starts fresh without replaying progress from the failed transfer',async()=>{
  let calls=0,report!:(percent:number)=>void,fail!:(reason:Error)=>void,finish!:(value:string)=>void;
  const load=createSharedResource<string>(progress=>{calls++;report=progress;return new Promise((resolve,reject)=>{finish=resolve;fail=reject;});});
  const a=load();await Promise.resolve();report(86);fail(new Error('network'));
  await assert.rejects(a,/network/);
  const seen:number[]=[],b=load(value=>seen.push(value));
  assert.deepEqual(seen,[]);await Promise.resolve();report(12);
  assert.deepEqual(seen,[12]);finish('ready');await b;assert.equal(calls,2);
});
