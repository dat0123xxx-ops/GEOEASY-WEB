import test from 'node:test';
import assert from 'node:assert/strict';
import {VISUAL_LESSONS,getGradeVisualLesson,getVisualLesson} from './visualLearning';
import {getLessonDetailContent} from './lessonData';
import {getAllLessons} from '../utils/curriculum';

test('seven visual lessons attach to actual student textbook sections, one per grade',()=>{
  assert.equal(VISUAL_LESSONS.length,7);assert.equal(new Set(VISUAL_LESSONS.map(s=>s.lessonId)).size,7);
  assert.deepEqual(VISUAL_LESSONS.map(s=>s.grade),[6,7,8,9,10,11,12]);
  for(const spec of VISUAL_LESSONS){
    const lesson=getLessonDetailContent(spec.lessonId)!;assert.ok(lesson);assert.equal(lesson.grade,spec.grade);
    assert.equal(getGradeVisualLesson(spec.grade),spec);assert.equal(getVisualLesson(spec.lessonId),spec);assert.equal(lesson.visualLearning,spec);
    assert.equal(lesson.reviewStatus,'in_review');assert.equal(lesson.textbookAlignment?.status,'verified_outline');
    assert.equal(spec.reviewStatus,'in_review');
    assert.ok(spec.sectionIds.length);for(const id of spec.sectionIds){const section=lesson.sections.find(s=>s.id===id);assert.ok(section,id);assert.ok(!section.isApplication);assert.ok(section.sourceReferences?.some(source=>source.url));}
    assert.ok(lesson.activities.length>0,'The visual must lead to real existing lesson questions');
    if(['climate','density','map_methods','production_chain','sector_shares'].includes(spec.kind))assert.match(spec.syntheticLabel!,/giả định/);
  }
  assert.equal(getVisualLesson('unknown'),undefined);assert.equal(getGradeVisualLesson(5),undefined);
  assert.equal(getAllLessons().filter(item=>getLessonDetailContent(item.id)?.visualLearning).length,7);
});
