import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonDetailContent } from './lessonData';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getAllLessons, getLessonsByGrade } from '../utils/curriculum';
import { GradeNumber } from '../types';

for (const grade of [6,7,8,9,10,11,12] as GradeNumber[]) {
  test(`grade ${grade}: every catalog item has sourced detailed/summary content and remains pending human review`,()=>{
    const bank=GRADE_LEARNING_CONTENT[grade],catalog=getLessonsByGrade(grade),sourceIds=new Set(bank.sources.map(source=>source.id));
    assert.equal(bank.lessons.length,catalog.length);assert.equal(sourceIds.size,bank.sources.length);
    for(const source of bank.sources)if(source.url)assert.ok(/^https:\/\//.test(source.url));
    for(const item of catalog){
      const raw=bank.lessons.find(l=>l.lessonId===item.id),lesson=getLessonDetailContent(item.id);
      assert.ok(raw,item.id);assert.ok(lesson,item.id);assert.equal(lesson.grade,grade);assert.equal(lesson.title,item.title);assert.equal(lesson.reviewStatus,'in_review');assert.equal(lesson.publishedAt,undefined);
      assert.ok(raw.topics.length>=3);assert.ok(lesson.objectives.length>=3);assert.ok(lesson.references.length>0);assert.ok(lesson.keyTakeaways?.length);
      for(const topic of raw.topics){assert.ok(topic.body.length>=60,`${item.id}: detail`);assert.ok(topic.summary.length>=12,`${item.id}: summary`);assert.ok(topic.sourceIds.length>0);assert.ok(topic.sourceIds.every(id=>sourceIds.has(id)),`${item.id}: source`);}
      for(const section of lesson.sections){assert.equal(section.reviewStatus,'in_review');assert.ok(section.detailedContent?.paragraphs?.length);assert.ok(section.summaryContent?.summaryPoints?.length);}
    }
    const questionIds=new Set(bank.mcq.map(q=>q.id));assert.equal(questionIds.size,bank.mcq.length);
    for(const q of bank.mcq){assert.equal(q.options.length,4);assert.deepEqual(new Set(q.options.map(o=>o.id)),new Set(['A','B','C','D']));assert.equal(new Set(q.options.map(o=>o.text.trim().toLowerCase())).size,4,q.id);assert.equal(q.options.filter(o=>o.id===q.answer).length,1);assert.ok(q.explanation.length>=20,q.id);assert.ok(q.lessonIds.length>0);assert.ok(q.lessonIds.every(id=>catalog.some(l=>l.id===id)));assert.ok(q.sourceIds.length>0&&q.sourceIds.every(id=>sourceIds.has(id)));}
    assert.equal(bank.caseStudies.length,8);
    for(const q of bank.caseStudies){assert.equal(q.statements.length,4);assert.equal(new Set(q.statements.map(s=>s.id)).size,4);assert.equal(new Set(q.statements.map(s=>s.text)).size,4);assert.ok(q.passage.length>80);assert.ok(q.sourceIds.length>0&&q.sourceIds.every(id=>sourceIds.has(id)));assert.ok(q.lessonIds.every(id=>catalog.some(l=>l.id===id)));if(q.simulated)assert.match(q.passage,/giả định|giả lập|mô phỏng/i,q.id);for(const s of q.statements){assert.equal(typeof s.answer,'boolean');assert.ok(s.explanation.length>10);}if(q.table){assert.ok(q.table.columns.length>=2);for(const row of q.table.rows)assert.equal(row.length,q.table.columns.length,q.id);}}
    assert.deepEqual(new Set(bank.examScopes.map(s=>s.period)),new Set(['mid1','final1','mid2','final2']));
    for(const scope of bank.examScopes){assert.ok(scope.lessonIds.length>0);assert.ok(scope.note.length>30);assert.ok(scope.lessonIds.every(id=>catalog.some(l=>l.id===id)));}
  });
}
test('all 195 items are authored, with unique cross-grade identifiers',()=>{const catalog=getAllLessons();assert.equal(catalog.length,195);assert.equal(new Set(catalog.map(l=>l.id)).size,195);assert.ok(catalog.every(l=>getLessonDetailContent(l.id)?.reviewStatus==='in_review'));});
test('unknown lessons do not fabricate content',()=>{assert.equal(getLessonDetailContent('non-existent'),null);assert.equal(getLessonDetailContent(undefined),null);assert.equal(getLessonDetailContent(''),null);});
test('pilot keeps geographic reference lines and labelled coordinate notation',()=>{const l=getLessonDetailContent('geo6-b01')!;const text=l.sections.map(s=>s.detailedContent?.paragraphs?.join(' ')).join(' ');assert.match(text,/Greenwich/);assert.match(text,/180°/);assert.match(text,/90°/);assert.match(text,/nhãn/);assert.deepEqual(l.relatedSimulationIds,['trai-dat-3d']);});
