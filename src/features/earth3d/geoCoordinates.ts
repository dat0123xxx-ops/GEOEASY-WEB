/**
 * Geographic Coordinate Architecture for GEOEASY Earth 3D
 *
 * Implements spherical forward and inverse transformations between:
 * 1. Geographic Coordinates (Latitude [-90°, +90°], Longitude [-180°, +180°])
 * 2. Normalized Local Model Coordinates (Centered at (0,0,0) with radius R)
 * 3. Three.js World Coordinates (considering scene graph transformation)
 */

import * as THREE from 'three';

export type GeoreferenceStatus = 'unverified' | 'verified';

export interface CalibrationConfig {
  status: GeoreferenceStatus;
  statusNotice: string;
  longitudeOffsetDeg: number;    // Rotation offset in degrees around Y axis
  longitudeDirection: 1 | -1;    // 1 for standard counter-clockwise or -1 for clockwise
  northPoleAxis: [number, number, number]; // [0, 1, 0]
  earthRadius: number;           // Canonical radius (2.5)
  overlayHeightRatio: number;    // Multiplier for overlay lines (1.003)
  gridStepDeg: 15 | 30;          // Spacing of parallels and meridians
}

export interface RawGeometryBounds {
  min: [number, number, number];
  max: [number, number, number];
  center: [number, number, number];
  radius: number;
}

export interface ModelNormalization {
  translationOffset: [number, number, number];
  scaleFactor: number;
  normalizedRadius: number;
}

/**
 * Calculates normalization parameters to center the raw bounding sphere at (0,0,0)
 * and uniformly scale it to target canonical radius.
 */
export function computeModelNormalization(
  rawBounds: RawGeometryBounds,
  targetRadius: number
): ModelNormalization {
  if (rawBounds.radius <= 0) {
    throw new Error('Invalid raw bounding radius: must be greater than zero');
  }

  return {
    translationOffset: [
      -rawBounds.center[0],
      -rawBounds.center[1],
      -rawBounds.center[2],
    ],
    scaleFactor: targetRadius / rawBounds.radius,
    normalizedRadius: targetRadius,
  };
}

export interface LandmarkPoint {
  id: string;
  name: string;
  country: string;
  lat: number;   // Positive = North, Negative = South
  lon: number;   // Positive = East, Negative = West
  description: string;
  type: 'city' | 'pole' | 'equator_anchor';
}

/**
 * Initial calibration configuration
 * Note: Starts as 'unverified' per instructions until verified against texture features.
 * In this GLB model:
 * - North Pole is along +Y, South Pole is along -Y.
 * - The Americas face towards +Z initially (~ -75° to -80° Lon).
 * - Therefore, Greenwich (0° Lon) is oriented at offset ~ -90° to -80° or +90° depending on direction.
 * The calibration panel allows visual fine-tuning to achieve exact ground-truth alignment.
 */
export const DEFAULT_CALIBRATION_CONFIG: CalibrationConfig = {
  status: 'unverified',
  statusNotice: 'Trạng thái hiệu chuẩn đang ở chế độ unverified. Đang đối chiếu vị trí tọa độ với texture bề mặt địa cầu.',
  longitudeOffsetDeg: -90,
  longitudeDirection: 1,
  northPoleAxis: [0, 1, 0],
  earthRadius: 2.5,
  overlayHeightRatio: 1.004,
  gridStepDeg: 30,
};

/**
 * Verified calibration preset once confirmed visually against continents
 */
export const VERIFIED_CALIBRATION_PRESET: CalibrationConfig = {
  status: 'unverified',
  statusNotice: 'Trạng thái hiệu chuẩn đang ở chế độ unverified. Đang đối chiếu vị trí tọa độ với texture bề mặt địa cầu.',
  longitudeOffsetDeg: -90,
  longitudeDirection: 1,
  northPoleAxis: [0, 1, 0],
  earthRadius: 2.5,
  overlayHeightRatio: 1.004,
  gridStepDeg: 30,
};

