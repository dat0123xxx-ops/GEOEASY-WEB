import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {getLessonDetailContent} from './lessonData';
import protectedBanks from '../utils/fixtures/inquiryProtectedBanks.json';
import gentleProtectedBanks from '../utils/fixtures/gentleEntryProtectedBanks.json';
import type {InquiryQuestion} from '../types/learning';

test('Socratic editing adds only the requested learning path and preserves every v74 source text, heading, bank and study guide',()=>{
  for(const [grade,bank]of Object.entries(GRADE_LEARNING_CONTENT)){
    const snapshot=structuredClone(bank);
    for(const lesson of snapshot.lessons)delete lesson.inquiryPath;
    const actual=createHash('sha256').update(JSON.stringify(snapshot)).digest('hex');
    assert.equal(actual,protectedBanks[grade as keyof typeof protectedBanks],grade);
  }
});

test('guided entry changes preserve the full lesson content and all 757 review questions; all 543 entries provide a short reading before a single short question',()=>{
  let entries=0;
  for(const [grade,bank]of Object.entries(GRADE_LEARNING_CONTENT)){
    const snapshot=structuredClone(bank);
    for(const lesson of snapshot.lessons)for(const section of lesson.inquiryPath!.sections)delete (section as Partial<typeof section>).question;
    assert.equal(createHash('sha256').update(JSON.stringify(snapshot)).digest('hex'),gentleProtectedBanks[grade as keyof typeof gentleProtectedBanks],grade);
    for(const lesson of bank.lessons)for(const section of lesson.inquiryPath!.sections){
      const q=section.question;entries++;
      const preparation=q.preparation;assert(preparation,q.id);assert(preparation.trim(),q.id);
      assert(preparation.trim().split(/\s+/).length<=65,q.id);
      assert(q.prompt.trim().split(/\s+/).length<=30,q.id);
      assert.equal((q.prompt.match(/\?/g)??[]).length,1,q.id);
      assert(!/[×÷]/.test(q.prompt),q.id);
    }
  }
  assert.equal(entries,543);
});

test('all 196 lessons have a question before every main heading and three to five sourced review questions covering the lesson',()=>{
  const ids=new Set<string>();let lessons=0,gates=0,review=0,examples=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons){
    lessons++;const path=lesson.inquiryPath;assert(path,lesson.lessonId);assert.equal(path.updatedAt,'2026-12-02');
    const sourceIds=new Set(bank.sources.map(s=>s.id));
    const prompts=new Set<string>();
    const check=(question:InquiryQuestion)=>{
      assert(!ids.has(question.id),question.id);ids.add(question.id);
      assert(question.prompt.trim()&&question.explanation.trim(),question.id);
      assert(!prompts.has(question.prompt),`${question.id}: repeated prompt`);prompts.add(question.prompt);
      assert.deepEqual(question.options.map(o=>o.id),['A','B','C','D'],question.id);
      assert(question.options.every(o=>o.text.trim()),question.id);
      assert.equal(new Set(question.options.map(o=>o.text.trim().toLocaleLowerCase())).size,4,question.id);
      assert.equal(question.options.filter(o=>o.id===question.answer).length,1,question.id);
      assert(question.sourceIds.length>0&&question.sourceIds.every(id=>sourceIds.has(id)),`${question.id}:sources`);
    };
    assert.deepEqual(path.sections.map(s=>s.sectionId),lesson.topics.map(t=>t.id),lesson.lessonId);
    for(const section of path.sections){
      gates++;check(section.question);assert(section.question.hint?.trim(),section.sectionId);
      assert(section.keyIdeas.length>=2&&section.keyIdeas.length<=4,section.sectionId);
      assert(section.keyIdeas.every(p=>p.trim()),section.sectionId);
    }
    const exampleCount=path.sections.filter(s=>s.example?.trim()).length;assert(exampleCount>=1,lesson.lessonId);examples+=exampleCount;
    const wordCount=(text:string)=>text.trim().split(/\s+/).filter(Boolean).length;
    const words=lesson.topics.reduce((sum,t)=>sum+wordCount(t.body)+(t.subtopics??[]).reduce((n,s)=>n+wordCount(s.body),0),0);
    assert.equal(path.reviewQuestions.length,words<600?3:words<1000?4:5,lesson.lessonId);
    const covered=new Set<string>(),topics=new Set(lesson.topics.map(t=>t.id));
    for(const q of path.reviewQuestions){review++;check(q);assert(q.sectionIds?.length,q.id);for(const id of q.sectionIds){assert(topics.has(id),q.id);covered.add(id);}}
    assert.deepEqual([...covered].sort(),[...topics].sort(),`${lesson.lessonId}:review coverage`);
    const built=getLessonDetailContent(lesson.lessonId)!;
    assert.equal(built.activities.length,path.reviewQuestions.length);assert.equal(built.contentUpdatedAt,'2026-12-02');
    assert.equal(built.reviewStatus,'in_review');assert(built.inquiryRevision);
    for(let i=0;i<lesson.topics.length;i++){
      assert.equal(built.sections[i].title,lesson.topics[i].headingLabel??lesson.topics[i].title);
      assert.deepEqual(built.sections[i].summaryContent?.summaryPoints,path.sections[i].keyIdeas);
      assert.deepEqual(built.sections[i].entryQuestion,path.sections[i].question);
    }
  }
  assert.equal(lessons,196);assert.equal(gates,543);assert.equal(review,757);assert(examples>=196);
});
