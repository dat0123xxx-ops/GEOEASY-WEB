import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createHash} from 'node:crypto';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {getLessonDetailContent} from './lessonData';
import {beforeEdusStudentReview} from '../utils/fixtures/edusStudentReview20261221';
import revision from '../utils/fixtures/edusStudentRevision20261221.json';
import audit from '../utils/fixtures/edusStudentReview20261221.json';
import {LessonSectionView} from '../features/lessons/engine/LessonSectionView';
import {LessonReferences} from '../features/lessons/engine/LessonReferences';
import {hasLessonText} from '../utils/fixtures/lessonVisibleText';
import type {AuthoredLesson} from '../types/learning';
import hierarchy from './textbookHierarchy.json';
import {beforeQuestionFeedback} from '../utils/fixtures/questionFeedbackRevision20261223';

const points=(body:string)=>body.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);
const structure=(lesson:AuthoredLesson)=>({lessonId:lesson.lessonId,alignment:lesson.textbookAlignment,topics:lesson.topics.map(topic=>({id:topic.id,title:topic.title,headingLabel:topic.headingLabel,subtopics:topic.subtopics?.map(part=>part.title)}))});

test('the Edus update is exactly reversible while every SGK heading, assessment and learner activity remains intact',()=>{
  assert.equal(revision.baseSourceCommit,'0506642bd2368ba6bf8d2f288693b3b94c464b6a');
  let lessons=0,mains=0,branches=0;
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
    const bank=beforeQuestionFeedback(current);
    const before=beforeEdusStudentReview(bank);
    for(const key of ['mcq','caseStudies','examScopes'] as const)assert.deepEqual(bank[key],before[key],String(bank.grade)+':'+key);
    assert.deepEqual(bank.sources.slice(0,before.sources.length),before.sources,String(bank.grade)+': prior references');
    assert.equal(bank.lessons.length,before.lessons.length);
    for(const [i,lesson]of bank.lessons.entries()){
      const old=before.lessons[i];lessons++;mains+=lesson.topics.length;branches+=lesson.topics.reduce((n,t)=>n+(t.subtopics?.length??0),0);
      assert.deepEqual(structure(lesson),structure(old),lesson.lessonId);
      for(const key of ['objectives','application','studyGuide'] as const)assert.deepEqual(lesson[key],old[key],lesson.lessonId+':'+key);
      assert.deepEqual(lesson.inquiryPath!.reviewQuestions,old.inquiryPath!.reviewQuestions,lesson.lessonId);
      for(const [j,section]of lesson.inquiryPath!.sections.entries()){
        assert.deepEqual(section.question,old.inquiryPath!.sections[j].question,section.sectionId);
        assert.equal(section.example,old.inquiryPath!.sections[j].example,section.sectionId);
      }
    }
  }
  assert.equal(lessons,196);assert.equal(mains,543);assert.equal(branches,645);
  const restored=structuredClone(hierarchy);
  for(const change of revision.hierarchySignatures){
    assert.equal(restored[change.index].lessonId,change.lessonId);
    assert.equal(restored[change.index].bodySignature,change.after);
    restored[change.index].bodySignature=change.before;
  }
  assert.equal(createHash('sha256').update(JSON.stringify(restored)).digest('hex'),revision.hierarchyBaseCanonicalSha256,'all deep SGK branch names, indices and references are preserved');
});

