#!/usr/bin/env node
// Read-only asset/import-graph audit. No build, browser, install, network or Git.
// Uses the project's existing Rolldown AST parser through Vite's dependencies.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {gzipSync,brotliCompressSync,constants as zc} from 'node:zlib';

const here=path.dirname(new URL(import.meta.url).pathname);
const args=process.argv.slice(2);
const arg=(name,fallback)=>{const i=args.indexOf(name);return i<0?fallback:path.resolve(args[i+1]);};
const project=arg('--project','/workspace/sites/geoeasy');
const dist=arg('--dist',path.join(here,'U68-baseline-dist'));
const inputs=arg('--inputs',path.join(here,'U68-baseline-inputs'));
const out=arg('--out',path.join(here,'U68-baseline.json'));
const require=createRequire(path.join(project,'package.json'));
const viteRequire=createRequire(require.resolve('vite'));
const {parseAst}=await import(viteRequire.resolve('rolldown/parseAst'));
const {transformSync}=require('esbuild');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=(base,file)=>fs.readFileSync(path.join(base,file));
const walk=(dir,base=dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name),base):[path.relative(base,path.join(dir,e.name)).split(path.sep).join('/')]).sort();
const measures=b=>({rawBytes:b.length,gzip9Bytes:gzipSync(b,{level:9,mtime:0}).length,brotli11Bytes:brotliCompressSync(b,{params:{[zc.BROTLI_PARAM_QUALITY]:11}}).length});
const visit=(node,callback)=>{if(!node||typeof node!=='object')return;callback(node);for(const [key,value] of Object.entries(node)){if(['start','end','loc'].includes(key))continue;if(Array.isArray(value))value.forEach(n=>visit(n,callback));else if(value&&typeof value==='object')visit(value,callback);}};
const stringValue=node=>typeof node?.value==='string'?node.value:node?.type==='TemplateLiteral'&&node.expressions.length===0?node.quasis[0].value.cooked:undefined;
const list=walk(dist);
const files=Object.fromEntries(list.map(file=>{const b=read(dist,file);return [file,{sha256:sha(b),...(/\.(?:js|css|html|json|svg|txt)$/.test(file)?measures(b):{rawBytes:b.length})}];}));
const treeSha256=sha(Buffer.from(list.map(file=>`${file}\0${files[file].rawBytes}\0${files[file].sha256}\n`).join('')));
const html=read(dist,'index.html').toString();
const moduleEntry=html.match(/<script[^>]+type="module"[^>]+src="([^"]+)"/)?.[1]?.replace(/^\//,'');
if(!moduleEntry)throw new Error('Module entry missing');
const initialCSS=[...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map(m=>m[1].replace(/^\//,''));
const initialPreloads=[...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map(m=>m[1].replace(/^\//,''));
const resolveImport=(file,spec)=>spec.startsWith('.')?path.posix.normalize(path.posix.join(path.posix.dirname(file),spec)):spec.replace(/^\//,'');
const graph={};
for(const file of list.filter(file=>file.endsWith('.js'))){
  const ast=parseAst(read(dist,file).toString());
  const statics=new Set(),dynamics=new Set(),preloadGroups=[],unresolvedDynamicImports=[];
  let preloadMap=[];
  visit(ast,node=>{
    if(['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration'].includes(node.type)&&node.source?.value)statics.add(resolveImport(file,node.source.value));
    if(node.type==='ImportExpression'){const spec=stringValue(node.source);if(spec!==undefined)dynamics.add(resolveImport(file,spec));else unresolvedDynamicImports.push({start:node.start,end:node.end,sourceNodeType:node.source?.type});}
    if(node.type==='AssignmentExpression'&&node.left?.type==='MemberExpression'&&node.left.property?.name==='f'&&node.right?.type==='ArrayExpression'&&node.right.elements.every(e=>typeof e.value==='string'))preloadMap=node.right.elements.map(e=>e.value);
  });
  visit(ast,node=>{
    if(node.type!=='CallExpression'||!node.arguments?.[1])return;
    const second=node.arguments[1];
    if(second.type!=='CallExpression'||second.callee?.name!=='__vite__mapDeps')return;
    const indices=second.arguments?.[0]?.elements?.map(e=>e.value);
    if(!indices)return;
    const imports=[];visit(node.arguments[0],n=>{if(n.type==='ImportExpression'&&stringValue(n.source)!==undefined)imports.push(resolveImport(file,stringValue(n.source)));});
    for(const target of imports)preloadGroups.push({target,files:indices.map(i=>preloadMap[i]).filter(Boolean)});
  });
  graph[file]={staticImports:[...statics].sort(),dynamicImports:[...dynamics].sort(),unresolvedDynamicImports,preloadGroups};
}
for(const [file,g]of Object.entries(graph))for(const target of [...g.staticImports,...g.dynamicImports,...g.preloadGroups.flatMap(group=>group.files)])if(!files[target])throw new Error(`Missing emitted dependency: ${file} -> ${target}`);
const closure=roots=>{const seen=new Set();const add=file=>{if(seen.has(file))return;seen.add(file);if(graph[file])graph[file].staticImports.forEach(add);};roots.forEach(add);return [...seen].sort();};
const sum=names=>names.reduce((acc,name)=>{const f=files[name];if(!f)throw new Error(`Missing dependency: ${name}`);for(const key of ['rawBytes','gzip9Bytes','brotli11Bytes'])acc[key]+=(f[key]??0);return acc;},{rawBytes:0,gzip9Bytes:0,brotli11Bytes:0});
const entryFiles=closure([moduleEntry,...initialPreloads]);
const routes=[['/',null],['/cap-hoc/thcs','LevelPage-'],['/lop/6','GradePage-'],['/lop/6/geo6-b01','LessonDetailPage-'],['/on-tap','ReviewPage-'],['/atlat/g01','G01MapPage-'],['/trai-dat-3d','EarthExplorePage-'],['/thu-vien-3d','ThreeDLibraryPage-'],['/mo-hinh-3d/trai-dat','EarthSystemsPage-']].map(([route,prefix])=>{
  const routeModule=prefix?list.find(file=>path.posix.basename(file).startsWith(prefix)&&file.endsWith('.js')):null;
  if(prefix&&!routeModule)throw new Error(`Route chunk missing: ${prefix}`);
  const js=closure([...entryFiles,...(routeModule?[routeModule]:[])]);
  const routePreload=routeModule?graph[moduleEntry].preloadGroups.find(g=>g.target===routeModule)?.files??[]:[];
  const css=[...new Set([...initialCSS,...routePreload.filter(file=>file.endsWith('.css'))])].sort();
  return {route,routeModule,jsFiles:js,jsBytes:sum(js),additionalJSFiles:js.filter(file=>!entryFiles.includes(file)),additionalJSBytes:sum(js.filter(file=>!entryFiles.includes(file))),cssFiles:css,cssBytes:sum(css),deferredFeatureDynamicImports:[...new Set(js.filter(file=>!entryFiles.includes(file)).flatMap(file=>graph[file]?.dynamicImports??[]))].filter(file=>!js.includes(file)).sort()};
});
const sourceFiles=[...walk(path.join(inputs,'src')).map(file=>`src/${file}`),...['package.json','pnpm-lock.yaml','vite.config.ts','index.html','AGENTS.md','handoff/LATEST_RELEASE.json','handoff/evidence/u65-u66/publication.json','handoff/evidence/u65-u66/artifact-receipt.json','handoff/evidence/u65-u66/source-integrity.json'].filter(file=>fs.existsSync(path.join(inputs,file)))].sort();
const inputHashes=Object.fromEntries(sourceFiles.map(file=>[file,sha(read(inputs,file))]));
const banks=[];
for(let grade=6;grade<=12;grade++){
  const file=`src/content/grades/grade${grade}.json`,b=read(inputs,file),j=JSON.parse(b);
  const minJSON=Buffer.from(JSON.stringify(j));
  const proxyJS=Buffer.from(transformSync(`export default ${minJSON.toString()}`,{loader:'js',format:'esm',minify:true,charset:'utf8',target:'es2022'}).code);
  banks.push({grade,file,sha256:sha(b),sourceJSONBytes:b.length,minifiedJSON:measures(minJSON),isolatedModuleProxy:measures(proxyJS),counts:{lessons:j.lessons.length,mcq:j.mcq.length,caseStudies:j.caseStudies.length,examScopes:j.examScopes.length}});
}
const glbPath='assets/geoeasy/earth.glb',glb=read(dist,glbPath),chunks=[];
let offset=12,gltf,bin;
if(glb.readUInt32LE(0)!==0x46546c67||glb.readUInt32LE(4)!==2||glb.readUInt32LE(8)!==glb.length)throw new Error('Invalid GLB header');
while(offset<glb.length){const length=glb.readUInt32LE(offset),type=glb.readUInt32LE(offset+4);chunks.push({type:type===0x4e4f534a?'JSON':type===0x004e4942?'BIN':type,byteLength:length});const payload=glb.subarray(offset+8,offset+8+length);if(type===0x4e4f534a)gltf=JSON.parse(payload.toString());if(type===0x004e4942)bin=payload;offset+=8+length;}
const jpegInfo=b=>{if(b.readUInt16BE(0)!==0xffd8)throw new Error('Not JPEG');let i=2;const metadata=[];while(i<b.length){if(b[i]!==255){i++;continue;}while(b[i]===255)i++;const marker=b[i++];if(marker===0xda||marker===0xd9)break;if(marker===0x01||marker>=0xd0&&marker<=0xd7)continue;const len=b.readUInt16BE(i);if(marker>=0xe0&&marker<=0xef||marker===0xfe)metadata.push({marker:`0x${marker.toString(16)}`,bytes:len+2});if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)){return {height:b.readUInt16BE(i+3),width:b.readUInt16BE(i+5),channels:b[i+7],metadata};}i+=len;}return {metadata};};
const images=(gltf.images??[]).map((im,index)=>{const v=gltf.bufferViews[im.bufferView],bytes=bin.subarray(v.byteOffset??0,(v.byteOffset??0)+v.byteLength),dimensions=im.mimeType==='image/jpeg'?jpegInfo(bytes):{};return {index,mimeType:im.mimeType,bufferView:im.bufferView,byteLength:v.byteLength,sha256:sha(bytes),...dimensions,estimatedRGBA8BaseBytes:dimensions.width?dimensions.width*dimensions.height*4:undefined,estimatedRGBA8WithFullMipChainBytes:dimensions.width?Math.round(dimensions.width*dimensions.height*4*4/3):undefined};});
const imageViews=new Set((gltf.images??[]).map(im=>im.bufferView));
const geometryBytes=gltf.bufferViews.filter((_,i)=>!imageViews.has(i)).reduce((n,v)=>n+v.byteLength,0);
const primitiveStats=gltf.meshes.flatMap((mesh,meshIndex)=>mesh.primitives.map((p,primitiveIndex)=>{const position=gltf.accessors[p.attributes.POSITION],idx=p.indices===undefined?null:gltf.accessors[p.indices];return {meshIndex,primitiveIndex,mode:p.mode??4,vertices:position.count,indexCount:idx?.count??null,indexComponentType:idx?.componentType??null,triangles:(p.mode??4)===4?(idx?.count??position.count)/3:null};}));
const priorIntegrity=JSON.parse(read(inputs,'handoff/evidence/u65-u66/source-integrity.json'));
const protectedInputs=Object.entries(priorIntegrity.unchangedSha256).map(([file,expectedSha256])=>({file,expectedSha256,actualSha256:file==='public/assets/geoeasy/earth.glb'?files[glbPath].sha256:inputHashes[file],matches:(file==='public/assets/geoeasy/earth.glb'?files[glbPath].sha256:inputHashes[file])===expectedSha256}));
const release=JSON.parse(read(inputs,'handoff/LATEST_RELEASE.json'));
const receipt=JSON.parse(read(inputs,'handoff/evidence/u65-u66/artifact-receipt.json'));
const result={schemaVersion:1,createdAt:new Date().toISOString(),method:{snapshotDist:dist,snapshotInputs:inputs,parser:'Existing rolldown/parseAst resolved through vite; complete ESTree import/export/import-expression scan',compression:'Node zlib gzip level 9, Brotli quality 11, each file separately; route totals sum separately compressed files',coldRouteDefinition:'HTML module entry + modulepreloads + static transitive closure of selected React.lazy route; excludes follow-on dynamic imports, mount-time effects, images, fonts, tiles and GLB',timing:'No browser, WebGL, network transfer, FPS, CPU/GPU duration or device performance measured',proxy:'isolatedModuleProxy is esbuild minified ESM from the exact grade JSON; an estimate for possible per-grade chunks, not a produced Vite route or verified saving'},baselineIdentity:{siteVersion:release.siteVersion,sourceCommit:release.sourceCommit,recordedArchiveSha256:release.archiveSha256,recordedNativeContentHash:release.siteArchiveContentHash,distFileCount:list.length,recordedArchiveFileCount:receipt.fileCount,distTreeSha256:treeSha256,treeHashEncoding:'SHA256(sorted relative-path + NUL + decimal file bytes + NUL + file SHA256 + LF)',matchingProtectedInputs:protectedInputs.filter(x=>x.matches).length,totalProtectedInputs:protectedInputs.length,identityLimit:'Release metadata/receipt identify Site v49; local dist does not carry sourceCommit or a per-file published manifest. The new tree hash fixes these bytes for before/after comparison, and is not a claim of independently matching the live deployment.'},totals:{allFilesRawBytes:list.reduce((n,f)=>n+files[f].rawBytes,0),allJS:sum(list.filter(f=>f.endsWith('.js'))),allCSS:sum(list.filter(f=>f.endsWith('.css'))),initialHTML:files['index.html']},entry:{module:moduleEntry,htmlModulePreloads:initialPreloads,staticJSFiles:entryFiles,jsBytes:sum(entryFiles),cssFiles:initialCSS,cssBytes:sum(initialCSS)},routes,largestJS:list.filter(f=>f.endsWith('.js')).sort((a,b)=>files[b].rawBytes-files[a].rawBytes).slice(0,12).map(file=>({file,...files[file]})),files,graph,banks,glb:{file:glbPath,sha256:files[glbPath].sha256,rawBytes:glb.length,chunks,buffers:gltf.buffers,bufferViews:gltf.bufferViews,images,imageBytes:images.reduce((n,im)=>n+im.byteLength,0),geometryBytes,imagePercent:images.reduce((n,im)=>n+im.byteLength,0)/glb.length*100,primitiveStats,meshes:gltf.meshes.length,materials:gltf.materials.length,textures:gltf.textures.length,requiredExtensions:gltf.extensionsRequired,asset:gltf.asset,geometryCompressionUpperBoundPercent:geometryBytes/glb.length*100,losslessUint16IndexPotentialSavingsBytes:primitiveStats.reduce((n,p)=>n+(p.indexComponentType===5125&&p.vertices<=65536?p.indexCount*2:0),0),gpuMemoryLimit:'RGBA8 arithmetic only; actual browser decode, WebGL MAX_TEXTURE_SIZE, resizing, storage format, copies and GPU allocations were not measured.'},protectedInputs,inputHashes};
fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({out,distTreeSha256:treeSha256,files:list.length,entry:result.entry.jsBytes,routes:routes.map(r=>({route:r.route,...r.jsBytes})),glb:{rawBytes:glb.length,imageBytes:result.glb.imageBytes,imagePercent:result.glb.imagePercent,images}},null,2));
