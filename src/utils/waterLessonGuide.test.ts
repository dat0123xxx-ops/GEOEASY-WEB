import {unlockedInquiryFixture} from './fixtures/unlockedInquiryFixture';
import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import {registerHooks} from 'node:module';
import {getLessonDetailContent} from '../content/lessonData';
import {getLessonOutline} from './lessonOutline';
import {getEarthModulesForLesson} from '../content/earthSystems';
import {WATER_THEORY_LESSONS,WATER_LESSONS} from '../features/waterLearning/waterNavigation';
import {InteractionFeedback} from '../components/ui/InteractionFeedback';
import {ThemeProvider} from '../components/layout/ThemeProvider';
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {LessonEngine}=await import('../features/lessons/engine/LessonEngine');after(()=>css.deregister());
const escape=(text:string)=>renderToStaticMarkup(React.createElement('span',null,text)).slice(6,-7);
test('U96 retains ten SGK headings and nine branches in both modes; all five water contexts remain reachable with U108 grade12 guide',()=>{
 const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage');let mode='detailed',topics=0,branches=0;
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(key:string)=>(key==='geoeasy_learning_mode_pref'||key==='geoeasy_inquiry_mode_pref_v1')?mode:unlockedInquiryFixture(key),setItem(){}}});
 try{
  for(const id of WATER_LESSONS){const lesson=getLessonDetailContent(id)!,theory=WATER_THEORY_LESSONS.includes(id as typeof WATER_THEORY_LESSONS[number]);
   assert(lesson.studyGuide);assert.equal(lesson.reviewStatus,'in_review');
   const sections=lesson.sections.filter(s=>!s.isApplication);if(theory){topics+=sections.length;branches+=sections.reduce((n,s)=>n+(s.subsections?.length??0),0);}
   for(mode of ['detailed','summary']){
    const html=renderToStaticMarkup(React.createElement(ThemeProvider,null,React.createElement(InteractionFeedback,null,React.createElement(MemoryRouter,{initialEntries:[`/lop/${lesson.grade}/${id}?doc=${mode}`]},React.createElement(LessonEngine,{lesson}))))),ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size);for(const entry of getLessonOutline(lesson,getEarthModulesForLesson(id).length>0))for(const target of [entry.id,...entry.subsectionIds??[]])assert(ids.includes(target),`${id}/${mode}/${target}`);
    assert(html.includes(`/mo-hinh-3d/luu-vuc?from=${id}`));assert(html.includes('id="section-visual-learning"'));
    if(!theory)continue;assert(html.includes('id="section-self-check"'));
    for(const section of sections){for(const text of (mode==='summary'?section.summaryContent?.summaryPoints:section.detailedContent?.paragraphs)??[])assert(html.includes(escape(text)));for(const part of section.subsections??[])for(const text of mode==='summary'?part.summaryPoints:part.paragraphs)assert(html.includes(escape(text)));}
   }
  }
  assert.equal(topics,10);assert.equal(branches,9);
 }finally{if(original)Object.defineProperty(globalThis,'localStorage',original);else Reflect.deleteProperty(globalThis,'localStorage');}
});
