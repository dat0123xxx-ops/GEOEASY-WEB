import test from 'node:test';
import assert from 'node:assert/strict';
import raw from './contentIndex.json';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getAllContentStats, getGradeContentStats, getLessonContentStats } from './contentIndex';

test('published content index matches lesson outlines and question coverage in every bank',()=>{
  assert.match(raw.updatedAt,/^\d{4}-\d{2}-\d{2}$/);
  for(const bank of Object.values(GRADE_LEARNING_CONTENT)) {
    const stats=getGradeContentStats(bank.grade);
    assert.equal(stats.lessons,bank.lessons.length);assert.equal(stats.mcq,bank.mcq.length);
    assert.equal(stats.cases,bank.caseStudies.length);
    assert.equal(stats.statements,bank.caseStudies.reduce((n,q)=>n+q.statements.length,0));
    for(const [name,status] of [['verifiedOutlines','verified_outline'],['partialOutlines','partial_outline'],['unverifiedOutlines','unverified_outline'],['supplements','supplement']] as const) {
      assert.equal(stats[name],bank.lessons.filter(l=>(l.textbookAlignment?.status??'unverified_outline')===status).length,`${bank.grade}: ${name}`);
    }
    for(const lesson of bank.lessons) {
      assert.deepEqual(getLessonContentStats(lesson.lessonId),{grade:bank.grade,topics:lesson.topics.length,mcq:bank.mcq.filter(q=>q.lessonIds.includes(lesson.lessonId)).length,alignment:lesson.textbookAlignment?.status??'unverified_outline'},lesson.lessonId);
    }
  }
  assert.deepEqual(getAllContentStats(),{lessons:196,mcq:340,cases:56,statements:224});
});
