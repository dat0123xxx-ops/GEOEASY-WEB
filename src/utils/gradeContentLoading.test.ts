import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadGradeLearningContent} from '../content/gradeContentLoader';
import {loadLessonDetailContent} from '../content/lessonLoader';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import {loadReviewBootstrap} from '../features/review/reviewData';
import {createReviewAttempt,REVIEW_BANK_VERSION} from './review';
import fingerprints from './fixtures/u71LessonFingerprints.json';
import u88Fingerprints from './fixtures/u88LessonFingerprints.json';
import u92Fingerprints from './fixtures/u92LessonFingerprints.json';
import u96Fingerprints from './fixtures/u96LessonFingerprints.json';
import u100u104Fingerprints from './fixtures/u100u104LessonFingerprints.json';
import u108Fingerprints from './fixtures/u108LessonFingerprints.json';
import coreKnowledgeFingerprints from './fixtures/coreKnowledgeLessonFingerprints.json';
import inquiryFingerprints from './fixtures/inquiryLessonFingerprints.json';
import gentleEntryFingerprints from './fixtures/gentleEntryLessonFingerprints.json';
import editorialFingerprints from './fixtures/editorialLessonFingerprints.json';
import teacherFingerprints from './fixtures/teacherLessonFingerprints.json';
import hierarchyFingerprints from './fixtures/textbookHierarchyLessonFingerprints.json';
import illustrationFingerprints from './fixtures/illustrationLessonFingerprints.json';
import administrativeFingerprints from './fixtures/administrativeMapLessonFingerprints.json';
import refinementFingerprints from './fixtures/contentRefinementLessonFingerprintsV101.json';
import refinementReview from './fixtures/contentRefinementV101.json';
import theoryFingerprints from './fixtures/theoryLessonFingerprints20261209.json';
import theoryReview from './fixtures/lessonTheoryReview20261209.json';
import proseFingerprints from './fixtures/proseLessonFingerprints20261209.json';
import proseReview from './fixtures/lessonProseReview20261209.json';
import mediaFingerprints from './fixtures/mediaLessonFingerprints.json';
import type {GradeNumber} from '../types';
import grade6Fingerprints from './fixtures/grade6ReferenceLessonFingerprints20261219.json';
import grade6Review from './fixtures/grade6ReferenceReview20261219.json';
import edusReview from './fixtures/edusStudentRevision20261221.json';
import edusFingerprints from './fixtures/edusStudentLessonFingerprints20261221.json';
import questionFingerprints from './fixtures/questionFeedbackLessonFingerprints20261223.json';
import questionRevision from './fixtures/questionFeedbackRevision20261223.json';

test('each lazy grade bank matches the existing content and concurrent requests reuse one promise',async()=>{
  for(const grade of [6,7,8,9,10,11,12] as GradeNumber[]){
    const first=loadGradeLearningContent(grade);
    assert.equal(first,loadGradeLearningContent(grade));
    assert.deepEqual(await first,GRADE_LEARNING_CONTENT[grade]);
  }
});

