import classroomRevision from './fixtures/classroomRevision20261230.json';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import illustrations from '../content/lessonIllustrations.json';
import videoRegistry from '../content/lessonVideos.json';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import {getAllLessons} from './curriculum';
import {getLessonDetailContent} from '../content/lessonData';
import {getLessonVideos} from '../content/lessonVideos';
import {LessonSectionView} from '../features/lessons/engine/LessonSectionView';
import refinementReview from './fixtures/contentRefinementV101.json';
import theoryReview from './fixtures/lessonTheoryReview20261209.json';
import proseReview from './fixtures/lessonProseReview20261209.json';
import graphicsRevision from './fixtures/landscapeGraphics20261229.json';
import protectedInputs from './fixtures/mediaProtectedInputs.json';
import mediaRevision from './fixtures/mediaRevision.json';
import catInteractionRevision from './fixtures/catInteractionRevision.json';
import catPlayRevision from './fixtures/catPlayRevision.json';
import voiceRemoval from './fixtures/voiceRemoval20261219.json';
import grade6Review from './fixtures/grade6ReferenceReview20261219.json';
import edusReview from './fixtures/edusStudentRevision20261221.json';
import questionRevision from './fixtures/questionFeedbackRevision20261223.json';
import cinematicRevision from './fixtures/cinematic3DRevision20261223.json';
import animatedFlowRevision from './fixtures/animatedFlowRevision20261226.json';
import orographicFlowRevision from './fixtures/orographicFlowRevision20261225.json';
import type {LessonVideo} from '../types/lessonVideo';
import type {VideoPlacement} from '../content/lessonVideos';

const root=path.resolve(import.meta.dirname,'../..');
const videos=videoRegistry.videos as LessonVideo[],positions=videoRegistry.placements as VideoPlacement[];

test('all 196 lessons have an inline illustration and the 114 previously empty lessons retain an exact curated placement',()=>{
  const expected=getAllLessons().map(lesson=>lesson.id).sort();
  assert.equal(expected.length,196);
  assert.deepEqual([...new Set(illustrations.placements.map(item=>item.lessonId))].sort(),expected);
  assert.equal(mediaRevision.newImageLessonIds.length,114);
  for(const id of expected){
    const lesson=getLessonDetailContent(id)!;
    assert(lesson.sections.some(section=>section.illustrations?.length||section.subsections?.some(part=>part.illustrations?.length)),id);
  }
  for(const id of mediaRevision.newImageLessonIds)assert.equal(illustrations.placements.filter(item=>item.lessonId===id).length,1,id);
});

test('new compact SVGs are described, scoped and self-contained',()=>{
  const figures=illustrations.figures.filter(figure=>figure.src.includes('/completion/'));assert(figures.length>=25);
  let compressed=0;
  for(const figure of figures){
    assert.equal(figure.kind,'diagram');assert.equal(figure.reviewStatus,'in_review');assert(figure.scientificNote?.trim());
    assert(figure.alt.trim()&&figure.observation?.trim()&&figure.caption.trim());
    const svg=fs.readFileSync(path.join(root,'public',figure.src),'utf8');compressed+=gzipSync(svg,{level:9}).length;
    assert(svg.includes(`width="${figure.width}"`)&&svg.includes(`height="${figure.height}"`),figure.id);
    assert.match(svg,/<title[\s>]/);assert.match(svg,/<desc[\s>]/);
    assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|javascript:|data:)/i);
  }
  assert(compressed<70_000,'new illustration asset budget');
});