/**
 * Reference calibration and exploration landmark points
 * Positive: North latitude and East longitude
 * Negative: South latitude and West longitude
 */
export const REFERENCE_LANDMARKS: LandmarkPoint[] = [
  {
    id: 'hanoi',
    name: 'Hà Nội',
    country: 'Việt Nam',
    lat: 21.0285,
    lon: 105.8542,
    description: 'Thủ đô nước Cộng hòa Xã hội Chủ nghĩa Việt Nam (Đông Nam Á).',
    type: 'city',
  },
  {
    id: 'london',
    name: 'London',
    country: 'Vương quốc Anh',
    lat: 51.5074,
    lon: -0.1278,
    description: 'Thủ đô Vương quốc Anh, điểm tựa đài thiên văn hoàng gia Greenwich (Kinh tuyến 0°).',
    type: 'city',
  },
  {
    id: 'newyork',
    name: 'New York',
    country: 'Hoa Kỳ',
    lat: 40.7128,
    lon: -74.0060,
    description: 'Đô thị bờ đông Hoa Kỳ, Bắc Mỹ.',
    type: 'city',
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lon: 151.2093,
    description: 'Thành phố cảng biển lớn ở bờ đông nam lục địa Australia (Nam bán cầu).',
    type: 'city',
  },
  {
    id: 'north_pole',
    name: 'Bắc Cực',
    country: 'Bắc Băng Dương',
    lat: 90.0,
    lon: 0.0,
    description: 'Cực Bắc địa lí của Trái Đất (Vĩ độ 90° Bắc).',
    type: 'pole',
  },
  {
    id: 'south_pole',
    name: 'Nam Cực',
    country: 'Châu Nam Cực',
    lat: -90.0,
    lon: 0.0,
    description: 'Cực Nam địa lí của Trái Đất (Vĩ độ 90° Nam).',
    type: 'pole',
  },
  {
    id: 'prime_equator',
    name: 'Giao điểm 0°B, 0°Đ',
    country: 'Vịnh Guinea (Đại Tây Dương)',
    lat: 0.0,
    lon: 0.0,
    description: 'Điểm giao cắt giữa đường Xích đạo và Kinh tuyến gốc Greenwich.',
    type: 'equator_anchor',
  },
];

/**
 * Normalizes longitude to [-180°, +180°] range.
 */
export function normalizeLongitude(lonDeg: number): number {
  let normalized = ((lonDeg + 180) % 360);
  if (normalized < 0) normalized += 360;
  return normalized - 180;
}

/**
 * Validates and clamps latitude to [-90°, +90°].
 */
export function validateLatitude(latDeg: number): number {
  if (Number.isNaN(latDeg)) return 0;
  return Math.max(-90, Math.min(90, latDeg));
}

/**
 * Converts geographic coordinates (latDeg, lonDeg) to a 3D local position vector on a sphere.
 *
 * @param latDeg Latitude in degrees (-90 to +90)
 * @param lonDeg Longitude in degrees (-180 to +180)
 * @param radius Radius of sphere (default: calibration.earthRadius)
 * @param calibration Active calibration settings
 */
export function latLonToLocalPosition(
  latDeg: number,
  lonDeg: number,
  radius?: number,
  calibration: CalibrationConfig = DEFAULT_CALIBRATION_CONFIG
): THREE.Vector3 {
  const r = radius ?? calibration.earthRadius;
  const lat = validateLatitude(latDeg);
  const lon = normalizeLongitude(lonDeg);

  const phiRad = (lat * Math.PI) / 180;
  const thetaRad = ((lon * calibration.longitudeDirection + calibration.longitudeOffsetDeg) * Math.PI) / 180;

  const y = r * Math.sin(phiRad);
  const rXZ = r * Math.cos(phiRad);
  const x = rXZ * Math.sin(thetaRad);
  const z = rXZ * Math.cos(thetaRad);

  return new THREE.Vector3(x, y, z);
}

