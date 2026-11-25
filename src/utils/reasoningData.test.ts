import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DETECTIVE_DATA,supplyPlans,sourceGrowth} from '../features/reasoningLearning/reasoningData';
import cards from '../features/reasoningLearning/sourceCards.json';
test('detective tables keep absolute values, ratios and compatible unit conversions separate',()=>{
 for(const d of DETECTIVE_DATA)for(const row of d.rows){const a=Number(row[1]),b=Number(row[2]),expected=d.id==='share'?a*b/100:d.id==='density'?a/b:a/b*1000;assert.equal(Number(row[3]),expected);}
 assert.equal(Number(DETECTIVE_DATA[0].rows[1][3])-Number(DETECTIVE_DATA[0].rows[0][3]),10);assert.equal(DETECTIVE_DATA[0].values[1]-DETECTIVE_DATA[0].values[0],-10);
 for(const d of DETECTIVE_DATA)for(const v of d.values){assert(v>=d.zoom[0]&&v<=d.zoom[1]);assert(v>=d.domain[0]&&v<=d.domain[1]);}
});
test('supply arithmetic separates planned cost from delivery; the same plan does not win in every disruption',()=>{
 assert.deepEqual(supplyPlans('normal').map(p=>[p.cost,p.delivered,p.shortage]),[[1000,100,0],[1120,100,0]]);
 assert.deepEqual(supplyPlans('m-stop').map(p=>[p.delivered,p.shortage]),[[0,100],[40,60]]);assert.deepEqual(supplyPlans('n-stop').map(p=>[p.delivered,p.shortage]),[[100,0],[60,40]]);
 assert.deepEqual(supplyPlans('bad'),supplyPlans('normal'));for(const id of ['normal','m-stop','n-stop'])for(const p of supplyPlans(id)){assert.equal(p.delivered+p.shortage,100);assert.equal(p.cost,p.m*10+p.n*12+p.coordination);}
});
test('both real World Bank source cards reproduce the captured API values, observation years and update date without mixing price bases',()=>{
 for(const c of cards){const raw=JSON.parse(readFileSync(new URL(`../../handoff/evidence/u100-u107-2026-11-25/wb-${c.indicator}.json`,import.meta.url),'utf8'));
  assert.equal(raw[0].lastupdated,c.sourceLastUpdated);assert.deepEqual(c.dataYears,[2020,2021]);assert.equal(c.checkedAt,'2026-11-25');assert(new URL(c.apiUrl).hostname==='api.worldbank.org');
  for(const v of c.values){const row=raw[1].find((r:any)=>r.date===String(v.year));assert.equal(row.countryiso3code,'VNM');assert.equal(row.indicator.id,c.indicator);assert.equal(row.value,v.value);}
 }
 assert(cards[0].priceBasis.includes('hiện hành'));assert(cards[1].priceBasis.includes('2015'));assert(Math.abs(sourceGrowth(cards[0].values)-4.81471761989456)<1e-10);assert(Math.abs(sourceGrowth(cards[1].values)-1.6665160417681069)<1e-10);
 assert.equal(sourceGrowth([...cards[0].values].reverse()),sourceGrowth(cards[0].values));assert.notEqual(sourceGrowth(cards[0].values),sourceGrowth(cards[1].values));
});
