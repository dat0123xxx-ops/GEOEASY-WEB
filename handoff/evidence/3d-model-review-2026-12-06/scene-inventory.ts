import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {buildEarthScene} from '/workspace/sites/geoeasy/src/features/earthSystems3d/sceneBuilders.ts';
import {disposeObject} from '/workspace/sites/geoeasy/src/features/earthSystems3d/geometry.ts';
import {createEarthState} from '/workspace/sites/geoeasy/src/utils/earthLearningSession.ts';
import {createSolarObjects} from '/workspace/sites/geoeasy/src/features/solarLearning/solarSceneObjects.ts';
import {DEFAULT_SOLAR_CONFIG} from '/workspace/sites/geoeasy/src/features/solarLearning/solarGeometry.ts';
import {createTerrainObjects} from '/workspace/sites/geoeasy/src/features/terrainLearning/terrainSceneObjects.ts';
import {terrainById,terrainContours,terrainRoute,terrainNode} from '/workspace/sites/geoeasy/src/features/terrainLearning/terrainGeometry.ts';
import {createWaterObjects} from '/workspace/sites/geoeasy/src/features/waterLearning/WaterScene.tsx';
import {WATERSHED_TERRAIN,DEFAULT_WATER} from '/workspace/sites/geoeasy/src/features/waterLearning/waterModel.ts';
import {createOrographicObjects} from '/workspace/sites/geoeasy/src/features/orographicLearning/OrographicScene.tsx';
import {DEFAULT_OROGRAPHIC,orographicTerrain} from '/workspace/sites/geoeasy/src/features/orographicLearning/orographicModel.ts';
import {THREE_D_LIBRARY} from '/workspace/sites/geoeasy/src/content/threeDLibrary.ts';
const repo='/workspace/sites/geoeasy',out='/workspace/work/3d-review-20261206';
const sha=(data:Buffer)=>crypto.createHash('sha256').update(data).digest('hex');
// The geometry branch is production (software=false). Canvas rasterization is unavailable on CPU.
const previous=Object.getOwnPropertyDescriptor(globalThis,'document');
Object.defineProperty(globalThis,'document',{configurable:true,value:{createElement(){return{getContext(){return null;}};}}});
function count(root:any){
 const geometries=new Set<any>(),materials=new Set<any>(),textures=new Set<any>(),meshGeometries=new Set<any>();
 const counts={objects:0,meshObjects:0,lineObjects:0,pointObjects:0,wideLineObjects:0,uniqueGeometries:0,uniqueMaterials:0,uniqueTextures:0,meshTrianglesUnique:0,meshTrianglesInstances:0,meshTrianglesVisible:0,lineSegments:0,pointVertices:0,geometryAttributeBytes:0};
 const arrays=new Set<any>();
 root.traverse((o:any)=>{
  counts.objects++;const g=o.geometry;if(g)geometries.add(g);
  for(const m of o.material?(Array.isArray(o.material)?o.material:[o.material]):[]){materials.add(m);for(const v of Object.values(m))if((v as any)?.isTexture)textures.add(v);}
  if(!g)return;
  const n=g.index?.count??g.attributes.position?.count??0;
  if(o.isLineSegments2){counts.wideLineObjects++;counts.lineSegments+=g.attributes.instanceStart?.count??0;}
  else if(o.isLine){counts.lineObjects++;counts.lineSegments+=o.isLineSegments?n/2:o.isLineLoop?n:Math.max(0,n-1);}
  else if(o.isPoints){counts.pointObjects++;counts.pointVertices+=n;}
  else if(o.isMesh){counts.meshObjects++;const triangles=n/3;counts.meshTrianglesInstances+=triangles;let visible=true;for(let p=o;p;p=p.parent)visible&&=p.visible;if(visible)counts.meshTrianglesVisible+=triangles;if(!meshGeometries.has(g)){meshGeometries.add(g);counts.meshTrianglesUnique+=triangles;}}
 });
 for(const g of geometries)for(const a of [g.index,...Object.values(g.attributes)]){const array=(a as any)?.array??(a as any)?.data?.array;if(array&&!arrays.has(array)){arrays.add(array);counts.geometryAttributeBytes+=array.byteLength;}}
 counts.uniqueGeometries=geometries.size;counts.uniqueMaterials=materials.size;counts.uniqueTextures=textures.size;return counts;
}
const data=JSON.parse(fs.readFileSync(repo+'/src/content/data/earth-geography.json','utf8')),models:any[]=[];
function factory(id:string,configuration:any,make:()=>any){let built:any;try{built=make();models.push({id,configuration,status:'computed_cpu',...count(built.root??built.group),textureCaveat:['structure','plates'].includes(id)?'Canvas context absent: full geometry counted, runtime 2048×1024 land texture not created/measured':undefined});}catch(e){models.push({id,status:'unavailable',reason:String(e)});}finally{if(built)built.dispose?built.dispose():disposeObject(built.root??built.group);}}
try{
 for(const module of ['structure','spheres','plates','atmosphere'] as const)factory(module,{state:createEarthState(module),software:false},()=>buildEarthScene(createEarthState(module),data,false));
 factory('sun-earth',DEFAULT_SOLAR_CONFIG,()=>{const b=createSolarObjects();b.update(DEFAULT_SOLAR_CONFIG);return b;});
 const terrain=terrainById('hill'),a=terrainNode(terrain,21),b=terrainNode(terrain,27);
 factory('terrain',{dataset:'hill',interval:100,aIndex:21,bIndex:27},()=>createTerrainObjects(terrain,terrainContours(terrain,100),[terrainRoute(terrain,'direct',a,b),terrainRoute(terrain,'rim',a,b)]));
 factory('watershed',{basin:DEFAULT_WATER.basin,raining:true},()=>createWaterObjects(WATERSHED_TERRAIN,DEFAULT_WATER.basin,true));
 factory('orographic',{...DEFAULT_OROGRAPHIC,step:0},()=>createOrographicObjects(orographicTerrain(DEFAULT_OROGRAPHIC),DEFAULT_OROGRAPHIC,0));
}finally{if(previous)Object.defineProperty(globalThis,'document',previous);else Reflect.deleteProperty(globalThis,'document');}
const path='public/assets/geoeasy/earth.glb',glb=fs.readFileSync(repo+'/'+path),baseline=execFileSync('git',['show','d74eba5:'+path],{cwd:repo,maxBuffer:32*1024*1024});
if(glb.readUInt32LE(0)!==0x46546c67||glb.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid GLB header');
const json=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString('utf8').trim());
const triangle=(p:any)=>{const count=json.accessors[p.indices??p.attributes.POSITION].count;return(p.mode??4)===4?count/3:[5,6].includes(p.mode)?Math.max(0,count-2):0;};
const meshTriangles=json.meshes.map((m:any)=>m.primitives.reduce((n:number,p:any)=>n+triangle(p),0));
const globe={id:'globe',status:'computed_glb_json',scope:'GLB asset only; runtime grid and landmark overlays excluded',file:path,bytes:glb.length,sha256:sha(glb),baselineSha256:sha(baseline),baselineMatches:sha(glb)===sha(baseline),meshDefinitions:json.meshes.length,meshNodes:json.nodes.filter((n:any)=>n.mesh!==undefined).length,primitiveDefinitions:json.meshes.reduce((n:number,m:any)=>n+m.primitives.length,0),trianglesMeshDefinitions:meshTriangles.reduce((a:number,b:number)=>a+b,0),trianglesMeshNodes:json.nodes.reduce((n:number,o:any)=>n+(o.mesh===undefined?0:meshTriangles[o.mesh]),0),materials:json.materials?.length??0,textures:json.textures?.length??0,images:json.images?.length??0,accessors:json.accessors.length};
models.push(globe);
const ids=THREE_D_LIBRARY.map(i=>i.id),associationCount=THREE_D_LIBRARY.reduce((n,i)=>n+i.lessons.length,0),lessonCount=new Set(THREE_D_LIBRARY.flatMap(i=>i.lessons.map(l=>l.id))).size;
const result={date:'2026-12-06',base:'d74eba5',method:'Static CPU factory inventory and GLB JSON accessors. Deduplicated by object identity within each scene. No renderer/GPU created. Not draw calls, FPS, visual QA, peak mode bounds, or exact GPU memory.',library:{ids,modelCount:ids.length,linkedLessonCount:lessonCount,associations:associationCount,expectedPreserved:ids.length===9&&lessonCount===33&&associationCount===42,allModelsInventoried:ids.every(id=>models.some(m=>m.id===id))},models,budgetConclusion:'GLB geometry/textures/file bytes unchanged from baseline SHA. Procedural defaults inventoried without increasing assets or changing source. This inventory establishes a measured static baseline, not a universal quality preset.'};
fs.writeFileSync(out+'/scene-inventory.json',JSON.stringify(result,null,2)+'\n');
const rows=models.map(m=>`| ${m.id} | ${m.meshTrianglesInstances??m.trianglesMeshNodes??'—'} | ${m.uniqueGeometries??m.primitiveDefinitions??'—'} | ${m.uniqueMaterials??m.materials??'—'} | ${m.lineSegments??'—'} | ${m.pointVertices??'—'} | ${m.status} |`).join('\n');
fs.writeFileSync(out+'/scene-inventory.md',`# Kiểm kê tĩnh 9 mô hình — 06/12/2026\n\nThư viện giữ ${ids.length} mô hình, ${lessonCount} bài liên kết và ${associationCount} quan hệ. Tất cả ID có mục kiểm kê: ${result.library.allModelsInventoried}. Chỉ chạy factory CPU và đọc GLB JSON; không tạo renderer, không suy draw call/FPS hoặc nghiệm thu vẻ đẹp.\n\n| ID | Tam giác theo mesh instance | Geometry riêng / GLB primitive | Material riêng | Đoạn line | Point | Phương pháp |\n| --- | ---: | ---: | ---: | ---: | ---: | --- |\n${rows}\n\nSố tam giác tính toàn bộ mesh được cấp phát, kể cả thành phần mặc định đang ẩn; JSON có cột visible và unique riêng. Wide lines được tính thành đoạn line, không gộp billboard shader vào tam giác mesh. Geometry/material/texture và attribute array được khử trùng lặp theo identity trong mỗi scene. Attribute bytes là mảng CPU, không phải GPU memory. Địa cầu chỉ gồm GLB, chưa gồm grid/markers runtime.\n\nCảnh structure/plates dùng software=false nhưng canvas CPU không có context: đã đo đầy đủ geometry, chưa tạo/đo land texture 2048×1024. Các số texture=0 ở hai cảnh đó không có nghĩa runtime không dùng texture. Mỗi factory được dispose trong finally. Mẫu terrain dùng hill/contour100/A21/B27 theo trang; các config chi tiết nằm trong JSON. Không đại diện mọi preset hoặc geometry peak.\n\nGLB: ${globe.bytes} byte; ${globe.trianglesMeshNodes} tam giác theo mesh node, ${globe.textures} texture, ${globe.images} image. SHA-256 hiện tại: \`${globe.sha256}\`; đối chiếu git show d74eba5: **${globe.baselineMatches?'khớp':'không khớp'}**. Không thay code, asset, GLB, texture, cấu hình hoặc chất lượng hình học trong phép kiểm kê này.\n`);
console.log(JSON.stringify({library:result.library,models:models.map(m=>({id:m.id,status:m.status})),globe},null,2));
