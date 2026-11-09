import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { WEATHER_TOPICS, MONSOON_REGIONS, getWeatherFeatures, defaultWeatherState } from '../content/atmosphere';
import { EARTH_SYSTEM_SOURCES, getEarthModulesForLesson } from '../content/earthSystems';
import { itczLatitude, pressureBelts, pressureRotation, pressureSpiral, sanitizeWeather, thermalColumns, weatherStage } from './atmosphere';
import { createEarthState, readEarthSession, saveEarthSession, sanitizeEarthState } from './earthLearningSession';
import { buildWeatherScene } from '../features/earthSystems3d/weatherScenes';
import { disposeObject } from '../features/earthSystems3d/geometry';
import { EarthGeoData } from '../types/earthSystems';
import geography from '../content/data/earth-geography.json';

const data = geography as EarthGeoData;
const almost = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-5, a + ' differs from ' + b);

test('weather topics and monsoon patterns have traceable sources and teacher review status', () => {
  for (const topic of WEATHER_TOPICS) {
    assert.equal(topic.reviewStatus, 'in_review');
    assert.equal(new Set(topic.question.options).size, 4);
    assert.ok(topic.question.answer >= 0 && topic.question.answer < 4);
  }
  for (const item of [...WEATHER_TOPICS, ...MONSOON_REGIONS]) {
    assert.ok(item.sourceIds.length);
    for (const id of item.sourceIds) assert.ok(EARTH_SYSTEM_SOURCES.some(source => source.id === id));
  }
});

test('thermal expansion precedes mass transfer and preserves the number of teaching markers', () => {
  const initial = thermalColumns(0);
  const expanded = thermalColumns(1 / 3);
  const developed = thermalColumns(1);
  assert.equal(initial.warmHeight, initial.coldHeight);
  assert.ok(expanded.warmHeight > initial.warmHeight && expanded.coldHeight < initial.coldHeight);
  assert.equal(expanded.warmCount, 16);
  assert.equal(expanded.coldCount, 16);
  assert.equal(thermalColumns(.49).developed, false);
  assert.ok(developed.warmCount < 16 && developed.coldCount > 16);
  assert.equal(developed.returnFlow, true);
  for (let i = 0; i <= 100; i++) {
    const frame = thermalColumns(i / 100);
    assert.equal(frame.warmCount + frame.coldCount, 32);
  }
  assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(weatherStage), [0, 1, 2, 3]);
});

test('surface paths converge or diverge with the proper rotation for each hemisphere', () => {
  assert.equal(pressureRotation('low', 'north'), 1);
  assert.equal(pressureRotation('high', 'north'), -1);
  assert.equal(pressureRotation('low', 'south'), -1);
  assert.equal(pressureRotation('high', 'south'), 1);
  for (const hemisphere of ['north', 'south', 'equator'] as const) {
    for (const kind of ['low', 'high'] as const) {
      for (let arm = 0; arm < 4; arm++) {
        const [ax, , az] = pressureSpiral(kind, hemisphere, arm, .2);
        const [bx, , bz] = pressureSpiral(kind, hemisphere, arm, .21);
        const startRadius = Math.hypot(ax, az);
        const endRadius = Math.hypot(bx, bz);
        assert.ok(kind === 'low' ? endRadius < startRadius : endRadius > startRadius);
        const cross = ax * (-bz) - (-az) * bx;
        if (hemisphere === 'equator') almost(cross, 0);
        else assert.equal(Math.sign(cross), pressureRotation(kind, hemisphere));
      }
    }
  }
});

test('moving a pressure center translates the paths without changing the spiral', () => {
  for (const value of [0, .25, .5, .75, 1]) {
    const left = pressureSpiral('low', 'north', 1, value, -1);
    const right = pressureSpiral('low', 'north', 1, value, 1);
    almost(right[0] - left[0], 1.4);
    almost(right[1], left[1]);
    almost(right[2], left[2]);
  }
});

test('the seven belts stay ordered and the polar rings remain fixed through seasonal movement', () => {
  for (const season of [0, .25, .5, .75, 1]) {
    const belts = pressureBelts(season);
    assert.deepEqual(belts.map(item => item.kind), ['high', 'low', 'high', 'low', 'high', 'low', 'high']);
    assert.ok(belts.every((item, index) => Math.abs(item.latitude) < 90 && (!index || item.latitude > belts[index - 1].latitude)));
  }
  const january = pressureBelts(0);
  const july = pressureBelts(1);
  for (let i = 1; i < 6; i++) assert.ok(july[i].latitude > january[i].latitude);
  assert.equal(january[0].latitude, july[0].latitude);
  assert.equal(january[6].latitude, july[6].latitude);
  assert.ok(january[3].latitude < 0 && july[3].latitude > 0);
});

test('the schematic convergence line joins the date line and shifts farther in the land sectors', () => {
  for (const lon of [-180, -65, 15, 95, 180]) {
    assert.ok(itczLatitude(lon, 0) < 0 && itczLatitude(lon, 1) > 0);
    assert.ok(Math.abs(itczLatitude(lon, 1)) < 15);
  }
  assert.ok(itczLatitude(95, 1) > itczLatitude(180, 1));
  almost(itczLatitude(-180, 1), itczLatitude(180, 1));
});

