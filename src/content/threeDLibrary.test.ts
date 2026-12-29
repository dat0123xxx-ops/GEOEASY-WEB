import assert from 'node:assert/strict';
import test from 'node:test';
import { THREE_D_GROUPS, THREE_D_LIBRARY, THREE_D_LESSON_COUNT, libraryItemsForGroup, parseThreeDGroup, getLessonThreeDLinks } from './threeDLibrary';
import { EARTH_LESSON_MODULES, EARTH_MODULES, earthModuleUrl } from './earthSystems';
import { getInlineEarthModule } from '../utils/earthLearningFlow';
import { getAllLessons, getLessonById } from '../utils/curriculum';
import {SOLAR_ROUTE} from '../features/solarLearning/solarGeometry';
import {TERRAIN_ROUTE} from '../features/terrainLearning/terrainNavigation';
import {WATER_ROUTE,waterLessonHref} from '../features/waterLearning/waterNavigation';
import {routes as labRoutes,returnUrl} from '../features/natureLab/navigation';
import {routes,lessonUrl} from '../features/geology/navigation';
import {EROSION_ROUTE,erosionLessonHref} from '../features/erosion/navigation';
import {CYCLE_ROUTE,cycleLessonHref} from '../features/waterCycle/cycleNavigation';
import {CORIOLIS_ROUTE,CORIOLIS_LESSONS,coriolisLessonHref} from '../features/coriolisLearning/coriolisNavigation';
import {OROGRAPHIC_ROUTE,orographicLessonHref} from '../features/orographicLearning/orographicNavigation';

test('library groups partition the existing models and unknown links fall back to the full catalog', () => {
  const grouped = THREE_D_GROUPS.filter(group => group.id !== 'all').flatMap(group => libraryItemsForGroup(group.id));
  assert.equal(THREE_D_LIBRARY.length, 17);
  assert.deepEqual(new Set(grouped.map(item => item.id)), new Set([...EARTH_MODULES.map(module => module.id), 'globe','sun-earth','terrain','watershed','orographic','coriolis','water-cycle','erosion','feralit','karst','zonality','lakes','dryland']));
  assert.equal(grouped.length, new Set(grouped.map(item => item.id)).size);
  assert.equal(parseThreeDGroup('missing'), 'all'); assert.equal(parseThreeDGroup(null), 'all');
  assert.equal(libraryItemsForGroup(parseThreeDGroup('missing')).length, 17);
  for (const group of THREE_D_GROUPS) assert.equal(parseThreeDGroup(group.id), group.id);
});

test('lesson 3D links cover all 90 library associations and retain lesson/module/solar-mode context without tagging unrelated lessons',()=>{
 let linkedLessons=0,links=0;const models=new Set<string>();
 for(const lesson of getAllLessons()){
  const actual=getLessonThreeDLinks(lesson.id),expected=THREE_D_LIBRARY.filter(item=>item.lessons.some(l=>l.id===lesson.id));
  assert.deepEqual(actual.map(m=>m.id),expected.map(m=>m.id));if(actual.length)linkedLessons++;
  for(const model of actual){links++;models.add(model.id);const url=new URL(model.href,'https://geoeasy.test');
   assert.equal(url.origin,'https://geoeasy.test');assert.equal(url.searchParams.get('from'),lesson.id);assert(model.tagLabel.endsWith('3D'));
   const item=expected.find(m=>m.id===model.id)!;assert.equal(model.title,item.title);assert.equal(url.pathname,new URL(item.href,'https://geoeasy.test').pathname);
   if(model.id==='sun-earth')assert.equal(url.searchParams.get('che-do'),lesson.id==='geo6-b07'?'tu-quay':'mua');
   else if(EARTH_MODULES.some(m=>m.id===model.id))assert.equal(url.searchParams.get('modun'),model.id);
  }
 }
 assert.equal(linkedLessons,45);assert.equal(links,90);assert.equal(models.size,17);
 assert.deepEqual(getLessonThreeDLinks('geo6-b02'),[]);assert.deepEqual(getLessonThreeDLinks('https://example.test'),[]);
 assert.deepEqual(getLessonThreeDLinks('geo6-b10').map(m=>m.id),['structure','plates']);
});

test('library lesson links retain every module association and open the matching inline model', () => {
  const associations: string[] = [];
  for (const item of THREE_D_LIBRARY) {
    assert.equal(item.href, item.id==='zonality'||item.id==='lakes'||item.id==='dryland' ? labRoutes[item.id] : item.id==='feralit'||item.id==='karst' ? routes[item.id] : item.id === 'erosion' ? EROSION_ROUTE : item.id === 'water-cycle' ? CYCLE_ROUTE : item.id === 'globe' ? '/trai-dat-3d' : item.id==='sun-earth'?SOLAR_ROUTE:item.id==='terrain'?TERRAIN_ROUTE:item.id==='watershed'?WATER_ROUTE:item.id==='orographic'?OROGRAPHIC_ROUTE:item.id==='coriolis'?CORIOLIS_ROUTE:earthModuleUrl(item.id));
    for (const lesson of item.lessons) {
      assert.equal(getLessonById(lesson.id)?.grade, lesson.grade);
      const url = new URL(lesson.href, 'https://geoeasy.test');
      assert.equal(url.pathname, `/lop/${lesson.grade}/${lesson.id}`);
      if(item.id==='zonality'||item.id==='lakes'||item.id==='dryland')assert.equal(lesson.href,returnUrl(item.id,lesson.id));
      else if(item.id==='feralit'||item.id==='karst')assert.equal(lesson.href,lessonUrl(item.id,lesson.id));
      else if(item.id==='erosion')assert.equal(lesson.href,erosionLessonHref(lesson.id));
      else if(item.id==='water-cycle')assert.equal(lesson.href,cycleLessonHref(lesson.id));
      else if(item.id==='coriolis')assert.equal(lesson.href,coriolisLessonHref(lesson.id));
      else if(item.id==='orographic')assert.equal(lesson.href,orographicLessonHref(lesson.id));
      else if(item.id==='watershed')assert.equal(lesson.href,waterLessonHref(lesson.id));
      else if(item.id==='sun-earth'||item.id==='terrain')assert.equal(url.hash,'#section-self-check');
      else if (item.id !== 'globe') {
        assert.equal(getInlineEarthModule(lesson.id, url.searchParams.get('mo-hinh')), item.id);
        assert.equal(url.hash, '#section-earth-model'); associations.push(`${lesson.id}:${item.id}`);
      }
    }
  }
  assert.deepEqual(associations.sort(), EARTH_LESSON_MODULES.map(link => `${link.lessonId}:${link.module}`).sort());
  assert.equal(THREE_D_LESSON_COUNT, 45);
  assert.ok(THREE_D_LESSON_COUNT < THREE_D_LIBRARY.reduce((sum, item) => sum + item.lessons.length, 0));
});

test('Coriolis links target only eight intended rotation, climate, and ocean lessons',()=>{const item=THREE_D_LIBRARY.find(i=>i.id==='coriolis')!;assert.deepEqual(item.lessons.map(l=>l.id),[...CORIOLIS_LESSONS]);assert.equal(item.group,'processes');});
