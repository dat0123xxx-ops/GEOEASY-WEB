import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_LEARNING_CONTENT } from '../content/learningContent';
import { getAllLessons } from './curriculum';
import { auditReviewBanks } from './reviewBankAudit';

test('all grades retain scoped coverage, distinct valid answers and complete case structures',()=>{
  const report=auditReviewBanks(Object.values(GRADE_LEARNING_CONTENT),getAllLessons());
  assert.deepEqual(report.issues.filter(i=>i.severity==='error'),[]);
  assert.equal(report.totals.lessons,196);assert.equal(report.totals.mcq,340);
  assert.equal(report.totals.cases,56);assert.equal(report.totals.statements,224);
  assert.equal(report.grades.flatMap(g=>g.scopes).length,28);
});

test('audit catches invalid answer keys, equivalent option text and missing lesson/source links',()=>{
  const bank=structuredClone(GRADE_LEARNING_CONTENT[6]);
  const q=bank.mcq[0];
  q.answer='Z' as typeof q.answer;
  q.options[1].text=' '+q.options[0].text.toUpperCase()+' ';
  q.lessonIds=['missing'];q.sourceIds=['missing'];
  const errors=auditReviewBanks([bank],getAllLessons()).issues.filter(i=>i.ids.includes(q.id)).map(i=>i.code);
  for(const code of ['invalid_answer','invalid_choices','invalid_lesson_links','invalid_sources']) assert.ok(errors.includes(code),code);
});

test('duplicate detection compares choice content across order and detects conflicting keys',()=>{
  const bank=structuredClone(GRADE_LEARNING_CONTENT[6]);
  const original=bank.mcq[0],copy=structuredClone(original);copy.id='audit-duplicate';
  copy.options.reverse();bank.mcq.push(copy);
  assert.ok(auditReviewBanks([bank],getAllLessons()).issues.some(i=>i.code==='duplicate_mcq'&&i.ids.includes(copy.id)));
  copy.answer=original.options.find(o=>o.id!==original.answer)!.id;
  assert.ok(auditReviewBanks([bank],getAllLessons()).issues.some(i=>i.code==='conflicting_mcq_answers'&&i.ids.includes(copy.id)));
});

test('linked case coverage stays distinct from a selectable single-lesson pool',()=>{
  const bank=GRADE_LEARNING_CONTENT[6];
  const report=auditReviewBanks([bank],getAllLessons());
  const linked=report.grades[0].coverage.find(l=>l.linkedCases>0&&l.singleLessonCases===0);
  assert.ok(linked,'Shared cases must not be counted as selectable from only one linked lesson');
  const preset=report.grades[0].scopes[0];
  assert.ok(preset.presetMCQ>0&&preset.presetCases>0);
});
