import test from 'node:test';
import assert from 'node:assert/strict';
import geography from './data/earth-geography.json';
import {EARTH_MODULES,EARTH_LESSON_MODULES,EARTH_SYSTEM_SOURCES,getEarthModulesForLesson,PLATE_LABELS} from './earthSystems';
import {getLessonDetailContent} from './lessonData';
import {getAuthoredLesson} from './learningContent';
import {LessonSection} from '../types/lessonEngine';

test('all four 3D modules attach to actual lesson sections across 22 relevant lessons',()=>{
  assert.deepEqual(EARTH_MODULES.map(item=>item.id),['structure','spheres','plates','atmosphere']);
  assert.equal(new Set(EARTH_LESSON_MODULES.map(item=>item.lessonId)).size,22);
  assert.equal(new Set(EARTH_LESSON_MODULES.map(item=>`${item.lessonId}:${item.module}`)).size,EARTH_LESSON_MODULES.length);
  for(const module of EARTH_MODULES){assert.equal(module.reviewStatus,'in_review');assert.ok(module.sourceIds.every(id=>EARTH_SYSTEM_SOURCES.some(source=>source.id===id)));}
  for(const link of EARTH_LESSON_MODULES){const lesson=getLessonDetailContent(link.lessonId);assert.ok(lesson,link.lessonId);assert.ok(EARTH_MODULES.some(module=>module.id===link.module));for(const id of link.sectionIds){const foundSection:LessonSection|undefined=lesson.sections.find(item=>item.id===id);assert.ok(foundSection,id);assert.equal(foundSection.isApplication,undefined);assert.ok(foundSection.sourceReferences?.length,id);}}
  assert.equal(getEarthModulesForLesson('geo6-b10').length,2);assert.equal(getEarthModulesForLesson('unknown').length,0);
  assert.equal(getLessonDetailContent('geo10-b08')!.textbookAlignment?.status,getAuthoredLesson('geo10-b08')!.lesson.textbookAlignment?.status,'Linking a 3D module must preserve the authored textbook alignment; U37 checked the actual tasks separately');
});
test('bundled tectonic dataset is complete, valid and retains the four source classifications',()=>{
  assert.equal(geography.boundaries.length,1175);assert.equal(geography.metadata.boundaryCount,1175);assert.equal(new Set(geography.boundaries.map(item=>item.id)).size,1175);
  assert.deepEqual(Object.fromEntries(['convergent','divergent','transform','other'].map(kind=>[kind,geography.boundaries.filter(item=>item.kind===kind).length])),{convergent:63,divergent:517,transform:544,other:51});
  assert.equal(geography.land.length,127);
  for(const line of [...geography.boundaries.flatMap(item=>item.lines),...geography.land]){assert.ok(line.length>=2);for(const [lon,lat] of line){assert.ok(Number.isFinite(lon)&&Math.abs(lon)<=180);assert.ok(Number.isFinite(lat)&&Math.abs(lat)<=90);}}
  for(const plate of PLATE_LABELS)assert.ok(geography.boundaries.some(item=>item.plates.some(name=>plate.aliases.includes(name))),plate.name);
  assert.ok(geography.metadata.sources.every(source=>/^https:\/\//.test(source.url)));
});
