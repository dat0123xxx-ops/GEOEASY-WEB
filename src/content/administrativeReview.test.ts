import {beforeQuestionFeedback} from '../utils/fixtures/questionFeedbackRevision20261223';
import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import units from './vietnamAdministrativeUnits.json';
import {beforeContentRefinementV101} from '../utils/fixtures/contentRefinementV101';
import {beforeTheoryReview} from '../utils/fixtures/lessonTheoryReview20261209';
import {beforeProseReview} from '../utils/fixtures/lessonProseReview20261209';
import {beforeAdministrativeReview} from '../utils/fixtures/administrativeContentReview';

test('current provincial names use effective dates and distinguish the future Hanoi boundary change',()=>{
  assert.equal(units.asOf,'2026-12-06');
  assert.equal(units.units.length,34);
  assert.equal(new Set(units.units.map(unit=>unit.code)).size,34);
  assert.equal(units.units.filter(unit=>unit.type==='province').length,25);
  assert.equal(units.units.filter(unit=>unit.type==='city').length,9);
  assert.equal(new Set(units.units.flatMap(unit=>unit.oldProvinces)).size,63);
  for(const [code,date]of Object.entries({'75':'2026-04-30','22':'2026-09-01','24':'2026-09-20'})){
    const unit=units.units.find(unit=>unit.code===code)!;
    assert.equal(unit.type,'city');assert.match(unit.legalName,/^Thành phố /);
    assert.equal(unit.typeChange?.effectiveDate,date);assert(date<=units.asOf);
    assert.equal(unit.typeChange?.preservesEntireExistingArea,true);
    assert.match(unit.typeChange!.textUrl,/^https:\/\/xaydungchinhsach\.chinhphu\.vn\//);
  }
  const future=units.pendingBoundaryChanges.find(change=>change.instrument==='62/2026/QH16')!;
  assert.equal(future.statusAsOf,'not_yet_effective');assert.equal(future.effectiveDate,'2027-01-01');assert(future.effectiveDate>units.asOf);
  assert.deepEqual(units.specialZones.map(zone=>[zone.name,zone.parentCode]),[['Đặc khu Hoàng Sa','48'],['Đặc khu Trường Sa','56']]);
});

test('the reviewed revision preserves every textbook heading, stable question ID, correct answer and lesson scope',()=>{
  let lessons=0,main=0,branches=0;
  const outline=(bank:typeof GRADE_LEARNING_CONTENT[6])=>bank.lessons.map(lesson=>({
    id:lesson.lessonId,alignment:lesson.textbookAlignment,
    topics:lesson.topics.map(topic=>({id:topic.id,title:topic.title,label:topic.headingLabel,branches:topic.subtopics?.map(part=>part.title)})),
    entries:lesson.inquiryPath!.sections.map(section=>({sectionId:section.sectionId,id:section.question.id,answer:section.question.answer})),
    reviews:lesson.inquiryPath!.reviewQuestions.map(question=>({id:question.id,answer:question.answer,sectionIds:question.sectionIds})),
  }));
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
    const bank=beforeQuestionFeedback(current);
    const before=beforeAdministrativeReview(beforeProseReview(beforeTheoryReview(beforeContentRefinementV101(bank))));assert.deepEqual(outline(bank),outline(before));
    assert.deepEqual(bank.mcq.map(q=>[q.id,q.lessonIds,q.answer]),before.mcq.map(q=>[q.id,q.lessonIds,q.answer]));
    assert.deepEqual(bank.caseStudies.map(q=>[q.id,q.lessonIds,q.statements.map(s=>[s.id,s.answer])]),before.caseStudies.map(q=>[q.id,q.lessonIds,q.statements.map(s=>[s.id,s.answer])]));
    assert.deepEqual(bank.examScopes.map(scope=>scope.lessonIds),before.examScopes.map(scope=>scope.lessonIds));
    for(const lesson of bank.lessons){lessons++;main+=lesson.topics.length;branches+=lesson.topics.reduce((sum,topic)=>sum+(topic.subtopics?.length??0),0);}
  }
  assert.deepEqual([lessons,main,branches],[196,543,645]);
});

test('corrected examples retain economic meaning, world scope and an opening tied to the actual topic',()=>{
  const bank=GRADE_LEARNING_CONTENT[10];
  const lesson=(id:string)=>bank.lessons.find(lesson=>lesson.lessonId===id)!;
  const gdp=lesson('geo10-b19').topics[2].subtopics![1].body;
  assert.match(gdp,/GDP.*hàng hoá, dịch vụ cuối cùng.*lãnh thổ kinh tế/);
  assert.doesNotMatch(gdp,/GDP\).*chỉ tiêu giá trị sản xuất/);
  assert.match(lesson('geo10-b34').application.text,/hành khách hàng không trên thế giới/);
  assert.match(lesson('geo10-b34').inquiryPath!.reviewQuestions[3].prompt,/thế giới năm 2019/);
  for(const [id,topic,match]of [
    ['geo10-b08',0,/động đất/],['geo10-b10',0,/khô hạn|mưa nhiều/],
    ['geo10-b17',0,/nước.*đất.*cây/],['geo10-b26',0,/trang trại|trồng rau/],
    ['geo10-b32',0,/công nghiệp/],['geo10-b35',0,/bưu kiện|bưu điện/],
    ['geo10-b36',2,/lượt khách/],['geo10-b38',0,/dịch vụ/],
  ] as const)assert.match(lesson(id).inquiryPath!.sections[topic].question.preparation!,match,id);
});
