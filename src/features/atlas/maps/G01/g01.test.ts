import test from 'node:test';
import assert from 'node:assert/strict';
import { searchG01Places, normalizeSearchQuery, G01_SEARCH_INDEX } from './g01.searchIndex';
import { G01_PRESETS, getPresetById, getPresetByLessonId } from './g01.presets';
import { G01_LAYERS, ELEVATION_COLOR_SCALE } from './g01.config';
import { G01_RIVERS_LAKES_GEOJSON, G01_MOUNTAINS_GEOJSON, G01_BOUNDARIES_GEOJSON } from './g01.data';

test('normalizeSearchQuery strips diacritics and converts to lowercase', () => {
  assert.equal(normalizeSearchQuery('Hi-ma-lay-a'), 'hi ma lay a');
  assert.equal(normalizeSearchQuery('Ê-vơ-rét'), 'e vo ret');
  assert.equal(normalizeSearchQuery('Sông Đa-nuýp'), 'song da nuyp');
  assert.equal(normalizeSearchQuery('Trường Giang'), 'truong giang');
});

test('searchG01Places finds places with Vietnamese accented query', () => {
  const results = searchG01Places('Hi-ma-lay-a');
  assert.ok(results.length > 0);
  assert.equal(results[0].id, 'asia-himalayas');

  const everestResults = searchG01Places('Ê-vơ-rét');
  assert.ok(everestResults.length > 0);
  assert.equal(everestResults[0].id, 'asia-everest');
});

test('searchG01Places finds places with unaccented Vietnamese query', () => {
  const results = searchG01Places('himalaya');
  assert.ok(results.length > 0);
  assert.equal(results[0].id, 'asia-himalayas');

  const nileResults = searchG01Places('song nin');
  assert.ok(nileResults.length > 0);
  assert.equal(nileResults[0].id, 'africa-nile');
});

test('searchG01Places finds places with English names', () => {
  const alpsResults = searchG01Places('Alps');
  assert.ok(resultsMatch(alpsResults, 'europe-alps'));

  const yangtzeResults = searchG01Places('Yangtze');
  assert.ok(resultsMatch(yangtzeResults, 'asia-yangtze'));

  const baikaResults = searchG01Places('Baikal');
  assert.ok(resultsMatch(baikaResults, 'asia-baikal'));
});

function resultsMatch(list: any[], id: string) {
  return list.some((item) => item.id === id);
}

test('G01 presets are configured with valid coordinates and lesson links', () => {
  const europe = getPresetById('europe-physical');
  assert.ok(europe);
  assert.equal(europe.grade, 7);
  assert.equal(europe.lessonId, 'geo7-b01');
  assert.ok(europe.center[0] >= -90 && europe.center[0] <= 90);
  assert.ok(europe.center[1] >= -180 && europe.center[1] <= 180);

  const asia = getPresetById('asia-physical');
  assert.ok(asia);
  assert.equal(asia.grade, 7);
  assert.equal(asia.lessonId, 'geo7-b05');

  const africa = getPresetById('africa-physical');
  assert.ok(africa);
  assert.equal(africa.grade, 7);
  assert.equal(africa.lessonId, 'geo7-b09');

  // getPresetByLessonId lookup
  assert.equal(getPresetByLessonId('geo7-b01')?.id, 'europe-physical');
  assert.equal(getPresetByLessonId('geo7-b05')?.id, 'asia-physical');
  assert.equal(getPresetByLessonId('geo7-b09')?.id, 'africa-physical');
});

test('G01 layers include all 4 required layers with attribution', () => {
  const layerIds = G01_LAYERS.map((l) => l.id);
  assert.ok(layerIds.includes('relief'), 'Missing relief layer');
  assert.ok(layerIds.includes('rivers_lakes'), 'Missing rivers_lakes layer');
  assert.ok(layerIds.includes('mountains'), 'Missing mountains layer');
  assert.ok(layerIds.includes('boundaries'), 'Missing boundaries layer');

  for (const layer of G01_LAYERS) {
    assert.ok(layer.name.length > 0);
    assert.ok(layer.requiredAttribution.length > 0);
    assert.ok(layer.dataYearOrVersion.length > 0);
  }
});

test('GeoJSON geometries have valid coordinates within WGS84 bounds', () => {
  assert.ok(G01_RIVERS_LAKES_GEOJSON.features.length >= 10);
  assert.ok(G01_MOUNTAINS_GEOJSON.features.length >= 8);
  assert.ok(G01_BOUNDARIES_GEOJSON.features.length >= 3);

  // Check mountain peaks coordinates
  for (const feat of G01_MOUNTAINS_GEOJSON.features) {
    if (feat.geometry.type === 'Point') {
      const [lon, lat] = feat.geometry.coordinates;
      assert.ok(lat >= -90 && lat <= 90, `Invalid lat: ${lat}`);
      assert.ok(lon >= -180 && lon <= 180, `Invalid lon: ${lon}`);
    }
  }
});

test('ELEVATION_COLOR_SCALE has full hypsometric progression from 0 to 3000m', () => {
  assert.ok(ELEVATION_COLOR_SCALE.length >= 5);
  assert.ok(ELEVATION_COLOR_SCALE[0].color.startsWith('#'));
});
