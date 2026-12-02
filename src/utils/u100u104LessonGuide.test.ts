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
import {OROGRAPHIC_LESSONS} from '../features/orographicLearning/orographicNavigation';
import {REASONING_THEORY_LESSONS} from '../features/reasoningLearning/reasoningNavigation';
import {InteractionFeedback} from '../components/ui/InteractionFeedback';
import {ThemeProvider} from '../components/layout/ThemeProvider';
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {LessonEngine}=await import('../features/lessons/engine/LessonEngine');after(()=>css.deregister());
const escape=(text:string)=>renderToStaticMarkup(React.createElement('span',null,text)).slice(6,-7);
test('U100/U104 preserve nineteen headings and thirty-four branches in both reading modes with correct tools/visual returns',()=>{
 const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage');let mode='detailed',topics=0,branches=0;
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(key:string)=>(key==='geoeasy_learning_mode_pref'||key==='geoeasy_inquiry_mode_pref_v1')?mode:unlockedInquiryFixture(key),setItem(){}}});
 try{
  for(const id of [...OROGRAPHIC_LESSONS,...REASONING_THEORY_LESSONS,'geo11-b03']){const lesson=getLessonDetailContent(id)!,theory=id!=='geo11-b03';assert(lesson.studyGuide);assert.equal(lesson.reviewStatus,'in_review');
   const sections=lesson.sections.filter(s=>!s.isApplication);if(theory){topics+=sections.length;branches+=sections.reduce((n,s)=>n+(s.subsections?.length??0),0);}
   for(mode of ['detailed','summary']){const html=renderToStaticMarkup(React.createElement(ThemeProvider,null,React.createElement(InteractionFeedback,null,React.createElement(MemoryRouter,{initialEntries:[`/lop/${lesson.grade}/${id}?doc=${mode}`]},React.createElement(LessonEngine,{lesson}))))),ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
    for(const e of getLessonOutline(lesson,getEarthModulesForLesson(id).length>0))for(const target of [e.id,...e.subsectionIds??[]])assert(ids.includes(target),`${id}/${mode}/${target}`);
    assert(html.includes('id="section-visual-learning"'));assert(html.includes(`from=${id}`));
    for(const s of sections){for(const text of (mode==='summary'?s.summaryContent?.summaryPoints:s.detailedContent?.paragraphs)??[])assert(html.includes(escape(text)));for(const part of s.subsections??[])for(const text of mode==='summary'?part.summaryPoints:part.paragraphs)assert(html.includes(escape(text)));}
    if(id==='geo11-b02')assert(html.includes('So hai phương án chi phí và gián đoạn'));if(theory)assert(html.includes('id="section-self-check"'));
   }
  }assert.equal(topics,19);assert.equal(branches,34);
 }finally{if(original)Object.defineProperty(globalThis,'localStorage',original);else Reflect.deleteProperty(globalThis,'localStorage');}
});