test('media protection preserves historical hashes through exact revisions and the scoped voice removal',()=>{
  const allowed=[
    'src/features/mascot/GeoMascot.tsx','src/features/mascot/RoamingMascot.tsx',
    'src/features/mascot/catMotion.ts','src/features/mascot/mascot.css',
    'src/features/mascot/mascotBrain.ts','src/features/mascot/mascotRoaming.ts',
  ];
  assert.equal(catInteractionRevision.id,'cat-emotions-and-hunting-2026-12-08');
  assert.equal(catInteractionRevision.baselineSourceCommit,'5875e96002b88a7431b883517460f1effb4bc767');
  assert.deepEqual(Object.keys(catInteractionRevision.files).sort(),allowed.sort());
  assert.equal(catPlayRevision.id,'cat-play-and-idle-2026-12-08');
  assert.equal(catPlayRevision.baselineSourceCommit,'9785ee497a79811735df79090cb34249ae524c39');
  assert.deepEqual(Object.keys(catPlayRevision.files).sort(),allowed.sort());
  const revisions=catInteractionRevision.files as Record<string,{before:string;after:string}>;
  const playRevisions=catPlayRevision.files as Record<string,{before:string;after:string}>;
  const refinementRevisions=refinementReview.files as Record<string,{before:string;after:string}>;
  const theoryRevisions=theoryReview.files as Record<string,{before:string;after:string}>;
  const proseRevisions=proseReview.files as Record<string,{before:string;after:string}>;
  const removedAssets=voiceRemoval.removedAssets as Record<string,string>;
  const grade6Revisions=grade6Review.files as Record<string,{before:string;after:string}>;
  const edusRevisions=edusReview.files as Record<string,{before:string;after:string}>;
  assert.equal(voiceRemoval.id,'remove-lesson-voice-2026-12-19');
  assert.deepEqual(Object.keys(removedAssets).sort(),Object.keys(protectedInputs).filter(file=>file.startsWith('public/assets/geoeasy/voice/vi-v1/')).sort());
  for(const [file,hash]of Object.entries(protectedInputs)){
    if(removedAssets[file]){
      assert.equal(removedAssets[file],hash,file+': historical voice asset');
      assert.equal(fs.existsSync(path.join(root,file)),false,file+': removed voice asset');
      continue;
    }
    const revision=revisions[file];
    if(revision){
      assert.equal(revision.before,hash,`${file}: historical media baseline must stay intact`);
      assert.match(revision.after,/^[a-f0-9]{64}$/,file);
      assert.equal(playRevisions[file].before,revision.after,`${file}: v96 cat baseline must stay intact`);
      assert.match(playRevisions[file].after,/^[a-f0-9]{64}$/,file);
    }
    const previous=playRevisions[file]?.after??hash,prose=proseRevisions[file];
    if(prose)assert.equal(prose.before,previous,file+': historical media input');
    const current=prose?.after??previous,theory=theoryRevisions[file];
    if(theory)assert.equal(theory.before,current,file+': v99 media baseline');
    const v100=theory?.after??current,refinement=refinementRevisions[file];
    if(refinement)assert.equal(refinement.before,v100,file+': v100 media baseline');
    const previousGrade6=refinement?.after??v100,grade6=grade6Revisions[file];
    if(grade6)assert.equal(grade6.before,previousGrade6,file+': before grade6 reference review');
    const beforeEdus=grade6?.after??previousGrade6,edus=edusRevisions[file];
    if(edus)assert.equal(edus.before,beforeEdus,file+': before Edus student review');
    const question=(questionRevision.files as Record<string,{before:string;after:string}>)[file];
    if(question)assert.equal(question.before,edus?.after??beforeEdus,file+': before question feedback revision');
    const beforeCinematic=question?.after??edus?.after??beforeEdus,cinematic=(cinematicRevision.files as Record<string,{before:string;after:string}>)[file];
    if(cinematic)assert.equal(cinematic.before,beforeCinematic,file+': before cinematic 3D visual revision');
    const beforeOrographic=cinematic?.after??beforeCinematic,flow=(orographicFlowRevision.files as Record<string,{before:string;after:string}>)[file];
    if(flow)assert.equal(flow.before,beforeOrographic,file+': before orographic flow revision');
    const beforeMotion=flow?.after??beforeOrographic,motion=(animatedFlowRevision.files as Record<string,{before:string;after:string}>)[file];
    if(motion)assert.equal(motion.before,beforeMotion,file+': before model animation revision');
    const beforeGraphics=motion?.after??beforeMotion,graphics=(graphicsRevision.files as Record<string,{before:string;after:string}>)[file];
    if(graphics)assert.equal(graphics.before,beforeGraphics,file+': before landscape graphics revision');
    const priorClassroom=graphics?.after??beforeGraphics;
    const classroom=(classroomRevision.files as Record<string,{before:string;after:string}>)[file];
    if(classroom)assert.equal(classroom.before,priorClassroom,file+': before private study storage revision');
    assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex'),classroom?.after??priorClassroom,file);
  }
});

