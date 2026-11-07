import { LayerId, MapMode } from './g01.types';

/**
 * Interface representing a verified curriculum lesson link to G01 World Physical Map.
 * Matches Stage 5A.4B specifications.
 */
export interface G01LessonLink {
  lessonId: string;
  mapId: 'G01';
  regionId: 'europe' | 'asia' | 'africa';
  presetId: string;
  regionNameVi: string;
  buttonLabelVi: string;
  descriptionVi: string;
  bounds: [[number, number], [number, number]]; // [[south, west], [north, east]]
  center: [number, number]; // [lat, lng]
  zoom: number;
  activeLayers: LayerId[];
  preferredMode: MapMode;
  sourceConfig: {
    dataset: string;
    version: string;
    crs: string; // EPSG:4326 (WGS84)
    antimeridianNormalized: boolean;
    note: string;
  };
  keyFeatures: string[];
}

/**
 * Result structure when checking and normalizing bounding boxes across the 180° antimeridian.
 */
export interface NormalizedBoundsResult {
  south: number;
  west: number;
  north: number;
  east: number;
  isAntimeridianCrossing: boolean;
  unwrappedEast: number;
  centerLng: number;
  centerLat: number;
  leafletBounds: [[number, number], [number, number]];
}

/**
 * Normalizes longitude bounds crossing the antimeridian (180°).
 * 
 * Geographic background:
 * Mainland Asia's easternmost point (Cape Dezhnev, Chukchi Peninsula) reaches ~169°40' W (-169.67°).
 * If simple min(lon)/max(lon) is executed on raw polygon points, west becomes 26° and east becomes -169.67°.
 * Because east < west, a naïve bounding box [26, -169.67] spans backward across North America,
 * the Atlantic Ocean, and Europe (spanning ~350° of longitude - 97% of the entire globe!),
 * causing Leaflet to zoom out to the entire world or invert the view.
 * 
 * This function unwraps coordinates crossing 180° by projecting negative longitudes into continuous
 * positive longitude space (+360°), and provides Leaflet with continuous or properly clamped bounds.
 */
export function normalizeAntimeridianBounds(
  south: number,
  west: number,
  north: number,
  east: number
): NormalizedBoundsResult {
  const isCrossing = east < west;
  // Unwrap negative eastern longitude if crossing the antimeridian
  const unwrappedEast = isCrossing ? east + 360 : east;
  const centerLng = isCrossing
    ? ((west + unwrappedEast) / 2) % 360
    : (west + east) / 2;
  const centerLat = (south + north) / 2;

  // In Leaflet, to render mainland Asia without inverting across the Atlantic,
  // we clamp the Leaflet bounding box east to 180.0° while keeping continuous center
  const leafletEast = isCrossing ? 180.0 : east;

  return {
    south,
    west,
    north,
    east,
    isAntimeridianCrossing: isCrossing,
    unwrappedEast,
    centerLng,
    centerLat,
    leafletBounds: [[south, west], [north, leafletEast]]
  };
}

/**
 * Verified lesson links for pilot rollout:
 * - Lớp 7, Bài 1: Vị trí địa lí, đặc điểm tự nhiên châu Âu (geo7-b01)
 * - Lớp 7, Bài 5: Vị trí địa lí, đặc điểm tự nhiên châu Á (geo7-b05)
 * - Lớp 7, Bài 9: Vị trí địa lí, đặc điểm tự nhiên châu Phi (geo7-b09)
 */
