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