test('selected video references identify their publisher, language, evidence and limits at a real age-appropriate textbook node',()=>{
  assert(videos.length>=10);assert.equal(new Set(videos.map(video=>video.id)).size,videos.length);
  assert.deepEqual([...new Set(videos.map(video=>video.channelTitle))].sort(),['CrashCourse','NASA Space Place','NOAA SciJinks','National Geographic'].sort());
  const rejected=new Set(['3vijLre760w','WJgpDyP9ewQ','ljjLV-5Sa98','7CPv0NSIG2M','j3XpfBChLyk']);
  for(const video of videos){
    assert.match(video.youtubeId,/^[A-Za-z0-9_-]{11}$/);assert(!rejected.has(video.youtubeId),video.id);
    assert.equal(video.language,'en');assert.equal(video.reviewStatus,'in_review');assert.equal(video.reviewedAt,'2026-12-07');
    assert(video.summary.length>=2&&video.observationQuestions.length>=2&&video.contextNote.trim()&&video.reviewScope.trim(),video.id);
    assert(video.evidence.length>=2&&video.evidence.every(source=>source.title.trim()&&/^https:\/\//.test(source.url)),video.id);
    if(video.startSeconds!==undefined){assert(Number.isInteger(video.startSeconds)&&video.startSeconds>=0);assert(Number.isInteger(video.endSeconds)&&video.endSeconds!>video.startSeconds);}
    assert(positions.some(item=>item.videoId===video.id),video.id);
  }
  const keys=new Set<string>();
  for(const item of positions){
    const key=JSON.stringify(item);assert(!keys.has(key));keys.add(key);
    const meta=getAllLessons().find(lesson=>lesson.id===item.lessonId)!;assert(meta,item.lessonId);
    const raw=GRADE_LEARNING_CONTENT[meta.grade].lessons.find(lesson=>lesson.lessonId===item.lessonId)!;
    const topic=raw.topics.find(topic=>topic.id===item.sectionId)!;assert(topic,item.sectionId);
    const node=item.subtopicIndex===undefined?topic:topic.subtopics![item.subtopicIndex];
    assert(item.sourceIds.length&&item.sourceIds.every(id=>node.sourceIds.includes(id)),key);
    const video=videos.find(video=>video.id===item.videoId)!;assert(meta.grade>=video.minGrade,key);
    assert(getLessonVideos(item.lessonId,item.sectionId,item.subtopicIndex)?.some(video=>video.id===item.videoId),key);
  }
});

test('video guidance and all external resources stay outside locked sections and become readable only after a correct entry answer',()=>{
  for(const item of positions){
    const lesson=getLessonDetailContent(item.lessonId)!,section=lesson.sections.find(section=>section.id===item.sectionId)!;
    const video=videos.find(video=>video.id===item.videoId)!;
    const locked=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:false,isCompleted:false,onToggleCompleted(){}}));
    const open=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
    assert(!locked.includes(video.youtubeId)&&!locked.includes('ge-lesson-video'),video.id);
    assert(open.includes(video.youtubeId),video.id);assert.doesNotMatch(open,/<iframe\b/);
  }
});
