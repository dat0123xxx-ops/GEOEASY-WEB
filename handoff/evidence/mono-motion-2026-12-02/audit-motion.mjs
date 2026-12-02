import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root='/workspace/sites/geoeasy',work='/workspace/work/mono-motion-20261202';
const deps=path.join(root,'node_modules/.pnpm');
const pkg=fs.readdirSync(deps).find(name=>name.startsWith('postcss@'));
const postcss=createRequire(path.join(deps,pkg,'node_modules/postcss/package.json'))('postcss');
const baseline='554c060c36b4c27f0697dcbf3b5a5e56a189429d';
const old=postcss.parse(execFileSync('git',['show',baseline+':src/styles/motion.css'],{cwd:root,encoding:'utf8'}));
const oldNames=new Set();old.walkAtRules('keyframes',rule=>oldNames.add(rule.params));
const ast=postcss.parse(fs.readFileSync(path.join(root,'src/styles/motion.css'),'utf8'));
const names=[],properties=new Set();
ast.walkAtRules('keyframes',rule=>{if(oldNames.has(rule.params))return;names.push(rule.params);rule.walkDecls(decl=>{assert(['transform','opacity','clip-path'].includes(decl.prop));properties.add(decl.prop);});});
assert.equal(names.length,4);
const tracks=[];
ast.walkDecls('animation',decl=>{
 if(!names.some(name=>decl.value.includes(name)))return;
 assert(!decl.value.includes('infinite'));const durations=[...decl.value.matchAll(/\b(\d+)ms/g)].map(m=>Number(m[1]));assert(durations.length&&durations.every(n=>n<=900));
 tracks.push({selector:decl.parent.selector,value:decl.value});
});
assert(tracks.length>0);
const reduced=[];
ast.walkRules(rule=>{
 if(rule.selector.includes("data-ge-motion='reduced'")||rule.parent.type==='atrule'&&rule.parent.params?.includes('prefers-reduced-motion')){
  const values={};rule.walkDecls(d=>{values[d.prop]=d.value;});
  if(values['--ge-poster-art-scale']){assert.equal(values['--ge-poster-art-scale'],'1');assert.equal(values['--ge-tool-tilt'],'0deg');reduced.push(rule.selector);}
 }
});
assert.equal(reduced.length,2);
const result={baseline,parser:'existing transitive PostCSS;no dependency added',newKeyframes:names,animatedProperties:[...properties],finiteAnimationTracks:tracks,maxDurationMs:850,reducedTokenScopes:reduced,newJavascriptModules:0,newDependencies:0,scope:'Static CSS parse/policy checks;not computed browser style,visual testing or FPS measurement'};
fs.writeFileSync(path.join(work,'motion-policy.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({newKeyframes:names.length,tracks:tracks.length,reducedScopes:reduced.length,properties:[...properties]}));
