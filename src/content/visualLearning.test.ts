import test from 'node:test';
import assert from 'node:assert/strict';
import {VISUAL_LESSONS,getGradeVisualLesson,getVisualLesson} from './visualLearning';
import visualIds from './visualLearningIndex.json';
import {getLessonDetailContent} from './lessonData';
test('lightweight visual availability stays identical to full lesson specs',()=>{
  assert.deepEqual(visualIds,VISUAL_LESSONS.map(l=>l.lessonId));
});
import {getAllLessons,getLessonsByGrade} from '../utils/curriculum';
import {COORDINATE_PRACTICE} from './coordinatePractice';
import {LATITUDE_TICKS,LONGITUDE_TICKS,coordinateLabel,sameGridCoordinate} from '../utils/visualLearning';

test('visual lessons attach to student textbook sections and cover all 31 grade 6 lessons',()=>{
  assert.equal(VISUAL_LESSONS.length,196);assert.equal(new Set(VISUAL_LESSONS.map(s=>s.lessonId)).size,196);
  assert.deepEqual(VISUAL_LESSONS.filter(spec => spec.grade === 6).map(spec => spec.lessonId).sort(),
    getLessonsByGrade(6).map(lesson => lesson.id).sort());
  assert.deepEqual([...new Set(VISUAL_LESSONS.map(s=>s.grade))],[6,7,8,9,10,11,12]);
  assert.equal(getGradeVisualLesson(6)?.lessonId, 'geo6-b01');
  for(const spec of VISUAL_LESSONS){
    const lesson=getLessonDetailContent(spec.lessonId)!;assert.ok(lesson);assert.equal(lesson.grade,spec.grade);
    assert.equal(getVisualLesson(spec.lessonId),spec);assert.equal(lesson.visualLearning,spec);
    assert.equal(lesson.textbookAlignment?.status,spec.lessonId === 'geo9-chude-88' ? 'supplement' : 'verified_outline');
    assert.equal(spec.reviewStatus,'in_review');
    assert.ok(spec.sectionIds.length);for(const id of spec.sectionIds){const section=lesson.sections.find(s=>s.id===id);assert.ok(section,id);assert.ok(!section.isApplication);assert.ok(section.sourceReferences?.some(source=>source.url));}
    assert.ok(lesson.activities.length>0,'The visual must lead to real existing lesson questions');
    if(spec.grade === 6 || ['climate','density','map_methods','production_chain','sector_shares'].includes(spec.kind))assert.ok(spec.syntheticLabel);
  }
  assert.equal(getVisualLesson('unknown'),undefined);assert.equal(getGradeVisualLesson(5),undefined);
  assert.equal(getAllLessons().filter(item=>getLessonDetailContent(item.id)?.visualLearning).length,196);
});

test('grade 6 practice has distinct choices, valid evidence and notebook tasks for opening and two local studies', () => {
  const practices = VISUAL_LESSONS.filter(spec => spec.grade === 6 && spec.exercise);
  assert.equal(practices.length, 26);
  assert.ok(practices.every(spec => spec.grade === 6));
  assert.deepEqual(practices.filter(spec => spec.exercise?.notebook).map(spec => spec.lessonId), ['geo6-mo-dau', 'geo6-b26', 'geo6-b30']);
  for (const spec of practices) {
    const exercise = spec.exercise!;
    assert.equal(new Set(exercise.options.map(label => label.trim())).size, 4, spec.lessonId);
    assert.ok(exercise.options[exercise.answer]?.trim(), spec.lessonId);
    assert.ok(exercise.explanation.length > 30, spec.lessonId);
    if (spec.kind === 'evidence') assert.ok(exercise.table?.rows.length || exercise.evidence?.length, spec.lessonId);
    if (exercise.table) {
      const { columns, rows } = exercise.table;
      assert.ok(rows.every(row => row.length === columns.length), spec.lessonId);
      assert.equal(new Set(rows.map(row => row[0])).size, rows.length, spec.lessonId);
    }
  }
});

test('grade 6 coordinate practice matches the textbook notation and has one answer for each reading task', () => {
  const lesson = getLessonDetailContent('geo6-b01')!;
  const section = lesson.sections.find(item => item.id === 'geo6-b01-sgk-2')!;
  assert.match(section.detailedContent!.paragraphs!.join(' '), /\(20°B, 105°Đ\)/);
  assert.match(section.summaryContent!.summaryPoints!.join(' '), /vĩ độ trước, kinh độ sau/);
  assert.equal(lesson.activities.length, 2);
  assert.equal(COORDINATE_PRACTICE.length, 6);
  assert.equal(new Set(COORDINATE_PRACTICE.map(task => task.id)).size, 6);
  assert.deepEqual(COORDINATE_PRACTICE.map(task => task.kind), ['read', 'read', 'read', 'place', 'place', 'place']);
  for (const task of COORDINATE_PRACTICE) {
    const [longitude, latitude] = task.target;
    assert.ok(LONGITUDE_TICKS.some(tick => tick === longitude));
    assert.ok(LATITUDE_TICKS.some(tick => tick === latitude));
    assert.ok(task.explanation);
    if (task.kind === 'read') {
      assert.equal(new Set(task.options.map(point => coordinateLabel(...point))).size, 4);
      assert.equal(task.options.filter(point => sameGridCoordinate(point, task.target)).length, 1);
    }
  }
});
