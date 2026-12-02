import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {createRequire} from 'node:module';import {createHash} from 'node:crypto';
const root='/workspace/sites/geoeasy',work='/workspace/work/mono-motion-20261202';
const deps=path.join(root,'node_modules/.pnpm'),pkg=fs.readdirSync(deps).find(name=>name.startsWith('postcss@'));
const postcss=createRequire(path.join(deps,pkg,'node_modules/postcss/package.json'))('postcss');
const artifact=JSON.parse(fs.readFileSync(path.join(work,'artifact.json'))),policy=JSON.parse(fs.readFileSync(path.join(work,'motion-policy.json')));
const files=Object.keys(artifact.buildFileHashes).filter(name=>name.endsWith('.css'));
const names=new Set(),tokens={site:false,device:false},duration={site:false,device:false};
for(const name of files){
 const bytes=fs.readFileSync(path.join(root,name));assert.equal(createHash('sha256').update(bytes).digest('hex'),artifact.buildFileHashes[name]);
 const ast=postcss.parse(bytes.toString());ast.walkAtRules('keyframes',rule=>names.add(rule.params));
 ast.walkRules(rule=>{
  let device=false;for(let parent=rule.parent;parent;parent=parent.parent)if(parent.type==='atrule'&&parent.name==='media'&&parent.params.includes('prefers-reduced-motion'))device=true;
  const site=rule.selector.includes('data-ge-motion')&&rule.selector.includes('reduced');
  const values={};rule.walkDecls(d=>{values[d.prop]=d.value;if(d.prop==='animation-duration'&&d.important&&parseFloat(d.value)<=.01){if(site)duration.site=true;if(device)duration.device=true;}});
  if(values['--ge-poster-art-scale']==='1'&&['0','0deg'].includes(values['--ge-tool-tilt'])){if(site)tokens.site=true;if(device)tokens.device=true;}
 });
}
for(const name of policy.newKeyframes)assert(names.has(name),name);
assert(tokens.site&&tokens.device&&duration.site&&duration.device);
const result={sourceCommit:artifact.sourceCommit,cssFiles:files.length,cssFileHashesVerified:files.length,newKeyframesPresent:policy.newKeyframes,reducedTransformTokens:tokens,reducedImportantDurations:duration,scope:'Production CSS parse and hash verification;not actual browser animation/layout/FPS'};
fs.writeFileSync(path.join(work,'production-css.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
