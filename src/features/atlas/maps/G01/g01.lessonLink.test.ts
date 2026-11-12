import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  G01_LESSON_LINKS,
  getLessonLink,
  getLessonLinkByRegion,
  isSupportedG01Lesson,
  normalizeAntimeridianBounds
} from './g01.lessonLink';

test('getLessonLink returns verified metadata for geo7-b01 (Châu Âu)', () => {
  const link = getLessonLink('geo7-b01');
  assert.ok(link, 'Should find link for geo7-b01');
  assert.equal(link.mapId, 'G01');
  assert.equal(link.regionId, 'europe');
  assert.equal(link.presetId, 'europe-physical');
  assert.equal(link.buttonLabelVi, 'Xem bản đồ tự nhiên châu Âu');
  assert.equal(link.preferredMode, 'atlat');
  assert.ok(link.activeLayers.includes('relief'));
  assert.ok(link.activeLayers.includes('rivers_lakes'));
  assert.ok(link.activeLayers.includes('mountains'));
  assert.ok(link.activeLayers.includes('boundaries'));

  // Bounds check: [[south, west], [north, east]]
  const [[south, west], [north, east]] = link.bounds;
  assert.ok(south < north, 'South must be less than North');
  assert.ok(west < east, 'West must be less than East');
  assert.equal(south, 34.5);
  assert.equal(north, 71.5);
  assert.equal(west, -11.5);
  assert.equal(east, 65.0);
  assert.equal(link.sourceConfig.crs, 'EPSG:4326');
});

test('getLessonLink returns verified metadata for geo7-b05 (Châu Á) with antimeridian normalization', () => {
  const link = getLessonLink('geo7-b05');
  assert.ok(link, 'Should find link for geo7-b05');
  assert.equal(link.mapId, 'G01');
  assert.equal(link.regionId, 'asia');
  assert.equal(link.presetId, 'asia-physical');
  assert.equal(link.buttonLabelVi, 'Xem bản đồ tự nhiên châu Á');
  assert.equal(link.preferredMode, 'atlat');
  assert.equal(link.sourceConfig.antimeridianNormalized, true);

  // Bounds check: [[south, west], [north, east]]
  const [[south, west], [north, east]] = link.bounds;
  assert.ok(south < north, 'South must be less than North');
  assert.ok(west < east, 'West must be less than East for Leaflet view');
  assert.equal(south, -11.0);
  assert.equal(north, 77.5);
  assert.equal(west, 25.0);
  assert.ok(Math.abs(east - 190.35) < 0.001);
});

test('getLessonLink returns verified metadata for geo7-b09 (Châu Phi)', () => {
  const link = getLessonLink('geo7-b09');
  assert.ok(link, 'Should find link for geo7-b09');
  assert.equal(link.mapId, 'G01');
  assert.equal(link.regionId, 'africa');
  assert.equal(link.presetId, 'africa-physical');
  assert.equal(link.buttonLabelVi, 'Xem bản đồ tự nhiên châu Phi');
  assert.equal(link.preferredMode, 'terrain');

  const [[south, west], [north, east]] = link.bounds;
  assert.ok(south < north, 'South must be less than North');
  assert.ok(west < east, 'West must be less than East');
  assert.equal(south, -35.0);
  assert.equal(north, 37.5);
  assert.equal(west, -18.0);
  assert.equal(east, 51.5);
});

test('getLessonLink returns null for unsupported or non-existent lessons', () => {
  assert.equal(getLessonLink('geo7-b02'), null);
  assert.equal(getLessonLink('geo10-b01'), null);
  assert.equal(getLessonLink('non-existent'), null);
  assert.equal(getLessonLink(null), null);
  assert.equal(isSupportedG01Lesson('geo7-b01'), true);
  assert.equal(isSupportedG01Lesson('geo7-b02'), false);
});

test('normalizeAntimeridianBounds correctly detects and unwraps crossing 180°', () => {
  // Asia raw coordinates: West = 25.0 (Anatolia), East = -169.67 (Cape Dezhnev)
  const result = normalizeAntimeridianBounds(-11.0, 25.0, 77.5, -169.67);

  assert.equal(result.isAntimeridianCrossing, true, 'Should detect antimeridian crossing when east < west');
  assert.ok(Math.abs(result.unwrappedEast - 190.33) < 0.01, 'Unwrapped east should be -169.67 + 360 = 190.33');
  
  // True longitudinal width of Asia
  const longitudinalSpan = result.unwrappedEast - result.west;
  assert.ok(Math.abs(longitudinalSpan - 165.33) < 0.01, 'Span should be ~165.33° of longitude');

  // Center longitude should be in the eastern hemisphere
  assert.ok(result.centerLng > 80 && result.centerLng < 120, 'Center longitude should be in eastern hemisphere');

  // The eastern edge stays on the same world copy as the western edge.
  assert.equal(result.leafletBounds[0][1], 25.0);
  assert.equal(result.leafletBounds[1][1], result.unwrappedEast);
  assert.ok(result.leafletBounds[0][1] < result.leafletBounds[1][1]);
});

test('normalizeAntimeridianBounds handles standard non-crossing bounds without modification', () => {
  // Europe: West = -11.5, East = 65.0
  const result = normalizeAntimeridianBounds(34.5, -11.5, 71.5, 65.0);

  assert.equal(result.isAntimeridianCrossing, false, 'Should not detect crossing when west < east');
  assert.equal(result.unwrappedEast, 65.0);
  assert.equal(result.leafletBounds[0][1], -11.5);
  assert.equal(result.leafletBounds[1][1], 65.0);
});

test('getLessonLinkByRegion finds lesson links by regionId', () => {
  const europe = getLessonLinkByRegion('europe');
  assert.ok(europe);
  assert.equal(europe.lessonId, 'geo7-b01');

  const asia = getLessonLinkByRegion('asia');
  assert.ok(asia);
  assert.equal(asia.lessonId, 'geo7-b05');

  const africa = getLessonLinkByRegion('africa');
  assert.ok(africa);
  assert.equal(africa.lessonId, 'geo7-b09');

  assert.equal(getLessonLinkByRegion('america'), null);
});
