import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {createRequire} from 'node:module';
const esbuild=createRequire('/workspace/sites/geoeasy/package.json')('esbuild');
import {execFileSync} from 'node:child_process';
const root='/workspace/sites/geoeasy', out='/workspace/work/lesson-media-20261207';
const files=fs.readdirSync(`${root}/dist/assets`).filter(x=>x.endsWith('.js'));
const graph={}, sizes={};
for(const name of files){
 const file=`assets/${name}`,bytes=fs.readFileSync(`${root}/dist/${file}`);
 sizes[file]=zlib.gzipSync(bytes,{level:9}).length;
 graph[file]=[];
}
await esbuild.build({entryPoints:files.map(f=>`${root}/dist/assets/${f}`),bundle:true,write:false,outdir:`${out}/unwritten`,format:'esm',logLevel:'silent',plugins:[{name:'record-imports',setup(build){build.onResolve({filter:/.*/},args=>{
 if(args.kind==='entry-point')return;
 if(args.kind==='import-statement'&&args.path.startsWith('.'))graph[`assets/${path.basename(args.importer)}`].push(path.posix.normalize(path.posix.join('assets',args.path)));
 return {path:args.path,external:true};
});}}]});
const entry=fs.readFileSync(`${root}/dist/index.html`,'utf8').match(/<script[^>]*src="\/([^\"]+)"/)[1];
const closure=(seeds)=>{const seen=new Set(), stack=[...seeds];while(stack.length){const f=stack.pop();if(seen.has(f))continue;if(!graph[f])throw Error(`Missing ${f}`);seen.add(f);stack.push(...graph[f]);}return [...seen];};
const byName=(prefix)=>{const values=Object.keys(graph).filter(f=>path.basename(f).startsWith(prefix+'-'));if(values.length!==1)throw Error(prefix+':'+values);return values[0];};
const pet=byName('RoamingMascot');
const budgets=[['/lop/6','GradePage',135000],['/atlat/g01','G01MapPage',200000],['/trai-dat-3d','EarthExplorePage',325000]].map(([route,prefix,budget])=>{
 // Artifact names are validated below; do not turn static byte sums into browser timings.
 const routeFile=byName(prefix), all=closure([entry,routeFile,pet]);
 const gzip9Bytes=all.reduce((sum,f)=>sum+sizes[f],0);
 return {route,gzip9Bytes,budget,withinBudget:gzip9Bytes<=budget,jsFiles:all};
});
const integrity=JSON.parse(fs.readFileSync(`${out}/source-integrity.json`,'utf8'));
if(integrity.protectedCount!==522||!integrity.allProtectedFilesUnchanged)throw Error('Protected source inventory must pass first');
const report={method:'Static import closures plus automatically mounted companion; gzip9 JS bytes only, not browser timing',budgets,protectedSourceFileCount:integrity.protectedCount};
fs.writeFileSync(`${out}/artifact-checks.json`,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));
if(budgets.some(x=>!x.withinBudget))process.exitCode=1;
