import test from 'node:test';
import assert from 'node:assert/strict';
import {EARTH_LESSON_MODULES} from '../content/earthSystems';
import {getLessonDetailContent} from '../content/lessonData';
import {earthLessonHref,getEarthLessonContext,getInlineEarthModule} from './earthLearningFlow';
import {anchorId} from './sectionNavigation';

test('model, textbook and practice links return to existing sections of all linked lessons',()=>{
  for(const link of EARTH_LESSON_MODULES){
    const lesson=getLessonDetailContent(link.lessonId)!;
    for(const [target,anchor] of [['model','section-earth-model'],['practice','section-activities']] as const){
      const url=new URL(earthLessonHref(lesson.lessonId,link.module,target)!,'https://example.test');
      assert.equal(url.pathname,`/lop/${lesson.grade}/${lesson.lessonId}`);assert.equal(url.searchParams.get('mo-hinh'),link.module);assert.equal(anchorId(url.hash),anchor);
      assert.equal(getInlineEarthModule(lesson.lessonId,url.searchParams.get('mo-hinh')),link.module);
    }
    assert.ok(lesson.activities.length>0,'Do not send learners to an empty practice block');
    for(const id of link.sectionIds){assert.ok(lesson.sections.some(section=>section.id===id));assert.equal(anchorId(new URL(earthLessonHref(lesson.lessonId,link.module,{sectionId:id})!,'https://example.test').hash),`section-${id}`);}
  }
});
test('unknown or unrelated lesson/model combinations cannot fabricate a learning context',()=>{
  for(const id of ['unknown','geo6-b01',undefined,null])assert.equal(getEarthLessonContext(id),null);
  assert.equal(earthLessonHref('geo6-b01','structure'),null);
  assert.equal(getInlineEarthModule('geo6-b10','spheres'),null);assert.equal(getInlineEarthModule('geo6-b10','unknown'),null);
  assert.equal(earthLessonHref('geo6-b10','structure',{sectionId:'geo6-b12-sgk-1'}),null);
  const extra=new URL(earthLessonHref('geo6-b10','spheres')!,'https://example.test');assert.equal(extra.searchParams.get('mo-hinh'),'structure','Exploring an additional model keeps a valid route back to the original lesson');
});
test('encoded and malformed anchor links are decoded safely',()=>{
  assert.equal(anchorId('#section-activities'),'section-activities');assert.equal(anchorId('#m%E1%BB%A5c%201'),'mục 1');
  for(const hash of ['','#','no-anchor','#%E0%A4%A','#%'])assert.equal(anchorId(hash),null);
});
