import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {
  normalizeLongitude,
  validateLatitude,
  latLonToLocalPosition,
  localPositionToLatLon,
  localToEarthWorld,
  earthWorldToLocal,
  formatLatLonVietnamese,
  geoToEarthMeshLocal,
  DEFAULT_CALIBRATION_CONFIG,
  REFERENCE_LANDMARKS,
} from './geoCoordinates';

test('normalizeLongitude normalizes angles into [-180, 180]', () => {
  assert.equal(normalizeLongitude(0), 0);
  assert.equal(normalizeLongitude(105), 105);
  assert.equal(normalizeLongitude(-74), -74);
  assert.equal(normalizeLongitude(180), -180); // Standard wrap boundary
  assert.equal(normalizeLongitude(-180), -180);
  assert.equal(normalizeLongitude(190), -170);
  assert.equal(normalizeLongitude(-190), 170);
  assert.equal(normalizeLongitude(360), 0);
  assert.equal(normalizeLongitude(540), -180);
});

test('validateLatitude clamps into [-90, 90] and handles NaNs', () => {
  assert.equal(validateLatitude(21.03), 21.03);
  assert.equal(validateLatitude(-33.87), -33.87);
  assert.equal(validateLatitude(95), 90);
  assert.equal(validateLatitude(-120), -90);
  assert.equal(validateLatitude(NaN), 0);
});

test('latLonToLocalPosition and localPositionToLatLon round-trip accurately', () => {
  const testCoords = [
    { lat: 21.0285, lon: 105.8542 }, // Hanoi
    { lat: 51.5074, lon: -0.1278 },  // London
    { lat: 40.7128, lon: -74.0060 }, // New York
    { lat: -33.8688, lon: 151.2093 },// Sydney
    { lat: 0, lon: 0 },              // Prime meridian & Equator
    { lat: 0, lon: 90 },             // Equator East
    { lat: 0, lon: -90 },            // Equator West
    { lat: 23.4368, lon: 45.0 },     // Tropic of Cancer
    { lat: -23.4368, lon: -45.0 },   // Tropic of Capricorn
  ];

  for (const { lat, lon } of testCoords) {
    const pos = latLonToLocalPosition(lat, lon, 2.5, DEFAULT_CALIBRATION_CONFIG);
    const converted = localPositionToLatLon(pos, DEFAULT_CALIBRATION_CONFIG);

    assert.ok(
      Math.abs(converted.latDeg - lat) < 0.01,
      `Latitude mismatch for (${lat}, ${lon}): got ${converted.latDeg}`
    );
    assert.ok(
      Math.abs(converted.lonDeg - lon) < 0.01,
      `Longitude mismatch for (${lat}, ${lon}): got ${converted.lonDeg}`
    );
  }
});

test('polar coordinates do not result in NaN or math explosion', () => {
  // North Pole
  const northPos = latLonToLocalPosition(90, 0, 2.5, DEFAULT_CALIBRATION_CONFIG);
  assert.ok(!Number.isNaN(northPos.x) && !Number.isNaN(northPos.y) && !Number.isNaN(northPos.z));
  assert.ok(Math.abs(northPos.y - 2.5) < 1e-4);
  const northRecovered = localPositionToLatLon(northPos, DEFAULT_CALIBRATION_CONFIG);
  assert.equal(northRecovered.latDeg, 90);

  // South Pole
  const southPos = latLonToLocalPosition(-90, 0, 2.5, DEFAULT_CALIBRATION_CONFIG);
  assert.ok(!Number.isNaN(southPos.x) && !Number.isNaN(southPos.y) && !Number.isNaN(southPos.z));
  assert.ok(Math.abs(southPos.y - (-2.5)) < 1e-4);
  const southRecovered = localPositionToLatLon(southPos, DEFAULT_CALIBRATION_CONFIG);
  assert.equal(southRecovered.latDeg, -90);
});

test('localToEarthWorld and earthWorldToLocal transform positions correctly', () => {
  const parent = new THREE.Group();
  parent.position.set(10, 20, 30);
  parent.scale.set(2, 2, 2);
  parent.rotation.y = Math.PI / 2;

  const localPt = new THREE.Vector3(1, 2, 3);
  const worldPt = localToEarthWorld(localPt, parent);
  const roundtripLocal = earthWorldToLocal(worldPt, parent);

  assert.ok(Math.abs(roundtripLocal.x - localPt.x) < 1e-4);
  assert.ok(Math.abs(roundtripLocal.y - localPt.y) < 1e-4);
  assert.ok(Math.abs(roundtripLocal.z - localPt.z) < 1e-4);
});

test('formatLatLonVietnamese formats coordinates with B/N and Đ/T notation', () => {
  assert.equal(formatLatLonVietnamese(21.03, 105.85), '21.03° B, 105.85° Đ');
  assert.equal(formatLatLonVietnamese(-33.87, 151.21), '33.87° N, 151.21° Đ');
  assert.equal(formatLatLonVietnamese(40.71, -74.01), '40.71° B, 74.01° T');
});

test('geoToEarthMeshLocal calculates correct mesh-local coordinates for Earth GLB', () => {
  // (0°, 0°) => (1, 0, 0)
  const p00 = geoToEarthMeshLocal(0, 0, 0);
  assert.ok(Math.abs(p00.x - 1) < 1e-4);
  assert.ok(Math.abs(p00.y - 0) < 1e-4);
  assert.ok(Math.abs(p00.z - 0) < 1e-4);

  // (90°, 0°) => North Pole (0, 0, 1)
  const pNorth = geoToEarthMeshLocal(90, 0, 0);
  assert.ok(Math.abs(pNorth.x - 0) < 1e-4);
  assert.ok(Math.abs(pNorth.y - 0) < 1e-4);
  assert.ok(Math.abs(pNorth.z - 1) < 1e-4);

  // (-90°, 0°) => South Pole (0, 0, -1)
  const pSouth = geoToEarthMeshLocal(-90, 0, 0);
  assert.ok(Math.abs(pSouth.x - 0) < 1e-4);
  assert.ok(Math.abs(pSouth.y - 0) < 1e-4);
  assert.ok(Math.abs(pSouth.z - (-1)) < 1e-4);

  // (0°, 90°Đ) => (0, 1, 0)
  const pEast = geoToEarthMeshLocal(0, 90, 0);
  assert.ok(Math.abs(pEast.x - 0) < 1e-4);
  assert.ok(Math.abs(pEast.y - 1) < 1e-4);
  assert.ok(Math.abs(pEast.z - 0) < 1e-4);

  // Test landmark calculations without NaN or explosion
  const hanoi = geoToEarthMeshLocal(21.0285, 105.8542, 0.01);
  assert.ok(!Number.isNaN(hanoi.x) && !Number.isNaN(hanoi.y) && !Number.isNaN(hanoi.z));

  const london = geoToEarthMeshLocal(51.5074, -0.1278, 0.01);
  assert.ok(!Number.isNaN(london.x) && !Number.isNaN(london.y) && !Number.isNaN(london.z));

  const newyork = geoToEarthMeshLocal(40.7128, -74.0060, 0.01);
  assert.ok(!Number.isNaN(newyork.x) && !Number.isNaN(newyork.y) && !Number.isNaN(newyork.z));

  const sydney = geoToEarthMeshLocal(-33.8688, 151.2093, 0.01);
  assert.ok(!Number.isNaN(sydney.x) && !Number.isNaN(sydney.y) && !Number.isNaN(sydney.z));
});

