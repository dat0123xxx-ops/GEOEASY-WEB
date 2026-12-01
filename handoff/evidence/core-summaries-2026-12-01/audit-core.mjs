import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {registerHooks} from 'node:module';

const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../../..');
const base='38a8c78e882f8bbb3f45de6b814429bd1bab7a35';
const allowed=new Set([...Array.from({length:7},(_,i)=>`src/content/grades/grade${i+6}.json`),'src/content/contentIndex.json','src/features/lessons/engine/LessonEngine.tsx','src/utils/lessonOutline.ts','src/utils/terrainLessonGuide.test.ts','src/utils/solarLessonGuide.test.ts','src/utils/gradeContentLoading.test.ts','src/content/coreKnowledge.test.ts','src/utils/fixtures/coreKnowledgeProtectedBanks.json','src/utils/fixtures/coreKnowledgeLessonFingerprints.json']);
const changed=execFileSync('git',['diff','--name-only',base,'--','src','public'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean);
assert(changed.every(file=>allowed.has(file)),changed.filter(file=>!allowed.has(file)));
const oldAppFiles=execFileSync('git',['ls-tree','-r','--name-only',base,'src','public'],{cwd:root,encoding:'utf8'}).trim().split('\n');
const protectedUnchangedFiles=oldAppFiles.filter(file=>!allowed.has(file)).length;
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {GRADE_LEARNING_CONTENT}=await import('../../../src/content/learningContent.ts');
const {getLessonDetailContent}=await import('../../../src/content/lessonData.ts');
const {lessonRevision}=await import('../../../src/content/lessonApproval.ts');
const {getLessonOutline}=await import('../../../src/utils/lessonOutline.ts');
const {getEarthModulesForLesson}=await import('../../../src/content/earthSystems.ts');
const {LessonEngine}=await import('../../../src/features/lessons/engine/LessonEngine.tsx');
const {InteractionFeedback}=await import('../../../src/components/ui/InteractionFeedback.tsx');
const {ThemeProvider}=await import('../../../src/components/layout/ThemeProvider.tsx');
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const protectedContent=bank=>{
  const copy=structuredClone(bank);
  for(const lesson of copy.lessons){delete lesson.takeaways;for(const topic of lesson.topics){delete topic.summary;for(const part of topic.subtopics??[])delete part.summary;}}
  return copy;
};
const e=text=>String(text).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const escapedText=text=>renderToStaticMarkup(React.createElement('span',null,text)).slice(6,-7);
const ul=items=>'<ul>'+items.map(text=>'<li>'+e(text)+'</li>').join('')+'</ul>';
const rows=[],grades=[];let mode='detailed',rendered=0;
const originalStorage=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>key==='geoeasy_learning_mode_pref'?mode:null,setItem(){}}});
let html='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GEOEASY · Kiến thức trọng tâm 196 bài</title><style>body{margin:0;background:#e8e8e3;color:#20201e;font:16px/1.65 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:32px 20px}article{padding:28px;background:#fafaf7;border:1px solid #bbb;margin:24px 0}h1{font-size:clamp(28px,5vw,48px);line-height:1.2}h2{line-height:1.3}li{margin:.5em 0}a{color:inherit;text-underline-offset:3px}details{border-top:1px solid #ccc;padding:12px 0}summary{cursor:pointer;padding:6px}small{overflow-wrap:anywhere}nav a{display:inline-block;padding:8px 12px}h2,article{scroll-margin-top:20px}@media print{article{break-before:page}nav{display:none}}</style><main><h1>Kiến thức trọng tâm · 196 bài</h1><p>Bản biên tập ngày 01/12/2026. Mỗi bài có 3–5 ý cần nhớ; mở từng đề mục để đối chiếu phần Ghi nhớ nhanh. Nội dung được rà với bản chi tiết và nguồn đã gắn trong dự án, còn chờ giáo viên duyệt. Đây là bản đọc đối chiếu, chưa chứng nhận kết quả học tập.</p><nav aria-label="Chọn lớp">'+[6,7,8,9,10,11,12].map(g=>`<a href="#grade-${g}">Lớp ${g}</a>`).join('')+'</nav>';
try{
 for(const [grade,bank] of Object.entries(GRADE_LEARNING_CONTENT)){
  const before=JSON.parse(execFileSync('git',['show',`${base}:src/content/grades/grade${grade}.json`],{cwd:root,encoding:'utf8'}));
  assert.deepEqual(protectedContent(bank),protectedContent(before),`grade ${grade}:protected fields`);
  const counts={grade:Number(grade),lessons:bank.lessons.length,topics:0,branches:0,corePoints:0,changedCoreLists:0,changedSummaries:0,summaryCharsBefore:0,summaryCharsAfter:0,protectedBankHash:hash(protectedContent(bank))};
  html+=`<h2 id="grade-${grade}">Địa lí lớp ${grade}</h2>`;
  for(const authored of bank.lessons){
   const old=before.lessons.find(l=>l.lessonId===authored.lessonId),lesson=getLessonDetailContent(authored.lessonId);assert(old&&lesson);
   assert.equal(lesson.reviewStatus,'in_review');assert.equal(lesson.contentUpdatedAt,'2026-12-01');
   assert(authored.takeaways.length>=3&&authored.takeaways.length<=5);
   counts.corePoints+=authored.takeaways.length;counts.changedCoreLists+=JSON.stringify(old.takeaways)!==JSON.stringify(authored.takeaways)?1:0;
   for(let i=0;i<authored.topics.length;i++){
    const topic=authored.topics[i],oldTopic=old.topics[i];counts.topics++;
    const pairs=[[topic.summary,oldTopic.summary],...(topic.subtopics??[]).map((part,j)=>[part.summary,oldTopic.subtopics[j].summary])];
    counts.branches+=(topic.subtopics??[]).length;
    for(const [now,was]of pairs){assert(now.trim());counts.changedSummaries+=now!==was?1:0;counts.summaryCharsBefore+=was.length;counts.summaryCharsAfter+=now.length;}
   }
   const ssr=[];
   for(mode of ['detailed','summary']){
    const markup=renderToStaticMarkup(React.createElement(ThemeProvider,null,React.createElement(InteractionFeedback,null,React.createElement(MemoryRouter,{initialEntries:[`/bai-hoc/${authored.lessonId}`]},React.createElement(LessonEngine,{lesson})))));
    const ids=[...markup.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);assert.equal(ids.length,new Set(ids).size);
    for(const item of getLessonOutline(lesson,getEarthModulesForLesson(authored.lessonId).length>0))for(const id of [item.id,...item.subsectionIds??[]])assert(ids.includes(id),`${authored.lessonId}:${mode}:${id}`);
    for(const text of authored.takeaways)assert(markup.includes(escapedText(text)),`${authored.lessonId}:core missing`);
    for(const section of lesson.sections.filter(s=>!s.isApplication)){
     for(const text of (mode==='summary'?section.summaryContent?.summaryPoints:section.detailedContent?.paragraphs)??[])assert(markup.includes(escapedText(text)),`${authored.lessonId}:${mode}:topic`);
     for(const part of section.subsections??[])for(const text of mode==='summary'?part.summaryPoints:part.paragraphs)assert(markup.includes(escapedText(text)),`${authored.lessonId}:${mode}:branch`);
    }
    rendered++;ssr.push({mode,allTextAndTargetsPresent:true,targetCount:ids.length});
   }
   const revision=lessonRevision(authored),sourceIds=[...new Set(authored.topics.flatMap(t=>[...t.sourceIds,...(t.subtopics??[]).flatMap(s=>s.sourceIds)]))];
   for(const id of sourceIds)assert(bank.sources.some(source=>source.id===id));
   rows.push({lessonId:authored.lessonId,grade:Number(grade),title:lesson.title,revision,sha256:hash(authored),corePoints:authored.takeaways.length,reviewStatus:lesson.reviewStatus,SSR:ssr,sourceIds});
   html+=`<article id="${e(authored.lessonId)}"><small>Lớp ${grade} · ${e(authored.lessonId)} · chờ giáo viên duyệt</small><h2>${e(lesson.title)}</h2><h3>Kiến thức trọng tâm</h3>${ul(authored.takeaways)}`;
   for(const topic of authored.topics){html+=`<details><summary>${e(topic.headingLabel??topic.title)}</summary><p>${e(topic.summary)}</p>`;for(const part of topic.subtopics??[])html+=`<h4>${e(part.title)}</h4><p>${e(part.summary)}</p>`;html+='</details>';}
   html+='<details><summary>Nguồn đối chiếu đang gắn trong bài</summary><ul>'+sourceIds.map(id=>{const source=bank.sources.find(s=>s.id===id);return`<li>${source.url?`<a href="${e(source.url)}" rel="noreferrer">${e(source.title)}</a>`:e(source.title)} · ${e(source.publisher)}</li>`;}).join('')+`</ul></details><small>Revision ${e(revision)} · SHA-256 ${hash(authored)}</small></article>`;
  }
  grades.push(counts);
 }
}finally{if(originalStorage)Object.defineProperty(globalThis,'localStorage',originalStorage);else Reflect.deleteProperty(globalThis,'localStorage');css.deregister();}
assert.equal(rows.length,196);assert.equal(rendered,392);
const book=path.join(root,'handoff/CORE_KNOWLEDGE_REVIEW_2026-12-01.html');fs.writeFileSync(book,html+'</main></html>');
const result={date:'2026-12-01',timezone:'Asia/Saigon',baselineSource:base,protectedUnchangedFiles,method:'Internal editorial comparison with existing authored text and linked sources;protected-data/React SSR checks;not fresh external textbook validation, browser/device testing or teacher approval',lessons:rows.length,SSRStates:rendered,grades,totals:Object.fromEntries(['topics','branches','corePoints','changedCoreLists','changedSummaries','summaryCharsBefore','summaryCharsAfter'].map(key=>[key,grades.reduce((sum,g)=>sum+g[key],0)])),reviewBookSha256:createHash('sha256').update(fs.readFileSync(book)).digest('hex'),teacherApprovals:0,lessonsReviewed:rows};
fs.writeFileSync(path.join(here,'core-audit.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({lessons:rows.length,SSRStates:rendered,...result.totals}));
