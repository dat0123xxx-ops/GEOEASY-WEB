import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {registerHooks} from 'node:module';

const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../../..');
const baseline='86eef80e8eec4fcb10f0d4cdc6518bcf8669a78a';
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,context)});
const {GRADE_LEARNING_CONTENT}=await import('../../../src/content/learningContent.ts');
const {getLessonDetailContent}=await import('../../../src/content/lessonData.ts');
const {lessonRevision}=await import('../../../src/content/lessonApproval.ts');
const {getLessonOutline}=await import('../../../src/utils/lessonOutline.ts');
const {getEarthModulesForLesson}=await import('../../../src/content/earthSystems.ts');
const {unlockedInquiryFixture}=await import('../../../src/utils/fixtures/unlockedInquiryFixture.ts');
const {INQUIRY_STORAGE_KEY}=await import('../../../src/utils/lessonInquiry.ts');
const {LessonEngine}=await import('../../../src/features/lessons/engine/LessonEngine.tsx');
const {ThemeProvider}=await import('../../../src/components/layout/ThemeProvider.tsx');
const {InteractionFeedback}=await import('../../../src/components/ui/InteractionFeedback.tsx');
const {LessonStudyPoints}=await import('../../../src/features/lessons/engine/LessonStudyPoints.tsx');
const {hasLessonText,lessonVisibleText}=await import('../../../src/utils/fixtures/lessonVisibleText.ts');
const pointStats={summary:{points:0,words:0,maxWords:0},detailed:{points:0,words:0,maxWords:0}};
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const e=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const escaped=value=>renderToStaticMarkup(React.createElement('span',null,value)).slice(6,-7);
const list=items=>renderToStaticMarkup(React.createElement(LessonStudyPoints,{items}));
const protectedBank=bank=>structuredClone(bank);
const questionHtml=(q,kind)=>`<div class="question"><h4>${e(kind)}</h4>${q.preparation?`<aside><strong>Đọc gợi mở</strong><p>${e(q.preparation)}</p></aside>`:''}<p>${e(q.prompt)}</p><ol type="A">${q.options.map(o=>'<li>'+e(o.text)+'</li>').join('')}</ol><details><summary>Đáp án và căn cứ để người duyệt đối chiếu</summary><p><strong>${e(q.answer)}</strong> · ${e(q.explanation)}</p>${q.hint?'<p>Gợi ý khi sai: '+e(q.hint)+'</p>':''}</details></div>`;
const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
const unlockedSnapshot=unlockedInquiryFixture(INQUIRY_STORAGE_KEY);
let unlocked=false,mode='summary',states=0;
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>key===INQUIRY_STORAGE_KEY?(unlocked?unlockedSnapshot:null):(key==='geoeasy_inquiry_mode_pref_v1'||key==='geoeasy_learning_mode_pref')?mode:null,setItem(){}}});
const rows=[],grades=[];
let html='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GEOEASY · Bộ đối chiếu học qua câu hỏi</title><style>body{margin:0;background:#e8e8e3;color:#20201e;font:16px/1.65 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:32px 20px}article{padding:28px;background:#fafaf7;border:1px solid #aaa;margin:24px 0}h1{font-size:clamp(28px,5vw,48px);line-height:1.2}h2,h3{line-height:1.4}li{margin:8px 0}details{padding:12px 0}summary{cursor:pointer;min-height:44px}a{color:inherit;text-underline-offset:3px}small{overflow-wrap:anywhere}.question{padding:20px;border:1px solid #bbb;margin:20px 0}nav a{display:inline-block;padding:8px 12px}article,h2{scroll-margin-top:24px}@media print{article{break-before:page}nav{display:none}}</style></head><body><main><h1>Kiến thức theo từng ý · Bộ đối chiếu 196 bài</h1><p>Bản trình bày kiến thức ngày 02/12/2026. Kiến thức của 196 bài được chia thành các ý ngắn, tối đa 35 từ mỗi ý, giữ đủ từ ngữ, số liệu, đơn vị và điều kiện từ nội dung gốc. Câu hỏi và revision nội dung của bản v77 giữ nguyên; đây là bộ đối chiếu cách trình bày, chưa thay cho nghiệm thu trên học sinh/thiết bị thật. Câu mở khóa có thông tin trước câu hỏi, gợi ý chủ động và hướng dẫn sau hai lần chưa đúng; không tính điểm. Chỉ tự chọn và kiểm tra đúng mới mở phần học. Giữ đề mục SGK, kiến thức ngắn theo từng phần, ví dụ và câu ôn. Đây là tài liệu đối chiếu cho người soạn/duyệt, có đáp án; luồng học trên website chỉ mở nội dung đề mục sau khi học sinh trả lời đúng câu dẫn dắt.</p><p>Mỗi bài có 3 câu ôn nếu phần kiến thức chính dưới 600 từ, 4 câu từ 600 đến dưới 1.000 từ, 5 câu từ 1.000 từ trở lên, tính cả body các nhánh theo khoảng trắng. Câu hỏi mở khóa và câu ôn được tính riêng; kết quả chưa chứng nhận hiệu quả học tập hoặc mức độ thành thạo.</p><nav aria-label="Chọn lớp">'+[6,7,8,9,10,11,12].map(g=>`<a href="#grade-${g}">Lớp ${g}</a>`).join('')+'</nav>';
try{
 for(const [grade,bank]of Object.entries(GRADE_LEARNING_CONTENT)){
  const old=JSON.parse(execFileSync('git',['show',`${baseline}:src/content/grades/grade${grade}.json`],{cwd:root,encoding:'utf8'}));
  assert.deepEqual(protectedBank(bank),protectedBank(old),`grade ${grade}:legacy fields`);
  const counts={grade:Number(grade),lessons:bank.lessons.length,topics:0,branches:0,entryQuestions:0,reviewQuestions:0,keyIdeas:0,examples:0,threeQuestions:0,fourQuestions:0,fiveQuestions:0,protectedBankHash:hash(protectedBank(bank))};
  html+=`<h2 id="grade-${grade}">Địa lí lớp ${grade}</h2>`;
  for(const authored of bank.lessons){
   const lesson=getLessonDetailContent(authored.lessonId),inquiry=authored.inquiryPath;assert(lesson&&inquiry);
   assert.equal(lesson.reviewStatus,'in_review');assert.equal(lesson.contentUpdatedAt,'2026-12-02');
   assert.equal(inquiry.sections.length,authored.topics.length);
   counts.topics+=authored.topics.length;counts.branches+=authored.topics.reduce((n,t)=>n+(t.subtopics??[]).length,0);
   counts.entryQuestions+=inquiry.sections.length;counts.reviewQuestions+=inquiry.reviewQuestions.length;
   counts.keyIdeas+=inquiry.sections.reduce((n,s)=>n+s.keyIdeas.length,0);counts.examples+=inquiry.sections.filter(s=>s.example).length;
   assert([3,4,5].includes(inquiry.reviewQuestions.length));counts[inquiry.reviewQuestions.length===3?'threeQuestions':inquiry.reviewQuestions.length===4?'fourQuestions':'fiveQuestions']++;
   const checks=[];
   for(unlocked of [false,true])for(mode of ['summary','detailed']){
    const markup=renderToStaticMarkup(React.createElement(ThemeProvider,null,React.createElement(InteractionFeedback,null,React.createElement(MemoryRouter,{initialEntries:[`/lop/${grade}/${authored.lessonId}`]},React.createElement(LessonEngine,{lesson})))));
    const ids=[...markup.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);assert.equal(ids.length,new Set(ids).size,`${authored.lessonId}:duplicate IDs`);
    for(const item of getLessonOutline(lesson,getEarthModulesForLesson(authored.lessonId).length>0))for(const id of [item.id,...item.subsectionIds??[]])assert(ids.includes(id),`${authored.lessonId}:${unlocked}:${mode}:${id}`);
    for(const section of lesson.sections.filter(s=>!s.isApplication)){
     assert(section.entryQuestion);
     assert(markup.includes(escaped(section.entryQuestion.prompt)));
     assert(section.entryQuestion.preparation);assert(markup.includes(escaped(section.entryQuestion.preparation)));
     assert(markup.indexOf(escaped(section.entryQuestion.preparation))<markup.indexOf(escaped(section.entryQuestion.prompt)));
     for(const option of section.entryQuestion.options)assert(markup.includes(escaped(option.text)));
     if(unlocked){
      for(const text of (mode==='summary'?section.summaryContent?.summaryPoints:section.detailedContent?.paragraphs)??[])assert(hasLessonText(markup,text),`${authored.lessonId}:main text`);
      for(const part of section.subsections??[])for(const text of mode==='summary'?part.summaryPoints:part.paragraphs)assert(hasLessonText(markup,text),`${authored.lessonId}:${mode}:branch text ${text}`);
      if(section.example)assert(hasLessonText(markup,section.example));
     }
    }
    if(unlocked){for(const group of markup.matchAll(/<ul class="ge-study-points[^"]*">([\s\S]*?)<\/ul>/g))for(const item of group[1].matchAll(/<li>([\s\S]*?)<\/li>/g)){const words=lessonVisibleText(item[1]).split(/\s+/).length;assert(words<=35,lesson.lessonId+':long rendered point');pointStats[mode].points++;pointStats[mode].words+=words;pointStats[mode].maxWords=Math.max(pointStats[mode].maxWords,words);}assert(markup.includes('id="heading-activities"'));for(const q of inquiry.reviewQuestions)assert(markup.includes(escaped(q.prompt)));}
    else{assert(!markup.includes('class="ge-lesson-unlocked"'));assert(!markup.includes('class="ge-lesson-example"'));assert(!markup.includes('id="heading-activities"'));assert(!markup.includes('data-outcome="correct"'));assert.equal((markup.match(/data-locked="true"/g)??[]).length,authored.topics.length);}
    states++;checks.push({unlocked,mode,allAnchorsPresent:true,uniqueIds:ids.length,expectedTextAndVisibility:true});
   }
   const revision=lessonRevision(authored),sourceIds=[...new Set([...authored.topics.flatMap(t=>[...t.sourceIds,...(t.subtopics??[]).flatMap(s=>s.sourceIds)]),...inquiry.sections.flatMap(s=>s.question.sourceIds),...inquiry.reviewQuestions.flatMap(q=>q.sourceIds)])];
   for(const id of sourceIds)assert(bank.sources.some(s=>s.id===id));
   rows.push({lessonId:lesson.lessonId,grade:Number(grade),title:lesson.title,revision,sha256:hash(authored),entryQuestions:inquiry.sections.length,reviewQuestions:inquiry.reviewQuestions.length,reviewStatus:lesson.reviewStatus,SSR:checks,sourceIds});
   html+=`<article id="${e(lesson.lessonId)}"><small>Lớp ${grade} · ${e(lesson.lessonId)} · chờ giáo viên duyệt</small><h2>${e(lesson.title)}</h2>`;
   for(let i=0;i<authored.topics.length;i++){
    const topic=authored.topics[i],part=inquiry.sections[i];assert.equal(topic.id,part.sectionId);
    html+=`<h3>${e(topic.headingLabel??topic.title)}</h3>${questionHtml(part.question,'Câu dẫn dắt trước đề mục')}<h4>Ý chính sau mở khóa</h4>${list(part.keyIdeas)}`;
    for(const sub of topic.subtopics??[])html+=`<h4>${e(sub.title)}</h4>${list([sub.summary])}`;
    if(part.example)html+=`<aside><h4>Ví dụ minh họa</h4>${list([part.example])}</aside>`;
    html+=`<details><summary>Giải thích đầy đủ của đề mục và các nhánh</summary>${list([topic.body])}`+(topic.subtopics??[]).map(sub=>`<h4>${e(sub.title)}</h4>${list([sub.body])}`).join('')+'</details>';
   }
   html+=`<h3>Ôn tập cuối bài · ${inquiry.reviewQuestions.length} câu</h3>`+inquiry.reviewQuestions.map((q,i)=>questionHtml(q,`Câu ôn ${i+1}`)).join('');
   html+='<details><summary>Nguồn đang gắn trong bài và câu hỏi</summary><ul>'+sourceIds.map(id=>{const s=bank.sources.find(source=>source.id===id);return`<li>${s.url?`<a href="${e(s.url)}" rel="noreferrer">${e(s.title)}</a>`:e(s.title)} · ${e(s.publisher)}</li>`;}).join('')+`</ul></details><small>Revision ${e(revision)} · SHA-256 ${hash(authored)}</small></article>`;
  }
  grades.push(counts);
 }
}finally{if(original)Object.defineProperty(globalThis,'localStorage',original);else Reflect.deleteProperty(globalThis,'localStorage');css.deregister();}
assert.equal(rows.length,196);assert.equal(states,784);
const totals=Object.fromEntries(['lessons','topics','branches','entryQuestions','reviewQuestions','keyIdeas','examples','threeQuestions','fourQuestions','fiveQuestions'].map(key=>[key,grades.reduce((n,g)=>n+g[key],0)]));
assert.equal(totals.entryQuestions,543);assert.equal(totals.reviewQuestions,757);assert(totals.examples>=196);
const book=path.join(root,'handoff/SHORT_STUDY_POINTS_REVIEW_2026-12-02.html');fs.writeFileSync(book,html+'</main></body></html>');
const result={pointStats,date:'2026-12-02',timezone:'Asia/Bangkok',baselineSource:baseline,method:'Internal editorial review and protected-bank/React SSR checks;not browser/device/teacher acceptance or mastery measurement',totals,SSRStates:states,grades,lessons:rows,teacherApprovals:0,browserCasesRun:0,reviewBookSha256:createHash('sha256').update(fs.readFileSync(book)).digest('hex')};
fs.writeFileSync(path.join(here,'study-points-audit.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({totals,pointStats,SSRStates:states,teacherApprovals:0,browserCasesRun:0}));