export const G01_LESSON_LINKS: Record<string, G01LessonLink> = {
  'geo7-b01': {
    lessonId: 'geo7-b01',
    mapId: 'G01',
    regionId: 'europe',
    presetId: 'europe-physical',
    regionNameVi: 'Châu Âu',
    buttonLabelVi: 'Xem bản đồ tự nhiên châu Âu',
    descriptionVi: 'Vị trí địa lí, đặc điểm tự nhiên châu Âu: Đồng bằng Đông Âu, dãy An-pơ, Cac-pat, Uran, sông Von-ga và Đa-nuýp',
    // Verified WGS84 bounds: Mediterranean/Crete (34.5°N) to North Cape (71.5°N), Iberia (-11.5°W) to Ural Mountains (65.0°E)
    bounds: [[34.5, -11.5], [71.5, 65.0]],
    center: [52.0, 20.0],
    zoom: 4,
    activeLayers: ['relief', 'rivers_lakes', 'mountains', 'boundaries'],
    preferredMode: 'atlat',
    sourceConfig: {
      dataset: 'Natural Earth 1:50m Physical & Cultural Vectors + Esri World Physical Map',
      version: 'v5.1.0 (WGS84)',
      crs: 'EPSG:4326',
      antimeridianNormalized: false,
      note: 'Dữ liệu đa giác châu lục xác thực từ Natural Earth. Phạm vi bao quát toàn bộ lục địa châu Âu và các bán đảo chính.'
    },
    keyFeatures: [
      'Dãy An-pơ (Alps) & Đỉnh Mông Blăng (4810m)',
      'Dãy U-ran (Ural) ranh giới tự nhiên Á - Âu',
      'Đồng bằng Bắc Âu & Đồng bằng Đông Âu',
      'Sông Von-ga (3690 km) & Sông Đa-nuýp'
    ]
  },

  'geo7-b05': {
    lessonId: 'geo7-b05',
    mapId: 'G01',
    regionId: 'asia',
    presetId: 'asia-physical',
    regionNameVi: 'Châu Á',
    buttonLabelVi: 'Xem bản đồ tự nhiên châu Á',
    descriptionVi: 'Vị trí địa lí, đặc điểm tự nhiên châu Á: Dãy Hi-ma-lay-a, đỉnh Ê-vơ-rét (8848m), sơn nguyên Tây Tạng, sông Trường Giang, Hoàng Hà',
    // Verified WGS84 bounds with Antimeridian crossing normalized:
    // South: Indonesia (-11.0°S) to North: Cape Chelyuskin (77.5°N);
    // West: Anatolia / Mediterranean (25.0°E) to East: Bering Strait / Chukotka (normalized to 180.0°E, raw Cape Dezhnev at 169.67°W).
    bounds: [[-11.0, 25.0], [77.5, 180.0]],
    center: [34.0, 90.0],
    zoom: 3.5,
    activeLayers: ['relief', 'rivers_lakes', 'mountains', 'boundaries'],
    preferredMode: 'atlat',
    sourceConfig: {
      dataset: 'Natural Earth 1:50m Physical Vectors + USGS NASA SRTM DEM',
      version: 'v5.1.0 (WGS84)',
      crs: 'EPSG:4326',
      antimeridianNormalized: true,
      note: 'Xử lý vượt kinh tuyến 180°: Mũi Dezhnev (bán đảo Chukotka) ở 169°40\'T (-169.67°) được chuẩn hóa unwrapped thành +190.33°Đ, giúp Leaflet fit đúng châu Á mà không bị bao phủ toàn thế giới.'
    },
    keyFeatures: [
      'Dãy Hi-ma-lay-a & Đỉnh Ê-vơ-rét (8848.86m)',
      'Sơn nguyên Tây Tạng (nóc nhà thế giới)',
      'Sông Trường Giang (6300 km) & Sông Hoàng Hà',
      'Sông Mê Công, sông Ấn, sông Hằng',
      'Đồng bằng Ấn - Hằng & Đồng bằng Hoa Bắc'
    ]
  },

  'geo7-b09': {
    lessonId: 'geo7-b09',
    mapId: 'G01',
    regionId: 'africa',
    presetId: 'africa-physical',
    regionNameVi: 'Châu Phi',
    buttonLabelVi: 'Xem bản đồ tự nhiên châu Phi',
    descriptionVi: 'Vị trí địa lí, đặc điểm tự nhiên châu Phi: Hoang mạc Xa-ha-ra, sông Nin dài nhất thế giới, hồ Vích-to-ri-a và đỉnh Ki-li-man-gia-rô',
    // Verified WGS84 bounds: Cape Agulhas (-35.0°S) to Ras ben Sakka (37.5°N), Dakar (-18.0°W) to Ras Hafun / Somalia (51.5°E)
    bounds: [[-35.0, -18.0], [37.5, 51.5]],
    center: [3.0, 22.0],
    zoom: 3.5,
    activeLayers: ['relief', 'rivers_lakes', 'mountains', 'boundaries'],
    preferredMode: 'terrain',
    sourceConfig: {
      dataset: 'Natural Earth 1:50m Physical Vectors + USGS NASA SRTM DEM',
      version: 'v5.1.0 (WGS84)',
      crs: 'EPSG:4326',
      antimeridianNormalized: false,
      note: 'Dữ liệu đa giác châu Phi xác thực từ Natural Earth. Thể hiện rõ khối lục địa đồ sộ, bồn địa Côn-gô và thung lũng tách giãn Đông Phi.'
    },
    keyFeatures: [
      'Sông Nin (Nile) dài nhất hành tinh (6650 km)',
      'Đỉnh Ki-li-man-gia-rô (5895m) phủ tuyết xích đạo',
      'Sơn nguyên Đông Phi & Bồn địa Côn-gô',
      'Hoang mạc Xa-ha-ra lớn nhất thế giới',
      'Hồ Vích-to-ri-a (Victoria)'
    ]
  }
};

/**
 * Retrieve lesson link by lessonId (case-insensitive).
 */
export function getLessonLink(lessonId?: string | null): G01LessonLink | null {
  if (!lessonId) return null;
  const normalized = lessonId.trim().toLowerCase();
  return G01_LESSON_LINKS[normalized] || null;
}

/**
 * Retrieve lesson link by regionId (europe, asia, africa).
 */
export function getLessonLinkByRegion(regionId?: string | null): G01LessonLink | null {
  if (!regionId) return null;
  const normalized = regionId.trim().toLowerCase();
  const match = Object.values(G01_LESSON_LINKS).find((l) => l.regionId === normalized);
  return match || null;
}

/**
 * Check if a given lessonId has an active G01 map link.
 */
export function isSupportedG01Lesson(lessonId?: string | null): boolean {
  return !!getLessonLink(lessonId);
}