test('monsoon paths point away from the named wind source direction', () => {
  for (const region of MONSOON_REGIONS) {
    for (const pattern of [region.january, region.july]) {
      const start = pattern.route[0];
      const end = pattern.route.at(-1)!;
      const dx = end[0] - start[0];
      const dy = end[1] - start[1];
      if (pattern.wind.startsWith('Đông Bắc')) assert.ok(dx < 0 && dy < 0, region.id);
      else if (pattern.wind === 'Tây Nam') assert.ok(dx > 0 && dy > 0, region.id);
      else if (pattern.wind === 'Tây Bắc') assert.ok(dx > 0 && dy < 0, region.id);
      else if (pattern.wind === 'Đông–Đông Nam') assert.ok(dx < 0 && dy > 0, region.id);
      else assert.fail('Missing direction validation for ' + pattern.wind);
      for (const [lon, lat] of [...pattern.route, pattern.high, pattern.low]) {
        assert.ok(Number.isFinite(lon) && Number.isFinite(lat) && Math.abs(lon) <= 180 && Math.abs(lat) <= 90);
      }
    }
  }
});

test('weather scenes build finite geometry and unique selectable labels for both renderers', () => {
  for (const topic of WEATHER_TOPICS) {
    for (const software of [true, false]) {
      for (const value of [0, 1]) {
        const state = { ...createEarthState('atmosphere', topic.id), progress: value, weather: { ...defaultWeatherState(topic.id), season: value } };
        const scene = buildWeatherScene(state, data, software);
        scene.advance?.(state);
        let vertices = 0;
        scene.root.traverse(object => {
          const mesh = object as THREE.Mesh;
          if (!mesh.geometry) return;
          const positions = mesh.geometry.getAttribute('position');
          vertices += positions.count;
          assert.ok(Array.from(positions.array).every(Number.isFinite));
        });
        assert.ok(vertices > 100);
        assert.equal(new Set(scene.labels.map(label => label.id)).size, scene.labels.length);
        for (const label of scene.labels) {
          assert.ok(label.point.toArray().every(Number.isFinite));
          if (label.interactive !== false) assert.ok(getWeatherFeatures(topic.id).some(feature => feature.id === (label.selectionId ?? label.id)));
          if (label.onGlobe) assert.ok(label.point.length() > 2);
        }
        disposeObject(scene.root);
      }
    }
  }
});

test('wind playback moves parcels above the globe without replacing static geometry', () => {
  const state = createEarthState('atmosphere', 'monsoon');
  const scene = buildWeatherScene(state, data, true);
  scene.advance!(state);
  const parcel = scene.root.getObjectByName('air-parcel')!;
  const first = parcel.position.clone();
  const globe = scene.root.children[0] as THREE.Mesh;
  const geometry = globe.geometry;
  scene.advance!({ ...state, progress: .37 });
  assert.ok(parcel.position.distanceTo(first) > 0);
  assert.ok(parcel.position.length() > 2);
  assert.equal(globe.geometry, geometry);
  disposeObject(scene.root);
});

test('seasonal belt animation moves the label latitudes and reuses its scene root', () => {
  const state = createEarthState('atmosphere', 'belts');
  const scene = buildWeatherScene(state, data, true);
  const root = scene.root;
  const before = scene.labels.map(label => label.point.y);
  scene.advance!({ ...state, weather: { ...state.weather, season: 1 } });
  assert.equal(scene.root, root);
  assert.ok(scene.labels.slice(1, 6).every((label, index) => label.point.y > before[index + 1]));
  disposeObject(scene.root);
});

test('weather choices survive a lesson session and older records get valid defaults', () => {
  const initial = createEarthState('atmosphere', 'monsoon');
  const saved = { ...initial, weather: { ...initial.weather, region: 'australia' as const, season: 1, feature: 'monsoon-wind' } };
  const values = new Map<string, string>();
  const store = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); }, removeItem: (key: string) => { values.delete(key); } };
  saveEarthSession(store, saved, 'geo8-b04');
  assert.deepEqual(readEarthSession(store, 'atmosphere', 'geo8-b04', 'monsoon'), saved);
  assert.deepEqual(readEarthSession(store, 'atmosphere', 'geo12-b02', 'monsoon'), initial);
  const damaged = sanitizeWeather({ view: 'circulation', hemisphere: 'invalid', region: 'invalid', season: Infinity, centerShift: 30, feature: 'itcz' });
  assert.equal(damaged.hemisphere, 'north');
  assert.equal(damaged.region, 'southeast-asia');
  assert.equal(damaged.season, 0);
  assert.equal(damaged.centerShift, 1);
  assert.equal(damaged.feature, '');
  const { weather: _weather, ...older } = createEarthState('plates');
  assert.deepEqual(sanitizeEarthState('plates', older).weather, defaultWeatherState());
});

test('the five textbook entry points open the intended weather view', () => {
  const views = { 'geo6-b15': 'formation', 'geo7-b05': 'monsoon', 'geo8-b04': 'monsoon', 'geo10-b09': 'circulation', 'geo12-b02': 'monsoon' };
  for (const [id, view] of Object.entries(views)) {
    const link = getEarthModulesForLesson(id).find(item => item.module === 'atmosphere');
    assert.ok(link);
    assert.equal(createEarthState('atmosphere', link.focus).weather.view, view);
  }
});
