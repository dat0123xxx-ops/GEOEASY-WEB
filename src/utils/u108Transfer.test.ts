import {unlockedInquiryFixture} from './fixtures/unlockedInquiryFixture';
import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import {createRequire,registerHooks} from 'node:module';
import {TransferPractice} from '../features/reasoningLearning/TransferPractice';
import {TRANSFER_PAIRS,transferFacts,transferPairForLesson} from '../features/reasoningLearning/transferData';
import {TRANSFER_LESSONS,reasoningHref,reasoningLessonHref} from '../features/reasoningLearning/reasoningNavigation';
import {waterLessonHref,waterModelHref} from '../features/waterLearning/waterNavigation';
import {getLessonDetailContent} from '../content/lessonData';
import {getLessonOutline} from './lessonOutline';
import {InteractionFeedback} from '../components/ui/InteractionFeedback';
import {ThemeProvider} from '../components/layout/ThemeProvider';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
// React/ref fixtures and SSR; no browser, touch, screen-reader or pupil-outcome measurement.
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {LessonEngine}=await import('../features/lessons/engine/LessonEngine');after(()=>css.deregister());
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');

test('U108 pairs keep the same arithmetic demand with new numbers and contexts; synthetic facts use distinct stable ids',()=>{
 assert.equal(TRANSFER_PAIRS.length,3);assert.deepEqual(TRANSFER_PAIRS.map(p=>p.lessonId),[...TRANSFER_LESSONS]);
 assert.equal(transferPairForLesson('https://example.test').id,'forest');
 for(const pair of TRANSFER_PAIRS){const [a,b]=pair.sheets;assert.notEqual(a.context,b.context);assert.notDeepEqual(a.metrics,b.metrics);assert(pair.source.url.startsWith('https://'));
  for(const sheet of pair.sheets){const facts=transferFacts(sheet);assert.equal(new Set(facts.map(f=>f.id)).size,2);assert(facts.every(f=>f.label.includes('→')));
   const [x,y]=sheet.metrics;
   if(pair.id==='forest'){assert.equal(x.end/x.start,1.1);assert.equal(y.end/y.start,0.9);assert(x.start>=y.start&&x.end>=y.end);}
   else{const start=x.start*y.start,end=x.end*y.end;assert(Math.abs(end/start-.99)<1e-12);if(pair.id==='harvest')assert.equal(y.unit,'tấn/ha');else assert.equal(y.unit,'đơn vị tiền/sản phẩm');}
  }
 }
});
test('U108 keeps every heading/branch in both lesson modes and returns all three contexts to real self-check/visual anchors',()=>{
 let topics=0,branches=0;const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage');let mode='detailed';
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(key:string)=>(key==='geoeasy_learning_mode_pref'||key==='geoeasy_inquiry_mode_pref_v1')?mode:unlockedInquiryFixture(key),setItem(){}}});
 try{for(const id of TRANSFER_LESSONS){const lesson=getLessonDetailContent(id)!;assert.equal(lesson.reviewStatus,'in_review');assert.equal(lesson.studyGuide?.selfChecks.length,2);
   const sections=lesson.sections.filter(s=>!s.isApplication);topics+=sections.length;branches+=sections.reduce((n,s)=>n+(s.subsections?.length??0),0);
   assert(reasoningHref(id).includes('hoat-dong=chuyen-giao'));assert(reasoningLessonHref(id)?.endsWith('#section-self-check'));
   for(mode of ['detailed','summary']){const html=renderToStaticMarkup(React.createElement(ThemeProvider,null,React.createElement(InteractionFeedback,null,React.createElement(MemoryRouter,{initialEntries:[`/lop/${lesson.grade}/${id}?doc=${mode}`]},React.createElement(LessonEngine,{lesson}))))),ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
    for(const entry of getLessonOutline(lesson,false))for(const target of [entry.id,...entry.subsectionIds??[]])assert(ids.includes(target),`${id}/${mode}/${target}`);
    assert(html.includes('hoat-dong=chuyen-giao'));assert(html.includes('id="section-self-check"'));assert(html.includes('id="section-visual-learning"'));
    if(id==='geo12-b31'){assert(html.includes(waterModelHref(id)));assert(waterLessonHref(id)?.endsWith('#section-self-check'));}
   }
  }assert.equal(topics,9);assert.equal(branches,13);
 }finally{if(original)Object.defineProperty(globalThis,'localStorage',original);else Reflect.deleteProperty(globalThis,'localStorage');}
});
test('U108 locks two independent attempts before guidance; preserves snapshots and separate teacher/support notes for every pair',async()=>{
 for(const pair of TRANSFER_PAIRS){let tree:any,focus=0;
  await act(async()=>{tree=create(React.createElement(TransferPractice,{lessonId:pair.lessonId}),{createNodeMock:()=>({focus(){focus++;}})});});
  const button=(label:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);
  const change=async(id:string,value:string)=>{await act(async()=>tree.root.findByProps({id}).props.onChange({target:{value}}));};
  const click=async(label:string)=>{const b=button(label);assert(b&&!b.props.disabled,label);await act(async()=>b.props.onClick());};
  const fill=async(sheetIndex:number)=>{const sheet=pair.sheets[sheetIndex];for(const [suffix,value] of [['conclusion',`Kết luận độc lập ${sheetIndex}`],['reason',`Phản biện ${sheetIndex}`],['missing',`Cần kiểm thêm ${sheetIndex}`],['fact-1',`${sheet.id}:0`],['fact-2',`${sheet.id}:1`]])await change(`transfer-${suffix}`,value);};
  try{
   assert.equal(tree.root.findByProps({id:'transfer-pair'}).props.value,pair.id);assert(button('Chốt phiếu trước').props.disabled);assert.doesNotMatch(textOf(tree.root),/Hướng đối chiếu phiếu này/);
   await fill(0);await change('transfer-fact-2',`${pair.sheets[0].id}:0`);assert(button('Chốt phiếu trước').props.disabled);
   await change('transfer-fact-2','not-in-sheet');assert(button('Chốt phiếu trước').props.disabled);await change('transfer-fact-2',`${pair.sheets[0].id}:1`);await change('transfer-reason','   ');assert(button('Chốt phiếu trước').props.disabled);await change('transfer-reason','Phản biện 0');
   await click('Chốt phiếu trước');assert.equal(tree.root.findByProps({id:'transfer-conclusion'}).props.value,'');assert.doesNotMatch(textOf(tree.root),/Hướng đối chiếu phiếu này/);assert(button('Chốt phiếu sau').props.disabled);
   await fill(1);await click('Chốt phiếu sau');assert.equal(tree.root.findAllByType('details').length,2);assert.match(textOf(tree.root),/Kết luận độc lập 0/);assert.match(textOf(tree.root),/Kết luận độc lập 1/);assert.equal(tree.root.findAllByProps({id:'transfer-conclusion'}).length,0);
   assert.equal(tree.root.findByProps({id:'transfer-help-before'}).props.value,'unknown');assert.equal(tree.root.findByProps({id:'transfer-help-after'}).props.value,'unknown');
   await change('transfer-help-before','none');await change('transfer-help-after','hint');await change('transfer-teacher','Cần kiểm nguồn');await change('transfer-revision','Giới hạn lại kết luận');assert.equal(tree.root.findByProps({id:'transfer-teacher'}).props.value,'Cần kiểm nguồn');assert.equal(tree.root.findByProps({id:'transfer-help-before'}).props.value,'none');assert.equal(tree.root.findByProps({id:'transfer-help-after'}).props.value,'hint');
   await click('Làm lại hai phiếu');await click('Giữ lượt đang làm');assert.match(textOf(tree.root),/Kết luận độc lập 0/);assert.equal(tree.root.findByProps({id:'transfer-teacher'}).props.value,'Cần kiểm nguồn');
   await click('Làm lại hai phiếu');await click('Xác nhận làm lại hai phiếu');assert.equal(tree.root.findByProps({id:'transfer-conclusion'}).props.value,'');assert.doesNotMatch(textOf(tree.root),/Kết luận độc lập 0/);assert(focus>=4);
   await change('transfer-conclusion','Bản nháp trước');await click('Làm lại hai phiếu');await click('Xác nhận làm lại hai phiếu');assert.equal(tree.root.findByProps({id:'transfer-conclusion'}).props.value,'');
   await change('transfer-conclusion','Không giữ khi đổi bộ');const other=TRANSFER_PAIRS.find(p=>p.id!==pair.id)!;await change('transfer-pair',other.id);assert.equal(tree.root.findByProps({id:'transfer-conclusion'}).props.value,'');
  }finally{await act(async()=>tree.unmount());}
 }
});
