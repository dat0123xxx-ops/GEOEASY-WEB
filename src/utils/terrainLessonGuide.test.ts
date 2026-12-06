import {hasLessonText} from './fixtures/lessonVisibleText';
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
import {resolveG01Preset} from '../features/atlas/maps/G01/g01.presets';
import {LessonStudyGuide} from '../features/lessons/engine/LessonStudyGuide';
import {InteractionFeedback} from '../components/ui/InteractionFeedback';
import {ThemeProvider} from '../components/layout/ThemeProvider';
import illustrations from '../content/lessonIllustrations.json';
import administrativeReview from './fixtures/administrativeContentReview.json';

// SSR verifies content/links only; effects, CSS layout, Leaflet and WebGL do not execute.
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {LessonEngine}=await import('../features/lessons/engine/LessonEngine');
after(()=>css.deregister());
const LESSONS=['geo6-b14','geo7-b05','geo8-b02'];

test('U92 renders all seven knowledge headings and fourteen branches with either legacy preference ignored with complete outline targets',()=>{
 const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage');let mode='detailed',states=0,topics=0,branches=0;
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(key:string)=>(key==='geoeasy_learning_mode_pref'||key==='geoeasy_inquiry_mode_pref_v1')?mode:unlockedInquiryFixture(key),setItem(){}}});
 try{
  for(const id of LESSONS){
   const lesson=getLessonDetailContent(id)!;
   assert.equal(lesson.reviewStatus,'in_review');assert.equal(lesson.contentUpdatedAt,administrativeReview.lessonIds.includes(id)||illustrations.placements.some(item=>item.lessonId===id)?'2026-12-06':'2026-12-05');
   assert.equal(lesson.studyGuide?.selfChecks.length,2);
   const sections=lesson.sections.filter(s=>!s.isApplication);topics+=sections.length;branches+=sections.reduce((n,s)=>n+(s.subsections?.length??0),0);
   for(mode of ['detailed','summary']){
    const element=React.createElement(ThemeProvider,null,React.createElement(InteractionFeedback,null,React.createElement(MemoryRouter,{initialEntries:[`/lop/${lesson.grade}/${id}?doc=${mode}`]},React.createElement(LessonEngine,{lesson}))));
    const html=renderToStaticMarkup(element),ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);states++;
    assert.equal(ids.length,new Set(ids).size,`${id}/${mode}: duplicate ids`);
    for(const entry of getLessonOutline(lesson,getEarthModulesForLesson(id).length>0)){
     for(const target of [entry.id,...entry.subsectionIds??[]])assert(ids.includes(target),`${id}/${mode}/${target}`);
    }
    for(const section of sections){
     const points=section.detailedContent?.paragraphs;
     for(const text of points??[])assert(hasLessonText(html,text),`${id}/${mode}: missing topic text`);
     for(const part of section.subsections??[])for(const text of part.paragraphs)assert(hasLessonText(html,text),`${id}/${mode}: missing branch text`);
    }
    assert(html.includes('id="section-self-check"'));assert(html.includes('id="section-visual-learning"'));
   }
  }
  assert.equal(states,6);assert.equal(topics,7);assert.equal(branches,14);
 }finally{if(original)Object.defineProperty(globalThis,'localStorage',original);else Reflect.deleteProperty(globalThis,'localStorage');}
});

test('terrain guides target existing lesson visuals or the Asia map and retain reading URL context',()=>{
 for(const id of LESSONS){
  const lesson=getLessonDetailContent(id)!;
  const html=renderToStaticMarkup(React.createElement(MemoryRouter,null,React.createElement(LessonStudyGuide,{guide:lesson.studyGuide!,lessonId:id})));
  assert(!html.includes('trai-dat-mat-troi'),'terrain guide must not open a solar model');
  const href=[...html.matchAll(/href="([^"]+)"/g)].at(-1)![1].replaceAll('&amp;','&');
  const base=new URL(`https://geoeasy.test/lop/${lesson.grade}/${id}?doc=summary`),target=new URL(href,base);
  if(id==='geo7-b05'){
   assert.equal(target.pathname,'/atlat');assert.equal(target.searchParams.get('from'),id);assert.equal(target.searchParams.get('lessonId'),id);
   assert.equal(resolveG01Preset(null,target.searchParams.get('lessonId'),target.searchParams.get('from')).id,'asia-physical');
  }else{
   assert.equal(target.pathname,base.pathname);assert.equal(target.search,base.search);assert.equal(target.hash,'#section-visual-learning');
  }
 }
});
