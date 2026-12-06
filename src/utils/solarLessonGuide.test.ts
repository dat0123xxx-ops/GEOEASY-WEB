import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import {getAllLessons} from './curriculum';
import {getLessonDetailContent} from '../content/lessonData';
import illustrations from '../content/lessonIllustrations.json';
import administrativeReview from './fixtures/administrativeContentReview.json';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import {getLessonOutline,getLessonSubsections} from './lessonOutline';
import {LessonStudyGuide} from '../features/lessons/engine/LessonStudyGuide';
import {LessonSectionView} from '../features/lessons/engine/LessonSectionView';
import {SOLAR_LESSONS} from '../features/solarLearning/solarGeometry';
import {WATER_THEORY_LESSONS} from '../features/waterLearning/waterNavigation';
import {OROGRAPHIC_LESSONS} from '../features/orographicLearning/orographicNavigation';
import {REASONING_THEORY_LESSONS,TRANSFER_LESSONS} from '../features/reasoningLearning/reasoningNavigation';

test('twenty-one pilot lesson guides resolve forty-two sourced checks with collapsed answers and topic-appropriate exploration',()=>{
 const ids:string[]=[];
 for(const item of getAllLessons()){
  const lesson=getLessonDetailContent(item.id)!;
  const hasGuide=[...SOLAR_LESSONS,'geo6-b14','geo7-b05','geo8-b02',...WATER_THEORY_LESSONS,...OROGRAPHIC_LESSONS,...REASONING_THEORY_LESSONS,...TRANSFER_LESSONS].includes(item.id);
  assert.equal(!!lesson.studyGuide,hasGuide);
  assert.equal(getLessonOutline(lesson,false).some(x=>x.id==='section-self-check'),hasGuide);
  if(!lesson.studyGuide)continue;
  const guide=lesson.studyGuide;
  assert.equal(guide.selfChecks.length,2);assert.equal(lesson.reviewStatus,'in_review');assert.equal(lesson.contentUpdatedAt,administrativeReview.lessonIds.includes(lesson.lessonId)||illustrations.placements.some(item=>item.lessonId===lesson.lessonId)?'2026-12-06':'2026-12-05');
  for(const check of guide.selfChecks){ids.push(check.id);assert(check.answer.trim());assert(check.sourceIds.every(id=>GRADE_LEARNING_CONTENT[item.grade].sources.some(s=>s.id===id)));}
  const html=renderToStaticMarkup(React.createElement(MemoryRouter,null,React.createElement(LessonStudyGuide,{guide,lessonId:item.id})));
  assert.equal((html.match(/<details /g)??[]).length,2);assert(!html.includes('<details open'));
  assert(html.includes('section-self-check'));
  if(SOLAR_LESSONS.includes(item.id as typeof SOLAR_LESSONS[number]))assert(html.includes(`from=${item.id}`));
  else if([...OROGRAPHIC_LESSONS,...REASONING_THEORY_LESSONS].includes(item.id as any)){assert(html.includes(`from=${item.id}`));assert(html.includes('href="#section-visual-learning"'));}
  else if(WATER_THEORY_LESSONS.includes(item.id as typeof WATER_THEORY_LESSONS[number])){assert(html.includes(`/mo-hinh-3d/luu-vuc?from=${item.id}`));assert(html.includes('href="#section-visual-learning"'));}
  else if(item.id==='geo7-b05'){assert(html.includes('/atlat?lessonId=geo7-b05&amp;from=geo7-b05'));assert(!html.includes('trai-dat-mat-troi'));}
  else{assert(html.includes('href="#section-visual-learning"'));assert(!html.includes('trai-dat-mat-troi'));}
  assert(!html.includes('<input'));assert(!html.includes('type="submit"'));
 }
 assert.equal(ids.length,42);assert.equal(new Set(ids).size,42);
});
test('U88 preserves all six topic and nine subsection targets in the unified lesson view',()=>{
 let topics=0,subtopics=0;
 for(const id of SOLAR_LESSONS){
  const lesson=getLessonDetailContent(id)!;
  for(const section of lesson.sections.filter(x=>!x.isApplication)){
   topics++;subtopics+=section.subsections?.length??0;
   {
    const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
    assert(html.includes(`id="section-${section.id}"`));
    for(const p of getLessonSubsections(section))assert(html.includes(`id="${p.id}"`));
   }
  }
 }
 assert.equal(topics,6);assert.equal(subtopics,9);
});