test('Edus references identify the matching lesson and keep partial extraction separate from textbook authority',()=>{
  const modes=new Set(['retrieved_page_text','indexed_theory_text','partial']);
  for(const snapshot of audit.sourceSnapshots){
    assert(modes.has(snapshot.accessMode),snapshot.lessonId);
    assert(snapshot.sourceExcerpt&&snapshot.sourceExcerpt.split(/\s+/).length<=25,snapshot.lessonId);
    assert.match(snapshot.sourceUrl,/^https:\/\/edus\.vn\//);
    const bank=GRADE_LEARNING_CONTENT[snapshot.grade as keyof typeof GRADE_LEARNING_CONTENT];
    const lesson=bank.lessons.find(l=>l.lessonId===snapshot.lessonId)!;
    const sourceId=`g${snapshot.grade}-edus-${snapshot.lessonId.split('-').slice(1).join('-')}-20261221`;
    const source=bank.sources.find(s=>s.id===sourceId)!;
    assert(source,snapshot.lessonId);assert.equal(source.kind,'learning_reference');assert.equal(source.url,snapshot.sourceUrl);
    for(const topic of lesson.topics)for(const node of [topic,...topic.subtopics??[]])assert(node.sourceIds.includes(sourceId),snapshot.lessonId+':'+node.title);
    if(snapshot.accessMode==='partial')assert.match(source.note,/Chỉ sử dụng phần đối chiếu được/);
    const built=getLessonDetailContent(lesson.lessonId)!;
    assert.equal(built.reviewStatus,'in_review');assert(built.references.some(ref=>ref.url===source.url&&ref.type==='learning_reference'));
  }
});

test('updated study prose stays complete, short and synchronized with its reading groups and opening sections',()=>{
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
  const bank=beforeQuestionFeedback(current);
  const before=beforeEdusStudentReview(bank);
  for(const lesson of bank.lessons){
    if(!revision.updatedLessonIds.includes(lesson.lessonId))continue;
    assert.equal(lesson.inquiryPath!.updatedAt,revision.date,lesson.lessonId);
    assert(lesson.takeaways.length>=3&&lesson.takeaways.length<=6,lesson.lessonId);
    for(const topic of lesson.topics){
      const oldTopic=before.lessons.find(l=>l.lessonId===lesson.lessonId)!.topics.find(t=>t.id===topic.id)!;
      assert.deepEqual(lesson.inquiryPath!.sections.find(s=>s.sectionId===topic.id)!.keyIdeas,points(topic.body),topic.id);
      for(const [index,node]of [topic,...topic.subtopics??[]].entries()){
        const oldNode=index===0?oldTopic:oldTopic.subtopics![index-1];
        if(node.body!==oldNode.body)assert.equal(node.summary,node.body,lesson.lessonId+':'+node.title);
        else assert.equal(node.summary,oldNode.summary,lesson.lessonId+': unchanged summary');
        assert(points(node.body).every(p=>p.split(/\s+/).length<=45),lesson.lessonId+':'+node.title);
        assert.doesNotMatch(node.body,/GV chia nhóm|Giáo viên yêu cầu|Quảng cáo|HOT Combo/);
        if(node.readingGroups)assert.deepEqual(node.readingGroups.flatMap(group=>group.points),points(node.body),lesson.lessonId+':'+node.title);
      }
    }
  }
  }
});

test('the actual unlocked lesson components display every revised paragraph and the lesson source links',()=>{
  let lessons=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons){
    const built=getLessonDetailContent(lesson.lessonId)!;lessons++;
    for(const section of built.sections.filter(s=>!s.isApplication)){
      const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
      const authored=lesson.topics.find(t=>t.id===section.id)!;
      for(const node of [authored,...authored.subtopics??[]])for(const paragraph of points(node.body))assert(hasLessonText(html,paragraph),lesson.lessonId+':'+node.title+':'+paragraph);
      assert.doesNotMatch(html,/Nghe bài|Tắt giọng đọc|Tiếp tục đọc/);
    }
    const refs=renderToStaticMarkup(React.createElement(LessonReferences,{references:built.references,sources:built.sources}));
    for(const source of bank.sources.filter(s=>s.id.startsWith(`g${bank.grade}-edus-`)&&lesson.topics.some(t=>t.sourceIds.includes(s.id))))assert(refs.includes(source.url!.replaceAll('&','&amp;')),lesson.lessonId+': source footer');
  }
  assert.equal(lessons,196);
});
