import classroomRevision from './fixtures/classroomRevision20261230.json';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import registry from '../content/lessonIllustrations.json';
import attribution from '../../public/assets/geoeasy/lessons/photos/ATTRIBUTION.json';
import {getLessonIllustrations} from '../content/lessonIllustrations';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import {getAllLessons} from './curriculum';
import {getLessonDetailContent} from '../content/lessonData';
import {LessonSectionView} from '../features/lessons/engine/LessonSectionView';
import frozen from './fixtures/illustrationProtectedInputs.json';
import type {IllustrationPlacement} from '../content/lessonIllustrations';
import type {LessonIllustration} from '../types/lessonIllustration';
import refinementReview from './fixtures/contentRefinementV101.json';
import theoryReview from './fixtures/lessonTheoryReview20261209.json';
import proseReview from './fixtures/lessonProseReview20261209.json';
import administrativeReview from './fixtures/administrativeContentReview.json';
import {expectedMediaDate} from './fixtures/mediaContract';
import grade6Review from './fixtures/grade6ReferenceReview20261219.json';
import edusReview from './fixtures/edusStudentRevision20261221.json';
import questionRevision from './fixtures/questionFeedbackRevision20261223.json';

const root=path.resolve(import.meta.dirname,'../..');
const figures=registry.figures as LessonIllustration[];
const placements=registry.placements as IllustrationPlacement[];
const sha=(bytes:Buffer)=>createHash('sha256').update(bytes).digest('hex');
const escape=(text:string)=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');

test('every photograph and original diagram is local, described, attributed and used in a real teaching position',()=>{
  assert(figures.length>=21);
  const ids=new Set<string>();let photos=0;
  for(const figure of figures){
    assert(!ids.has(figure.id),figure.id);ids.add(figure.id);
    assert(placements.some(item=>item.figureId===figure.id),figure.id+': unused asset');
    assert(figure.title.trim()&&figure.alt.trim()&&figure.caption.trim()&&figure.observation?.trim(),figure.id);
    assert.equal(figure.reviewStatus,'in_review');
    assert(figure.src.startsWith('/assets/geoeasy/lessons/')&&!figure.src.includes('..'),figure.id);
    assert(Number.isInteger(figure.width)&&figure.width>0&&Number.isInteger(figure.height)&&figure.height>0,figure.id);
    const bytes=fs.readFileSync(path.join(root,'public',figure.src));
    assert(bytes.length>0,figure.id);
    if(figure.kind==='photo'){
      photos++;
      assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
      const source=attribution.assets.find(item=>item.id===figure.id)!;
      assert(source&&source.verifiedLicenseEvidence.trim(),figure.id);
      assert.equal(sha(bytes),source.sha256,figure.id+': inspected photo hash');
      assert.equal(figure.credit.author,source.author);assert.equal(figure.credit.license,source.license);assert.equal(figure.credit.licenseUrl,source.licenseUrl);
      assert.equal(figure.width,source.width);assert.equal(figure.height,source.height);
      assert(/^https:\/\//.test(figure.credit.url)&&/^https:\/\//.test(figure.credit.licenseUrl),figure.id);
      assert(figure.credit.changes?.trim(),figure.id);
    }else{
      assert(['diagram','map'].includes(figure.kind),figure.id);
      const svg=bytes.toString('utf8');
      assert.match(svg,/<svg\b/);assert.match(svg,/<title[\s>]/);assert.match(svg,/<desc[\s>]/);
      assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|javascript:|data:)/i);
      assert(figure.scientificNote?.trim(),figure.id);
    }
  }
  assert.equal(photos,21);
  assert(attribution.assets.reduce((n,item)=>n+item.bytes,0)<1_200_000,'photograph budget');
});

