import test from 'node:test';
import assert from 'node:assert/strict';
import { DIRECTION_EXERCISES, SCALE_EXERCISES, bestMapRoute, groundDistanceKm, mapDirection, recallRouteResults } from './grade6MapSkills';

test('map directions follow the arrow for each practice drawing', () => {
  assert.deepEqual(DIRECTION_EXERCISES.map(task => mapDirection(task.start, task.end, task.northAngle)),
    ['Đông Bắc', 'Đông', 'Nam']);
  for (const task of DIRECTION_EXERCISES) {
    assert.equal(task.options.length, 4);
    assert.equal(task.options.filter(option => option === mapDirection(task.start, task.end, task.northAngle)).length, 1);
  }
  assert.equal(mapDirection([0, 0], [0, -10], 90), 'Tây');
  assert.equal(mapDirection([0, 0], [0, 0], 90), null);
});

test('numeric scales and scale bar segments use the same centimetre to kilometre conversion', () => {
  assert.deepEqual(SCALE_EXERCISES.map(sample => groundDistanceKm(sample.mapCentimetres, sample.denominator)), [2, 3, 1.5]);
  for (const sample of SCALE_EXERCISES) {
    assert.equal(groundDistanceKm(1, sample.denominator) * sample.mapCentimetres,
      groundDistanceKm(sample.mapCentimetres, sample.denominator));
  }
});

test('the shortest eligible route depends on the road closure', () => {
  assert.equal(bestMapRoute(false).id, 'A');
  assert.equal(bestMapRoute(true).id, 'B');
  assert.ok(bestMapRoute(true).paved);
});

test('route recall checks the order of landmarks and direction per leg', () => {
  const correct = [
    { place: 'tree', direction: 'Đông' },
    { place: 'culture', direction: 'Bắc' },
    { place: 'library', direction: 'Đông' },
  ];
  assert.ok(recallRouteResults(correct).every(result => result.place && result.direction));
  assert.deepEqual(recallRouteResults([
    { place: 'culture', direction: 'Đông' },
    { place: 'tree', direction: 'Nam' },
    correct[2],
  ]), [
    { place: false, direction: true },
    { place: false, direction: false },
    { place: true, direction: true },
  ]);
});
