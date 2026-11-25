import assert from 'node:assert/strict';
import test from 'node:test';
import { THREE_D_GROUPS, THREE_D_LIBRARY, THREE_D_LESSON_COUNT, libraryItemsForGroup, parseThreeDGroup } from './threeDLibrary';
import { EARTH_LESSON_MODULES, EARTH_MODULES, earthModuleUrl } from './earthSystems';
import { getInlineEarthModule } from '../utils/earthLearningFlow';
import { getLessonById } from '../utils/curriculum';
import {SOLAR_ROUTE} from '../features/solarLearning/solarGeometry';
import {TERRAIN_ROUTE} from '../features/terrainLearning/terrainNavigation';
import {WATER_ROUTE,waterLessonHref} from '../features/waterLearning/waterNavigation';
import {OROGRAPHIC_ROUTE,orographicLessonHref} from '../features/orographicLearning/orographicNavigation';

test('library groups partition the existing models and unknown links fall back to the full catalog', () => {
  const grouped = THREE_D_GROUPS.filter(group => group.id !== 'all').flatMap(group => libraryItemsForGroup(group.id));
  assert.equal(THREE_D_LIBRARY.length, 9);
  assert.deepEqual(new Set(grouped.map(item => item.id)), new Set([...EARTH_MODULES.map(module => module.id), 'globe','sun-earth','terrain','watershed','orographic']));
  assert.equal(grouped.length, new Set(grouped.map(item => item.id)).size);
  assert.equal(parseThreeDGroup('missing'), 'all'); assert.equal(parseThreeDGroup(null), 'all');
  assert.equal(libraryItemsForGroup(parseThreeDGroup('missing')).length, 9);
  for (const group of THREE_D_GROUPS) assert.equal(parseThreeDGroup(group.id), group.id);
});

test('library lesson links retain every module association and open the matching inline model', () => {
  const associations: string[] = [];
  for (const item of THREE_D_LIBRARY) {
    assert.equal(item.href, item.id === 'globe' ? '/trai-dat-3d' : item.id==='sun-earth'?SOLAR_ROUTE:item.id==='terrain'?TERRAIN_ROUTE:item.id==='watershed'?WATER_ROUTE:item.id==='orographic'?OROGRAPHIC_ROUTE:earthModuleUrl(item.id));
    for (const lesson of item.lessons) {
      assert.equal(getLessonById(lesson.id)?.grade, lesson.grade);
      const url = new URL(lesson.href, 'https://geoeasy.test');
      assert.equal(url.pathname, `/lop/${lesson.grade}/${lesson.id}`);
      if(item.id==='orographic')assert.equal(lesson.href,orographicLessonHref(lesson.id));
      else if(item.id==='watershed')assert.equal(lesson.href,waterLessonHref(lesson.id));
      else if(item.id==='sun-earth'||item.id==='terrain')assert.equal(url.hash,'#section-self-check');
      else if (item.id !== 'globe') {
        assert.equal(getInlineEarthModule(lesson.id, url.searchParams.get('mo-hinh')), item.id);
        assert.equal(url.hash, '#section-earth-model'); associations.push(`${lesson.id}:${item.id}`);
      }
    }
  }
  assert.deepEqual(associations.sort(), EARTH_LESSON_MODULES.map(link => `${link.lessonId}:${link.module}`).sort());
  assert.equal(THREE_D_LESSON_COUNT, 33);
  assert.ok(THREE_D_LESSON_COUNT < THREE_D_LIBRARY.reduce((sum, item) => sum + item.lessons.length, 0));
});