test('curated positions resolve to their actual SGK node and never appear under an unrelated section',()=>{
  const keys=new Set<string>();
  for(const item of placements){
    const key=JSON.stringify([item.lessonId,item.sectionId,item.subtopicIndex,item.figureId]);assert(!keys.has(key),key);keys.add(key);
    const lesson=getAllLessons().find(lesson=>lesson.id===item.lessonId)!;assert(lesson,key);
    const raw=GRADE_LEARNING_CONTENT[lesson.grade].lessons.find(lesson=>lesson.lessonId===item.lessonId)!;
    const topic=raw.topics.find(topic=>topic.id===item.sectionId)!;assert(topic,key);
    const node=item.subtopicIndex===undefined?topic:topic.subtopics![item.subtopicIndex];assert(node,key);
    assert(item.sourceIds.length&&item.sourceIds.every(id=>node.sourceIds.includes(id)),key);
    const built=getLessonDetailContent(item.lessonId)!;
    const section=built.sections.find(section=>section.id===item.sectionId)!;
    const images=item.subtopicIndex===undefined?section.illustrations:section.subsections![item.subtopicIndex].illustrations;
    assert(images?.some(figure=>figure.id===item.figureId),key);
    assert.equal(built.contentUpdatedAt,expectedMediaDate(item.lessonId),key);
  }
  for(const item of getAllLessons())for(const section of getLessonDetailContent(item.id)!.sections){
    assert.deepEqual(section.illustrations,getLessonIllustrations(item.id,section.id),section.id);
    for(const [index,part]of(section.subsections??[]).entries())assert.deepEqual(part.illustrations,getLessonIllustrations(item.id,section.id,index),section.id);
  }
  assert.equal(getLessonIllustrations('unknown','unknown'),undefined);
});

test('figures stay unloaded and unread until the actual section unlocks, then their captions follow the main reading',()=>{
  const sections=new Map<string,{lessonId:string;sectionId:string}>();
  for(const item of placements)sections.set(`${item.lessonId}:${item.sectionId}`,item);
  for(const item of sections.values()){
    const lesson=getLessonDetailContent(item.lessonId)!,section=lesson.sections.find(section=>section.id===item.sectionId)!;
    const images=[...section.illustrations??[],...(section.subsections??[]).flatMap(part=>part.illustrations??[])];
    const locked=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:false,isCompleted:false,onToggleCompleted(){}}));
    const open=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
    for(const figure of images){assert(!locked.includes(figure.src),figure.id);assert(open.includes(`src="${figure.src}"`),figure.id);assert(open.includes(escape(figure.caption)),figure.id);}
  }
});

test('historical illustration inputs retain their hashes and only the separately reviewed bank revision is allowed',()=>{
  const refinementRevisions=refinementReview.files as Record<string,{before:string;after:string}>;
  const theoryRevisions=theoryReview.files as Record<string,{before:string;after:string}>;
  const proseRevisions=proseReview.files as Record<string,{before:string;after:string}>;
  const grade6Revisions=grade6Review.files as Record<string,{before:string;after:string}>;
  const edusRevisions=edusReview.files as Record<string,{before:string;after:string}>;
  for(const [file,hash]of Object.entries(frozen)){
    const revision=Object.values(administrativeReview.banks).find(bank=>bank.file===file);
    if(revision)assert.equal(revision.baseFileSha256,hash,file+': original illustrated input');
    const previous=revision?.currentFileSha256??hash,prose=proseRevisions[file];
    if(prose)assert.equal(prose.before,previous,file+': original v98 illustrated input');
    const current=prose?.after??previous,theory=theoryRevisions[file];
    if(theory)assert.equal(theory.before,current,file+': v99 illustration baseline');
    const v100=theory?.after??current,refinement=refinementRevisions[file];
    if(refinement)assert.equal(refinement.before,v100,file+': v100 illustration baseline');
    const previousGrade6=refinement?.after??v100,grade6=grade6Revisions[file];
    if(grade6)assert.equal(grade6.before,previousGrade6,file+': before grade6 reference review');
    const beforeEdus=grade6?.after??previousGrade6,edus=edusRevisions[file];
    if(edus)assert.equal(edus.before,beforeEdus,file+': before Edus student review');
    const question=(questionRevision.files as Record<string,{before:string;after:string}>)[file];
    if(question)assert.equal(question.before,edus?.after??beforeEdus,file+': before question feedback revision');
    const priorClassroom=question?.after??edus?.after??beforeEdus;
    const classroom=(classroomRevision.files as Record<string,{before:string;after:string}>)[file];
    if(classroom)assert.equal(classroom.before,priorClassroom,file+': before private study storage revision');
    assert.equal(sha(fs.readFileSync(path.join(root,file))),classroom?.after??priorClassroom,file);
  }
});
