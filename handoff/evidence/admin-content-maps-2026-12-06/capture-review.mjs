import fs from 'node:fs';
import cp from 'node:child_process';
import crypto from 'node:crypto';
const root='/workspace/sites/geoeasy',base='7b332f0';
const sha=value=>crypto.createHash('sha256').update(value).digest('hex');
const changes=(before,after,path=[])=>{
 if(JSON.stringify(before)===JSON.stringify(after))return [];
 if(Array.isArray(before)&&Array.isArray(after)&&before.length===after.length)return before.flatMap((v,i)=>changes(v,after[i],[...path,i]));
 if(before&&after&&typeof before==='object'&&typeof after==='object'&&!Array.isArray(before)&&!Array.isArray(after))return [...new Set([...Object.keys(before),...Object.keys(after)])].flatMap(k=>changes(before[k],after[k],[...path,k]));
 return [{path,hasBefore:before!==undefined,hasAfter:after!==undefined,...(before!==undefined?{before}:{}),...(after!==undefined?{after}:{})}];
};
const banks={},lessonIds=[];
for(const grade of [6,7,8,9,10,11,12]){
 const file=`src/content/grades/grade${grade}.json`,oldBytes=cp.execFileSync('git',['show',`${base}:${file}`],{cwd:root}),before=JSON.parse(oldBytes),after=JSON.parse(fs.readFileSync(`${root}/${file}`));
 for(const lesson of after.lessons){
  const old=before.lessons.find(l=>l.lessonId===lesson.lessonId);
  if(JSON.stringify(old)!==JSON.stringify(lesson)){lesson.inquiryPath.updatedAt='2026-12-06';lessonIds.push(lesson.lessonId);}
 }
 fs.writeFileSync(`${root}/${file}`,JSON.stringify(after,null,2)+'\n');
 banks[grade]={file,baseFileSha256:sha(oldBytes),baseCanonicalSha256:sha(JSON.stringify(before)),currentFileSha256:sha(fs.readFileSync(`${root}/${file}`)),changes:changes(before,after)};
}
fs.writeFileSync(`${root}/src/utils/fixtures/administrativeContentReview.json`,JSON.stringify({baseCommit:base,reviewedAt:'2026-12-06',academicAcceptance:'in_review',lessonIds,banks},null,2)+'\n');
console.log(JSON.stringify({changedLessons:lessonIds.length,leafOrArrayChanges:Object.values(banks).reduce((s,b)=>s+b.changes.length,0)}));