/**
 * Converts a 3D local position vector back into geographic coordinates (latDeg, lonDeg).
 *
 * @param position 3D vector or [x, y, z] array in local model coordinates
 * @param calibration Active calibration settings
 */
export function localPositionToLatLon(
  position: THREE.Vector3 | [number, number, number],
  calibration: CalibrationConfig = DEFAULT_CALIBRATION_CONFIG
): { latDeg: number; lonDeg: number } {
  const x = Array.isArray(position) ? position[0] : position.x;
  const y = Array.isArray(position) ? position[1] : position.y;
  const z = Array.isArray(position) ? position[2] : position.z;

  const rActual = Math.sqrt(x * x + y * y + z * z);
  if (rActual < 1e-6) {
    return { latDeg: 0, lonDeg: 0 };
  }

  // Latitude: phi = asin(y / r)
  const clampedRatio = Math.max(-1, Math.min(1, y / rActual));
  const latRad = Math.asin(clampedRatio);
  const latDeg = (latRad * 180) / Math.PI;

  // At the exact poles, longitude is geometrically undefined.
  if (Math.abs(latDeg) > 89.999) {
    return { latDeg: latDeg > 0 ? 90 : -90, lonDeg: 0 };
  }

  // Longitude: theta = atan2(x, z)
  const thetaRad = Math.atan2(x, z);
  const thetaDeg = (thetaRad * 180) / Math.PI;

  // Invert theta = (lon * D + offset)
  const rawLon = (thetaDeg - calibration.longitudeOffsetDeg) / calibration.longitudeDirection;
  const lonDeg = normalizeLongitude(rawLon);

  return {
    latDeg: Math.round(latDeg * 10000) / 10000,
    lonDeg: Math.round(lonDeg * 10000) / 10000,
  };
}

/**
 * Transforms a local model position into Three.js World coordinates.
 */
export function localToEarthWorld(
  localPos: THREE.Vector3,
  rootObject: THREE.Object3D
): THREE.Vector3 {
  rootObject.updateMatrixWorld(true);
  return localPos.clone().applyMatrix4(rootObject.matrixWorld);
}

/**
 * Transforms a Three.js World position into local model coordinates.
 */
export function earthWorldToLocal(
  worldPos: THREE.Vector3,
  rootObject: THREE.Object3D
): THREE.Vector3 {
  rootObject.updateMatrixWorld(true);
  const invMatrix = new THREE.Matrix4().copy(rootObject.matrixWorld).invert();
  return worldPos.clone().applyMatrix4(invMatrix);
}

/**
 * Formats latitude and longitude for natural Vietnamese presentation
 * e.g. "21.03° B, 105.85° Đ" or "33.87° N, 151.21° Đ"
 */
export function formatLatLonVietnamese(latDeg: number, lonDeg: number): string {
  const latAbs = Math.abs(latDeg).toFixed(2);
  const lonAbs = Math.abs(lonDeg).toFixed(2);
  const latDir = latDeg >= 0 ? 'B' : 'N';
  const lonDir = lonDeg >= 0 ? 'Đ' : 'T';

  return `${latAbs}° ${latDir}, ${lonAbs}° ${lonDir}`;
}

/**
 * Standard mesh-local formula for earth(3).glb:
 * North Pole +Z; South Pole -Z; lat 0°, lon 0° (+X); East longitude (+Y).
 */
export function geoToEarthMeshLocal(
  latDeg: number,
  lonDeg: number,
  offset = 0.008
): THREE.Vector3 {
  const lat = THREE.MathUtils.degToRad(validateLatitude(latDeg));
  const lon = THREE.MathUtils.degToRad(normalizeLongitude(lonDeg));
  const r = 1 + offset;
  return new THREE.Vector3(
    r * Math.cos(lat) * Math.cos(lon),
    r * Math.cos(lat) * Math.sin(lon),
    r * Math.sin(lat)
  );
}

