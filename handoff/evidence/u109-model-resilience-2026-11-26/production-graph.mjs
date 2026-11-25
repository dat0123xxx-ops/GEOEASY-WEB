import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=process.cwd(),dist=path.join(root,'dist'),output=process.argv[2],metadata=process.argv[3];
assert(output);const require=createRequire(path.join(root,'package.json')),viteRequire=createRequire(require.resolve('vite/package.json'));
const {parseAst}=await import(pathToFileURL(viteRequire.resolve('rolldown/parseAst')));
const hash=buffer=>createHash('sha256').update(buffer).digest('hex');
let verifiedSource=null;
if(metadata){const m=JSON.parse(fs.readFileSync(metadata,'utf8'));for(const [file,expected] of Object.entries(m.buildFileHashes))assert.equal(hash(fs.readFileSync(path.join(root,file))),expected,file);verifiedSource=m.sourceCommit;}
function dependencies(code){const statics=new Set(),dynamics=new Set();let nonLiteral=0;const stack=[parseAst(code)];
 while(stack.length){const node=stack.pop();if(!node||typeof node!=='object')continue;
  if(['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration'].includes(node.type)&&node.source)statics.add(node.source.value);
  if(node.type==='ImportExpression'){if(typeof node.source?.value==='string')dynamics.add(node.source.value);else nonLiteral++;}
  for(const value of Object.values(node))if(Array.isArray(value))stack.push(...value);else if(value&&typeof value==='object')stack.push(value);
 }return{statics:[...statics].sort(),dynamics:[...dynamics].sort(),nonLiteral};
}
assert.deepEqual(dependencies('import "./a.js";export * from "./b.js";let f=()=>import("./c.js");'),{statics:['./a.js','./b.js'],dynamics:['./c.js'],nonLiteral:0});
const files={};function visit(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){const absolute=path.join(dir,item.name);if(item.isDirectory())visit(absolute);else{const key=path.relative(dist,absolute),bytes=fs.readFileSync(absolute);files[key]={bytes:bytes.length,gzip9Bytes:gzipSync(bytes,{level:9}).length,sha256:hash(bytes)};}}}visit(dist);
const graph={},rendererFiles=[];
for(const file of Object.keys(files).filter(f=>f.endsWith('.js'))){const code=fs.readFileSync(path.join(dist,file),'utf8'),d=dependencies(code);
 const resolve=specifier=>{assert(specifier.startsWith('.')||specifier.startsWith('/'),specifier);const key=specifier.startsWith('/')?specifier.slice(1):path.posix.normalize(path.posix.join(path.posix.dirname(file),specifier));assert(files[key],`${file} -> ${key}`);return key;};
 graph[file]={staticImports:d.statics.map(resolve),dynamicImports:d.dynamics.map(resolve),nonLiteralDynamicImports:d.nonLiteral};if(code.includes('isWebGLRenderer'))rendererFiles.push(file);
}
function chunk(prefix){const list=Object.keys(graph).filter(f=>path.basename(f).startsWith(prefix+'-'));assert.equal(list.length,1,prefix);return list[0];}
const html=fs.readFileSync(path.join(dist,'index.html'),'utf8'),entry=html.match(/<script[^>]+src="\/([^\"]+\.js)"/)[1];assert(files[entry]);
function closure(roots){const seen=new Set(),stack=[...roots];while(stack.length){const key=stack.pop();if(seen.has(key))continue;assert(graph[key],key);seen.add(key);stack.push(...graph[key].staticImports);}return [...seen].sort();}
const size=list=>list.reduce((n,key)=>n+files[key].gzip9Bytes,0),models=[];
for(const [id,page,scene] of [['solar','SolarLearningPage','SolarScene'],['terrain','TerrainLearningPage','TerrainScene'],['water','WaterLearningPage','WaterScene'],['orographic','OrographicLearningPage','OrographicScene']]){
 const fallback=closure([entry,chunk(page)]),full=closure([entry,chunk(page),chunk(scene)]);
 assert(rendererFiles.length&&rendererFiles.every(f=>!fallback.includes(f)));assert(rendererFiles.some(f=>full.includes(f)));
 models.push({id,page:chunk(page),scene:chunk(scene),cold2DCodeGzip9Bytes:size(fallback),cold3DCodeGzip9Bytes:size(full),deferredRendererCodeGzip9Bytes:size(full.filter(f=>!fallback.includes(f))),fallbackExcludesRenderer:true,jsFiles2D:fallback,jsFiles3D:full});
}
const budgets=[['/lop/6','GradePage',135000],['/atlat/g01','G01MapPage',200000],['/trai-dat-3d','EarthExplorePage',325000]].map(([route,page,budget])=>{const jsFiles=closure([entry,chunk(page)]),gzip9Bytes=size(jsFiles);return{route,gzip9Bytes,budget,withinBudget:gzip9Bytes<=budget,jsFiles};});
const gradeFiles=Object.keys(graph).filter(f=>/^grade\d+-/.test(path.basename(f)));assert.equal(gradeFiles.length,7);assert(!budgets[0].jsFiles.some(f=>gradeFiles.includes(f)));
const r={method:'Rolldown1.2.16 AST static-import closure;gzip9 summed per emitted file. Build code requirement only,not observed network/browser/device timings.',parser:'existing Vite/Rolldown dependency;no new package',verifiedSource,fileCount:Object.keys(files).length,models,budgets,gradeListLoadsNoLessonBanks:true,rendererFiles,files,graph,deviceMeasurements:'pending;no cold/warm request timing,decode,GPU,FPS or memory result'};
fs.writeFileSync(output,JSON.stringify(r,null,2)+'\n');console.log(JSON.stringify({verifiedSource,models:models.map(({id,cold2DCodeGzip9Bytes,cold3DCodeGzip9Bytes,deferredRendererCodeGzip9Bytes})=>({id,cold2DCodeGzip9Bytes,cold3DCodeGzip9Bytes,deferredRendererCodeGzip9Bytes})),budgets:budgets.map(({route,gzip9Bytes,budget,withinBudget})=>({route,gzip9Bytes,budget,withinBudget}))}));
