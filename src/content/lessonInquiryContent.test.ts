import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {getLessonDetailContent} from './lessonData';
import protectedStructure from '../utils/fixtures/editorialProtectedStructure.json';
import {editorialProtectedProjection} from '../utils/fixtures/editorialContract';
import type {InquiryQuestion} from '../types/learning';
import {beforeContentRefinementV101} from '../utils/fixtures/contentRefinementV101';
import {beforeTheoryReview} from '../utils/fixtures/lessonTheoryReview20261209';
import {beforeProseReview} from '../utils/fixtures/lessonProseReview20261209';
import {beforeAdministrativeReview} from '../utils/fixtures/administrativeContentReview';
import administrativeReview from '../utils/fixtures/administrativeContentReview.json';
import proseReview from '../utils/fixtures/lessonProseReview20261209.json';
import theoryReview from '../utils/fixtures/lessonTheoryReview20261209.json';
import refinementReview from '../utils/fixtures/contentRefinementV101.json';
import {expectedMediaDate} from '../utils/fixtures/mediaContract';
import grade6Review from '../utils/fixtures/grade6ReferenceReview20261219.json';
import edusReview from '../utils/fixtures/edusStudentRevision20261221.json';
import questionRevision from '../utils/fixtures/questionFeedbackRevision20261223.json';

test('authorized editorial changes preserve all 196 outlines, source IDs, stable question IDs and the complete exam bank',()=>{
  for(const [grade,bank]of Object.entries(GRADE_LEARNING_CONTENT)){
    const actual=createHash('sha256').update(JSON.stringify(editorialProtectedProjection(beforeAdministrativeReview(beforeProseReview(beforeTheoryReview(beforeContentRefinementV101(bank))))))).digest('hex');
    assert.equal(actual,protectedStructure[grade as keyof typeof protectedStructure],grade);
  }
});

test('all 543 opening questions give a short self-contained situation and two distinct choices without prior-lesson terminology or calculations',()=>{
  let entries=0,answersA=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons)for(const section of lesson.inquiryPath!.sections){
    const q=section.question;entries++;if(q.answer==='A')answersA++;
    assert(q.preparation,q.id);assert(q.preparation.trim(),q.id);
    assert(q.preparation.trim().split(/\s+/).length<=40,q.id);
    assert(q.prompt.trim().split(/\s+/).length<=22,q.id);
    assert.equal((q.prompt.match(/\?/g)??[]).length,1,q.id);
    assert(!/[×÷]/.test(q.prompt),q.id);
    assert(!/Coriolis|Cô-ri-ô|feralit|pốt.?dôn|GDP|GNI|thạch quyển|kiến tạo|nội chí tuyến|nội lực|ngoại lực|địa đới/iu.test(q.preparation+' '+q.prompt+' '+q.options.map(o=>o.text).join(' ')),q.id);
    assert.deepEqual(q.options.map(o=>o.id),['A','B'],q.id);
  }
  assert.equal(entries,543);assert(answersA>200&&answersA<343,'correct positions must not all be the first choice');
});

test('all 196 lessons have a question before every main heading and three to five sourced review questions covering the lesson',()=>{
  const ids=new Set<string>();let lessons=0,gates=0,review=0,examples=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons){
    lessons++;const path=lesson.inquiryPath;assert(path,lesson.lessonId);assert.equal(path.updatedAt,questionRevision.updatedLessonIds.includes(lesson.lessonId)?questionRevision.date:edusReview.updatedLessonIds.includes(lesson.lessonId)?edusReview.date:grade6Review.updatedLessonIds.includes(lesson.lessonId)?grade6Review.date:refinementReview.updatedLessonIds.includes(lesson.lessonId)?refinementReview.date:theoryReview.updatedLessonIds.includes(lesson.lessonId)?theoryReview.date:proseReview.updatedLessonIds.includes(lesson.lessonId)?proseReview.date:administrativeReview.lessonIds.includes(lesson.lessonId)?'2026-12-06':'2026-12-05');
    const sourceIds=new Set(bank.sources.map(s=>s.id));
    const prompts=new Set<string>();
    const check=(question:InquiryQuestion,opening=false)=>{
      assert(!ids.has(question.id),question.id);ids.add(question.id);
      assert(question.prompt.trim()&&question.explanation.trim(),question.id);
      assert(!prompts.has(question.prompt),`${question.id}: repeated prompt`);prompts.add(question.prompt);
      assert.deepEqual(question.options.map(o=>o.id),opening?['A','B']:['A','B','C','D'],question.id);
      assert(question.options.every(o=>o.text.trim()),question.id);
      assert.equal(new Set(question.options.map(o=>o.text.trim().toLocaleLowerCase())).size,opening?2:4,question.id);
      assert.equal(question.options.filter(o=>o.id===question.answer).length,1,question.id);
      assert(question.sourceIds.length>0&&question.sourceIds.every(id=>sourceIds.has(id)),`${question.id}:sources`);
    };
    assert.deepEqual(path.sections.map(s=>s.sectionId),lesson.topics.map(t=>t.id),lesson.lessonId);
    for(const section of path.sections){
      gates++;check(section.question,true);assert(section.question.hint?.trim(),section.sectionId);
      assert(section.keyIdeas.length>=(lesson.topics.find(t=>t.id===section.sectionId)?.subtopics?.length?1:2)&&section.keyIdeas.length<=12,section.sectionId);
      assert(section.keyIdeas.every(p=>p.trim()),section.sectionId);
    }
    const exampleCount=path.sections.filter(s=>s.example?.trim()).length;assert(exampleCount>=1,lesson.lessonId);examples+=exampleCount;
    // Prose was condensed without removing the concepts assessed by these reviews.
    assert(path.reviewQuestions.length>=3&&path.reviewQuestions.length<=5,lesson.lessonId);
    const covered=new Set<string>(),topics=new Set(lesson.topics.map(t=>t.id));
    for(const q of path.reviewQuestions){review++;check(q);assert(q.sectionIds?.length,q.id);for(const id of q.sectionIds){assert(topics.has(id),q.id);covered.add(id);}}
    assert.deepEqual([...covered].sort(),[...topics].sort(),`${lesson.lessonId}:review coverage`);
    const built=getLessonDetailContent(lesson.lessonId)!;
    assert.equal(built.activities.length,path.reviewQuestions.length);
    assert.equal(built.contentUpdatedAt,expectedMediaDate(lesson.lessonId));
    assert.equal(built.reviewStatus,'in_review');assert(built.inquiryRevision);
    for(let i=0;i<lesson.topics.length;i++){
      assert.equal(built.sections[i].title,lesson.topics[i].headingLabel??lesson.topics[i].title);
      assert.deepEqual(built.sections[i].summaryContent?.summaryPoints,path.sections[i].keyIdeas);
      assert.deepEqual(built.sections[i].entryQuestion,path.sections[i].question);
    }
  }
  assert.equal(lessons,196);assert.equal(gates,543);assert.equal(review,757);assert(examples>=196);
});
