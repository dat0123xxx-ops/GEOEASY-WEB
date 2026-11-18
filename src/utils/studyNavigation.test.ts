import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalLessonTarget, earthViewerAliasTarget, getGradeFromStudyPath, getMostRecentLesson, getStudyNavigationGroup } from './studyNavigation';

test('recent lesson uses a known catalog route and the newest valid timestamp without changing stored progress', () => {
  const progress = { version: 1, openedLessons: {
    'geo6-b01': { lastOpenedAt: 100, count: 4 },
    'geo7-b04': { lastOpenedAt: 300, count: 1 },
    'removed-lesson': { lastOpenedAt: 999, count: 1 },
    'https://example.com': { lastOpenedAt: 9999 },
  }, completedSections: { 'geo6-b01': ['section-a'] }, quizResults: {} };
  const snapshot = JSON.stringify(progress);
  const recent = getMostRecentLesson(progress)!;
  assert.equal(recent.lesson.id, 'geo7-b04');
  assert.equal(recent.to, '/lop/7/geo7-b04');
  assert.equal(recent.lastOpenedAt, 300);
  assert.equal(JSON.stringify(progress), snapshot);
});

test('recent lesson ignores malformed storage, invalid timestamps and obsolete IDs', () => {
  for (const value of [null, undefined, 'invalid', [], {}, { openedLessons: null }, { openedLessons: [] }, { openedLessons: 'bad' }]) {
    assert.equal(getMostRecentLesson(value), null);
  }
  const invalid = [null, [], {}, { lastOpenedAt: '200' }, { lastOpenedAt: 0 }, { lastOpenedAt: -1 }, { lastOpenedAt: NaN }, { lastOpenedAt: Infinity }];
  for (const raw of invalid) assert.equal(getMostRecentLesson({ openedLessons: { 'geo6-b01': raw } }), null);
  assert.equal(getMostRecentLesson({ openedLessons: { unknown: { lastOpenedAt: 100 } } }), null);
  assert.equal(getMostRecentLesson({ openedLessons: { 'GEO6-B01': { lastOpenedAt: 100 } } })?.to, '/lop/6/geo6-b01');
});

test('header keeps the class group active for grade and shortcut lesson routes', () => {
  for (const grade of [6,7,8,9,10,11,12]) {
    assert.equal(getGradeFromStudyPath(`/lop/${grade}`), grade);
    assert.equal(getStudyNavigationGroup(`/lop/${grade}/geo${grade}-b01`), 'grades');
  }
  assert.equal(getGradeFromStudyPath('/bai-hoc/geo7-b04'), 7);
  assert.equal(getStudyNavigationGroup('/bai-hoc/geo7-b04'), 'grades');
  assert.equal(getStudyNavigationGroup('/cap-hoc/thcs'), 'grades');
  assert.equal(getStudyNavigationGroup('/cap-hoc/thpt'), 'grades');
  for (const path of ['/lop/60','/lop/6foo','/lop/13','/bai-hoc/unknown','/cap-hoc/unknown']) assert.equal(getStudyNavigationGroup(path), null);
});

test('header distinguishes Atlas, 3D, review and home without matching unrelated route prefixes', () => {
  assert.equal(getStudyNavigationGroup('/'), 'home');
  assert.equal(getStudyNavigationGroup('/on-tap'), 'review');
  for (const path of ['/atlat','/atlat/g01','/atlat/lo-trinh']) assert.equal(getStudyNavigationGroup(path), 'atlas');
  for (const path of ['/thu-vien-3d','/trai-dat-3d','/mo-hinh-3d/trai-dat']) assert.equal(getStudyNavigationGroup(path), 'models');
  assert.equal(getStudyNavigationGroup('/atlat-extra'), null);
  assert.equal(getStudyNavigationGroup('/404'), null);
});

test('old Earth Viewer bookmarks preserve the referring lesson and hash on the canonical route',()=>{
  const old=new URL('https://geoeasy.test/kham-pha-3d?from=geo6-b01&view=coordinates#globe');
  assert.deepEqual(earthViewerAliasTarget(old),{pathname:'/trai-dat-3d',search:'?from=geo6-b01&view=coordinates',hash:'#globe'});
  assert.deepEqual(earthViewerAliasTarget({search:'',hash:''}),{pathname:'/trai-dat-3d',search:'',hash:''});
});

test('correcting a lesson grade retains its model, reading options and section anchor',()=>{
  const old=new URL('https://geoeasy.test/lop/7/geo6-b10?mo-hinh=structure&doc=summary#section-earth-model');
  assert.deepEqual(canonicalLessonTarget('GEO6-B10',old),{pathname:'/lop/6/geo6-b10',search:old.search,hash:'#section-earth-model'});
  assert.equal(canonicalLessonTarget('removed-lesson',old),null);
});
