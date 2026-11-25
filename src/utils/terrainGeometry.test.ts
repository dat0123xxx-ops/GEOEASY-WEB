import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {TERRAIN_DATASETS,terrainById,terrainHeight,terrainNodes,terrainNode,terrainContours,terrainProfile,terrainRoute,terrainTriangles,routeFacts,type TerrainData} from '../features/terrainLearning/terrainGeometry';
import {TERRAIN_LESSONS,terrainLessonHref,terrainModelHref,TERRAIN_ROUTE} from '../features/terrainLearning/terrainNavigation';
import {createTerrainObjects} from '../features/terrainLearning/terrainSceneObjects';

const near=(a:number,b:number,tolerance=1e-6)=>assert(Math.abs(a-b)<tolerance,`${a} != ${b}`);
const fixture:TerrainData={id:'known',name:'Known3×3',description:'Known source elevations',spacing:100,heights:[[100,200,100],[200,400,200],[100,200,100]]};
test('known3×3 source produces the required 200–400–200 profile at0–100–200 metres',()=>{
 const profile=terrainProfile(fixture,[{x:0,y:100},{x:200,y:100}]);
 assert.deepEqual(profile.map(p=>p.height),[200,400,200]);assert.deepEqual(profile.map(p=>p.distance),[0,100,200]);
 const route=terrainRoute(fixture,'direct',{x:0,y:100},{x:200,y:100});
 near(route.horizontalLength,200);near(route.surfaceLength,2*Math.hypot(100,200));near(route.ascent,200);near(route.maxGrade,200);
});
test('triangle-plane interpolation and profile cuts preserve the diagonal break instead of bilinear smoothing',()=>{
 const d:TerrainData={id:'diagonal',name:'Diagonal',description:'Single nonplanar square',spacing:100,heights:[[0,0],[0,100]]};
 near(terrainHeight(d,{x:50,y:50}),50);near(terrainHeight(d,{x:25,y:75}),25);
 const profile=terrainProfile(d,[{x:0,y:100},{x:100,y:0}]);
 assert.deepEqual(profile.map(p=>p.height),[0,50,0]);near(profile[1].distance,Math.hypot(50,50));
 near(terrainRoute(d,'direct',{x:0,y:100},{x:100,y:0}).maxGrade,100/Math.sqrt(2));
});
test('analytic plane and contour endpoints agree with independent elevation equations across the grid',()=>{
 const d:TerrainData={id:'plane',name:'Plane',description:'h=100+0.5x+0.2y',spacing:100,heights:Array.from({length:4},(_,r)=>Array.from({length:5},(_,c)=>100+c*50+r*20))};
 for(let x=0;x<=400;x+=17)for(let y=0;y<=300;y+=23)near(terrainHeight(d,{x,y}),100+.5*x+.2*y);
 const contours=terrainContours(d,25);assert(contours.length>0);
 for(const c of contours)for(const p of [c.a,c.b,{x:(c.a.x+c.b.x)/2,y:(c.a.y+c.b.y)/2}])near(100+.5*p.x+.2*p.y,c.level);
});
test('flat and saddle cases avoid invented isolines, duplicate segments and zero-length edges',()=>{
 assert.deepEqual(terrainContours(terrainById('flat'),100),[]);
 const d:TerrainData={id:'saddle',name:'Saddle',description:'Opposed high corners',spacing:100,heights:[[0,100],[100,0]]};
 const segments=terrainContours(d,50).filter(c=>c.level===50);assert.equal(segments.length,2);
 const canonical=(pairs:number[][][])=>pairs.map(pair=>pair.sort((a,b)=>a[0]-b[0]||a[1]-b[1])).sort((a,b)=>a[0][0]-b[0][0]||a[0][1]-b[0][1]);
 assert.deepEqual(canonical(segments.map(c=>[c.a,c.b].map(p=>[p.x,p.y]))),canonical([[[0,50],[50,100]],[[50,0],[100,50]]]));
 for(const data of TERRAIN_DATASETS){
  const seen=new Set<string>();
  for(const s of terrainContours(data,50)){
   assert(Math.hypot(s.a.x-s.b.x,s.a.y-s.b.y)>1e-7);near(terrainHeight(data,s.a),s.level);near(terrainHeight(data,s.b),s.level);
   const key=[s.a,s.b].map(p=>`${p.x.toFixed(6)},${p.y.toFixed(6)}`).sort().join('|')+':'+s.level;assert(!seen.has(key));seen.add(key);
  }
 }
 assert.deepEqual(terrainContours(fixture,0),[]);assert.deepEqual(terrainContours(fixture,NaN),[]);
});
test('routes share endpoints while distinguishing horizontal length, surface length, ascent and maximum grade',()=>{
 const data=terrainById('hill'),a=terrainNode(data,21),b=terrainNode(data,27),direct=terrainRoute(data,'direct',a,b),rim=terrainRoute(data,'rim',a,b);
 near(direct.horizontalLength,600);near(direct.surfaceLength,6*Math.hypot(100,100));near(direct.ascent,300);near(direct.maxGrade,100);
 near(rim.horizontalLength,1200);near(rim.surfaceLength,1200);near(rim.ascent,0);near(rim.maxGrade,0);
 for(const route of [direct,rim]){assert.deepEqual([route.samples[0].x,route.samples[0].y],[a.x,a.y]);assert.deepEqual([route.samples.at(-1)!.x,route.samples.at(-1)!.y],[b.x,b.y]);}
 const same=terrainRoute(data,'rim',a,a);near(same.horizontalLength,0);near(same.surfaceLength,0);near(same.maxGrade,0);
 const facts=routeFacts([direct,rim]);assert.equal(facts.length,8);assert.equal(new Set(facts.map(f=>f.id)).size,8);
});
test('actual Three surface vertices match source heights; display exaggeration never changes route data and resources dispose once',()=>{
 const d=terrainById('ridge'),a=terrainNode(d,21),b=terrainNode(d,27),routes=[terrainRoute(d,'direct',a,b),terrainRoute(d,'rim',a,b)],before=JSON.stringify(routes);
 const contours=terrainContours(d,100),objects=createTerrainObjects(d,contours,routes),position=objects.surface.geometry.getAttribute('position'),triangles=terrainTriangles(d);
 assert.equal(position.count,triangles.length*3);
 for(let i=0;i<position.count;i++){const p=triangles[Math.floor(i/3)][i%3];near(position.getY(i)*100,p.height,1e-4);}
 objects.group.scale.y=3;objects.group.updateMatrixWorld(true);
 for(let i=0;i<position.count;i++)near(new THREE.Vector3().fromBufferAttribute(position,i).applyMatrix4(objects.surface.matrixWorld).y,position.getY(i)*3);
 assert.equal(JSON.stringify([terrainRoute(d,'direct',a,b),terrainRoute(d,'rim',a,b)]),before);
 const counters=new Map<object,number>();objects.group.traverse(o=>{const m=o as THREE.Mesh;for(const resource of [m.geometry,...(Array.isArray(m.material)?m.material:[m.material])].filter(Boolean))if(!counters.has(resource)){counters.set(resource,0);resource.addEventListener('dispose',()=>counters.set(resource,counters.get(resource)!+1));}});
 objects.dispose();assert(counters.size>5);for(const n of counters.values())assert.equal(n,1);
});
test('terrain context allows only three lesson returns and invalid node/data selections stay bounded',()=>{
 for(const id of TERRAIN_LESSONS){const back=new URL(terrainLessonHref(id)!,'https://test.local');assert.equal(back.hash,'#section-self-check');assert(back.pathname.endsWith(id));assert.equal(new URL(terrainModelHref(id),'https://test.local').searchParams.get('from'),id);}
 for(const id of ['https://example.test','//example.test','__proto__','constructor','geo6-b07','']){assert.equal(terrainLessonHref(id),null);assert.equal(terrainModelHref(id),TERRAIN_ROUTE);}
 const d=terrainById('missing');assert.equal(d.id,'hill');for(const i of [-1,99,NaN,1.1])assert.deepEqual(terrainNode(d,i),terrainNodes(d)[0]);
});