test('all 196 async lesson models match the authorized illustrated hierarchy while retaining historical fixtures',async()=>{
  assert.equal(Object.keys(fingerprints).length,196);
  assert.deepEqual(Object.keys(u88Fingerprints).sort(),['geo10-b05','geo6-b07','geo6-b08']);
  assert.deepEqual(Object.keys(u92Fingerprints).sort(),['geo6-b14','geo7-b05','geo8-b02']);
  assert.deepEqual(Object.keys(u96Fingerprints).sort(),['geo10-b11','geo6-b19','geo8-b06','geo9-b15']);
  assert.deepEqual(Object.keys(u100u104Fingerprints).sort(),['geo10-b09','geo11-b01','geo11-b02','geo12-b03','geo12-b11','geo7-b01','geo8-b04','geo9-b02']);
  assert.deepEqual(Object.keys(u108Fingerprints).sort(),['geo11-b03','geo12-b31','geo7-b17']);
  assert.deepEqual(Object.keys(coreKnowledgeFingerprints).sort(),Object.keys(fingerprints).sort());
  assert.deepEqual(Object.keys(inquiryFingerprints).sort(),Object.keys(fingerprints).sort());
  assert.deepEqual(Object.keys(gentleEntryFingerprints).sort(),Object.keys(fingerprints).sort());
  assert.deepEqual(Object.keys(editorialFingerprints).sort(),Object.keys(fingerprints).sort());
  assert.deepEqual(Object.keys(teacherFingerprints).sort(),Object.keys(fingerprints).sort());
  assert.deepEqual(Object.keys(hierarchyFingerprints).sort(),Object.keys(fingerprints).sort());
  assert(Object.keys(illustrationFingerprints).length>=50&&Object.keys(illustrationFingerprints).length<196);
  assert.deepEqual(Object.keys(refinementFingerprints).sort(),[...refinementReview.updatedLessonIds].sort());
  assert.deepEqual(Object.keys(grade6Fingerprints).sort(),[...grade6Review.updatedLessonIds].sort());
  assert.deepEqual(Object.keys(theoryFingerprints).sort(),[...theoryReview.updatedLessonIds].sort());
  assert.deepEqual(Object.keys(edusFingerprints).sort(),[...edusReview.updatedLessonIds].sort());
  assert.deepEqual(Object.keys(proseFingerprints).sort(),[...proseReview.updatedLessonIds].sort());
  assert.deepEqual(Object.keys(questionFingerprints).sort(),[...questionRevision.updatedLessonIds].sort());
  for(const [id,expected]of Object.entries(fingerprints)){
    const lesson=await loadLessonDetailContent(id);
    const updated=teacherFingerprints[id as keyof typeof teacherFingerprints]??editorialFingerprints[id as keyof typeof editorialFingerprints]??gentleEntryFingerprints[id as keyof typeof gentleEntryFingerprints]??inquiryFingerprints[id as keyof typeof inquiryFingerprints]??coreKnowledgeFingerprints[id as keyof typeof coreKnowledgeFingerprints]??u108Fingerprints[id as keyof typeof u108Fingerprints]??u100u104Fingerprints[id as keyof typeof u100u104Fingerprints]??u96Fingerprints[id as keyof typeof u96Fingerprints]??u92Fingerprints[id as keyof typeof u92Fingerprints]??u88Fingerprints[id as keyof typeof u88Fingerprints];
    assert.equal(createHash('sha256').update(JSON.stringify(lesson)).digest('hex'),questionFingerprints[id as keyof typeof questionFingerprints]??edusFingerprints[id as keyof typeof edusFingerprints]??grade6Fingerprints[id as keyof typeof grade6Fingerprints]??refinementFingerprints[id as keyof typeof refinementFingerprints]??theoryFingerprints[id as keyof typeof theoryFingerprints]??proseFingerprints[id as keyof typeof proseFingerprints]??mediaFingerprints[id as keyof typeof mediaFingerprints]??administrativeFingerprints[id as keyof typeof administrativeFingerprints]??illustrationFingerprints[id as keyof typeof illustrationFingerprints]??hierarchyFingerprints[id as keyof typeof hierarchyFingerprints]??updated??expected,id);
  }
  assert.equal(await loadLessonDetailContent('missing-lesson'),null);
});

test('bootstrap loads only the selected grade plus a different saved attempt grade and closes expired attempts at their original deadline',async()=>{
  const bank=GRADE_LEARNING_CONTENT[12],now=Date.now()-600_000;
  const saved=createReviewAttempt(bank,{grade:12,period:'mid1',lessonIds:bank.examScopes[0].lessonIds,mode:'exam',mcqCount:2,caseCount:1,durationMinutes:1},42,now);
  saved.answers[saved.mcqIds[0]]='A';
  const calls:GradeNumber[]=[];
  const data=await loadReviewBootstrap(new URLSearchParams('lop=6'),saved,async grade=>{calls.push(grade);return GRADE_LEARNING_CONTENT[grade];});
  assert.deepEqual(calls,[6,12]);
  assert.equal(data.attempt?.id,saved.id);
  assert.equal(data.attempt?.submittedAt,saved.deadline);
  assert.equal(data.attempt?.reason,'timeout');
  assert.equal(data.attempt?.seed,42);
  assert.deepEqual(data.attempt?.answers,saved.answers);
  assert.equal(data.settings.grade,6);
});

test('invalid saved grade hints do not request arbitrary modules and a failed load is surfaced for retry',async()=>{
  for(const hint of ['12',5,13,null]){
    const calls:GradeNumber[]=[];
    const data=await loadReviewBootstrap(new URLSearchParams('lop=7'),{bankVersion:REVIEW_BANK_VERSION,settings:{grade:hint}},async grade=>{calls.push(grade);return GRADE_LEARNING_CONTENT[grade];});
    assert.deepEqual(calls,[7]);assert.equal(data.attempt,null);
  }
  await assert.rejects(loadReviewBootstrap(new URLSearchParams('lop=8'),null,async()=>{throw new Error('test network error');}),/test network error/);
});
