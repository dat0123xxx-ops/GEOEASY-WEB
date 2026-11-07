/**
 * Simplified Verified GeoJSON Features for G01 Layers
 * Source: Natural Earth 1:50m / 1:110m Physical & Cultural Vectors (WGS84 EPSG:4326)
 */

export interface GeoJsonFeatureCollection {
  type: 'FeatureCollection';
  features: Array<{
    type: 'Feature';
    id: string;
    properties: {
      nameVi: string;
      nameEn: string;
      category: 'river' | 'lake' | 'mountain_range' | 'peak' | 'boundary';
      elevationOrLength?: string;
      continent: string;
    };
    geometry: {
      type: 'LineString' | 'MultiLineString' | 'Point' | 'Polygon';
      coordinates: any;
    };
  }>;
}

/**
 * Major River Paths and Lake Polygons (Layer: rivers_lakes)
 */
export const G01_RIVERS_LAKES_GEOJSON: GeoJsonFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    // Sông Nin (Nile)
    {
      type: 'Feature',
      id: 'river-nile',
      properties: {
        nameVi: 'Sông Nin',
        nameEn: 'Nile River',
        category: 'river',
        elevationOrLength: '6 650 km',
        continent: 'Châu Phi'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [31.8, -2.5], [32.5, 0.4], [31.5, 4.8], [30.5, 9.5],
          [32.5, 15.6], [32.0, 19.5], [31.0, 22.0], [32.9, 24.0],
          [31.2, 30.0], [31.5, 31.5]
        ]
      }
    },
    // Sông A-ma-dôn (Amazon)
    {
      type: 'Feature',
      id: 'river-amazon',
      properties: {
        nameVi: 'Sông A-ma-dôn',
        nameEn: 'Amazon River',
        category: 'river',
        elevationOrLength: '6 400 km',
        continent: 'Châu Mỹ'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-76.5, -4.5], [-73.5, -3.8], [-70.0, -4.0], [-65.0, -3.2],
          [-60.0, -3.1], [-55.0, -2.4], [-51.0, -0.5]
        ]
      }
    },
    // Sông Trường Giang (Yangtze)
    {
      type: 'Feature',
      id: 'river-yangtze',
      properties: {
        nameVi: 'Sông Trường Giang (Dương Tử)',
        nameEn: 'Yangtze River',
        category: 'river',
        elevationOrLength: '6 300 km',
        continent: 'Châu Á'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [91.5, 33.5], [97.2, 31.0], [100.5, 27.0], [104.5, 28.5],
          [109.5, 30.5], [114.5, 30.5], [118.5, 32.0], [121.8, 31.5]
        ]
      }
    },
    // Sông Hoàng Hà (Yellow River)
    {
      type: 'Feature',
      id: 'river-yellow',
      properties: {
        nameVi: 'Sông Hoàng Hà',
        nameEn: 'Yellow River',
        category: 'river',
        elevationOrLength: '5 464 km',
        continent: 'Châu Á'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [96.0, 35.0], [101.5, 36.0], [104.0, 38.5], [108.0, 40.5],
          [111.0, 39.0], [110.5, 34.5], [114.0, 35.0], [119.0, 37.5]
        ]
      }
    },
    // Sông Mê Công (Mekong)
    {
      type: 'Feature',
      id: 'river-mekong',
      properties: {
        nameVi: 'Sông Mê Công',
        nameEn: 'Mekong River',
        category: 'river',
        elevationOrLength: '4 350 km',
        continent: 'Châu Á'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [94.5, 33.0], [98.5, 29.0], [100.5, 21.5], [102.5, 18.0],
          [105.0, 16.0], [106.0, 12.0], [106.5, 10.0]
        ]
      }
    },
    // Sông Von-ga (Volga)
    {
      type: 'Feature',
      id: 'river-volga',
      properties: {
        nameVi: 'Sông Von-ga',
        nameEn: 'Volga River',
        category: 'river',
        elevationOrLength: '3 690 km',
        continent: 'Châu Âu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [33.0, 57.0], [37.5, 57.5], [44.0, 56.5], [49.0, 55.5],
          [48.0, 51.5], [44.5, 48.7], [48.0, 46.0]
        ]
      }
    },
    // Sông Đa-nuýp (Danube)
    {
      type: 'Feature',
      id: 'river-danube',
      properties: {
        nameVi: 'Sông Đa-nuýp',
        nameEn: 'Danube River',
        category: 'river',
        elevationOrLength: '2 850 km',
        continent: 'Châu Âu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [8.5, 48.0], [12.0, 49.0], [16.5, 48.2], [19.0, 47.5],
          [20.5, 44.8], [24.0, 44.0], [28.5, 45.2], [29.5, 45.0]
        ]
      }
    },
    // Sông Côn-gô (Congo)
    {
      type: 'Feature',
      id: 'river-congo',
      properties: {
        nameVi: 'Sông Côn-gô',
        nameEn: 'Congo River',
        category: 'river',
        elevationOrLength: '4 700 km',
        continent: 'Châu Phi'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [26.0, -11.5], [26.5, -4.5], [25.0, 0.5], [22.0, 2.0],
          [18.0, 0.0], [15.5, -4.0], [12.5, -6.0]
        ]
      }
    },
    // Sông Mi-xi-xi-pi (Mississippi)
    {
      type: 'Feature',
      id: 'river-mississippi',
      properties: {
        nameVi: 'Sông Mi-xi-xi-pi',
        nameEn: 'Mississippi River',
        category: 'river',
        elevationOrLength: '3 766 km',
        continent: 'Châu Mỹ'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-95.0, 47.5], [-93.0, 45.0], [-91.0, 42.0], [-90.0, 38.5],
          [-89.5, 36.5], [-91.0, 32.5], [-89.5, 29.5]
        ]
      }
    },
    // Hồ Bai-can (Lake Baikal)
    {
      type: 'Feature',
      id: 'lake-baikal',
      properties: {
        nameVi: 'Hồ Bai-can',
        nameEn: 'Lake Baikal',
        category: 'lake',
        elevationOrLength: 'Sâu 1 642 m (Sâu nhất thế giới)',
        continent: 'Châu Á'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [103.7, 51.7], [105.0, 52.5], [107.5, 53.5], [109.5, 55.5],
          [109.0, 55.8], [106.5, 54.0], [104.0, 52.0], [103.7, 51.7]
        ]]
      }
    },
    // Hồ Vích-to-ri-a (Lake Victoria)
    {
      type: 'Feature',
      id: 'lake-victoria',
      properties: {
        nameVi: 'Hồ Vích-to-ri-a',
        nameEn: 'Lake Victoria',
        category: 'lake',
        elevationOrLength: 'Diện tích 68 870 km²',
        continent: 'Châu Phi'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [31.8, -0.5], [33.5, -0.2], [34.5, -1.0], [34.0, -2.5],
          [32.5, -2.8], [31.6, -1.8], [31.8, -0.5]
        ]]
      }
    },
    // Biển Ca-xpi (Caspian Sea)
    {
      type: 'Feature',
      id: 'lake-caspian',
      properties: {
        nameVi: 'Biển Ca-xpi (Hồ Caspi)',
        nameEn: 'Caspian Sea',
        category: 'lake',
        elevationOrLength: 'Diện tích 371 000 km²',
        continent: 'Châu Á'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [48.0, 46.0], [53.0, 45.0], [54.0, 40.0], [53.5, 37.0],
          [49.5, 37.5], [49.0, 41.5], [48.0, 46.0]
        ]]
      }
    }
  ]
};

/**
 * Mountain Ranges & Peak Points (Layer: mountains)
 */
export const G01_MOUNTAINS_GEOJSON: GeoJsonFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    // Dãy Hi-ma-lay-a (LineString)
    {
      type: 'Feature',
      id: 'range-himalayas',
      properties: {
        nameVi: 'Dãy Hi-ma-lay-a',
        nameEn: 'Himalayas',
        category: 'mountain_range',
        elevationOrLength: 'Đỉnh Ê-vơ-rét 8 848.86 m',
        continent: 'Châu Á'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [74.0, 35.5], [77.5, 32.5], [81.5, 30.0], [85.5, 28.5],
          [89.5, 27.5], [94.5, 28.5]
        ]
      }
    },
    // Đỉnh Ê-vơ-rét (Point)
    {
      type: 'Feature',
      id: 'peak-everest',
      properties: {
        nameVi: 'Đỉnh Ê-vơ-rét (Everest)',
        nameEn: 'Mount Everest',
        category: 'peak',
        elevationOrLength: '8 848.86 m (Cao nhất thế giới)',
        continent: 'Châu Á'
      },
      geometry: {
        type: 'Point',
        coordinates: [86.9250, 27.9881]
      }
    },
    // Dãy An-pơ (Alps)
    {
      type: 'Feature',
      id: 'range-alps',
      properties: {
        nameVi: 'Dãy An-pơ',
        nameEn: 'Alps',
        category: 'mountain_range',
        elevationOrLength: 'Đỉnh Mông Blăng 4 810 m',
        continent: 'Châu Âu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [5.5, 44.0], [6.8, 45.8], [8.5, 46.5], [11.5, 47.0],
          [14.5, 46.5], [16.0, 47.5]
        ]
      }
    },
    // Đỉnh Mông Blăng (Mont Blanc)
    {
      type: 'Feature',
      id: 'peak-mont-blanc',
      properties: {
        nameVi: 'Đỉnh Mông Blăng (Mont Blanc)',
        nameEn: 'Mont Blanc',
        category: 'peak',
        elevationOrLength: '4 810 m',
        continent: 'Châu Âu'
      },
      geometry: {
        type: 'Point',
        coordinates: [6.8652, 45.8326]
      }
    },
    // Dãy U-ran (Ural)
    {
      type: 'Feature',
      id: 'range-ural',
      properties: {
        nameVi: 'Dãy U-ran',
        nameEn: 'Ural Mountains',
        category: 'mountain_range',
        elevationOrLength: 'Ranh giới Á - Âu',
        continent: 'Châu Âu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [59.0, 68.0], [60.0, 64.0], [59.0, 60.0], [58.5, 56.0], [57.0, 51.5]
        ]
      }
    },
    // Dãy An-đét (Andes)
    {
      type: 'Feature',
      id: 'range-andes',
      properties: {
        nameVi: 'Dãy An-đét',
        nameEn: 'Andes Mountains',
        category: 'mountain_range',
        elevationOrLength: 'Dài > 7 000 km, Đỉnh Aconcagua 6 961 m',
        continent: 'Châu Mỹ'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-75.0, 10.0], [-77.0, 2.0], [-79.0, -5.0], [-76.0, -13.0],
          [-68.0, -22.0], [-70.0, -33.0], [-73.0, -45.0], [-68.0, -54.0]
        ]
      }
    },
    // Đỉnh Ki-li-man-gia-rô (Kilimanjaro)
    {
      type: 'Feature',
      id: 'peak-kilimanjaro',
      properties: {
        nameVi: 'Đỉnh Ki-li-man-gia-rô',
        nameEn: 'Mount Kilimanjaro',
        category: 'peak',
        elevationOrLength: '5 895 m (Cao nhất châu Phi)',
        continent: 'Châu Phi'
      },
      geometry: {
        type: 'Point',
        coordinates: [37.3556, -3.0674]
      }
    },
    // Dãy Át-lát (Atlas)
    {
      type: 'Feature',
      id: 'range-atlas',
      properties: {
        nameVi: 'Dãy Át-lát',
        nameEn: 'Atlas Mountains',
        category: 'mountain_range',
        elevationOrLength: 'Đỉnh Toubkal 4 167 m',
        continent: 'Châu Phi'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-9.0, 30.5], [-6.5, 31.5], [-3.0, 33.0], [1.0, 35.0], [6.0, 36.0]
        ]
      }
    },
    // Dãy Rốc-ki (Rocky)
    {
      type: 'Feature',
      id: 'range-rockies',
      properties: {
        nameVi: 'Dãy Rốc-ki',
        nameEn: 'Rocky Mountains',
        category: 'mountain_range',
        elevationOrLength: 'Dài 4 800 km',
        continent: 'Châu Mỹ'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-125.0, 59.0], [-120.0, 54.0], [-115.0, 48.0], [-110.0, 44.0],
          [-106.0, 39.0], [-105.0, 35.0]
        ]
      }
    }
  ]
};

/**
 * Key Continental and Regional Boundaries (Layer: boundaries)
 */
export const G01_BOUNDARIES_GEOJSON: GeoJsonFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'bnd-eurasia-divide',
      properties: {
        nameVi: 'Ranh giới quy ước Á - Âu',
        nameEn: 'Eurasia Geographic Divide',
        category: 'boundary',
        continent: 'Toàn cầu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [68.0, 69.0], [60.0, 64.0], [59.0, 60.0], [57.0, 52.0],
          [51.0, 47.0], [45.0, 43.0], [35.0, 41.5], [29.0, 41.0]
        ]
      }
    },
    {
      type: 'Feature',
      id: 'bnd-equator',
      properties: {
        nameVi: 'Đường Xích đạo (0°)',
        nameEn: 'Equator (0° Latitude)',
        category: 'boundary',
        continent: 'Toàn cầu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-180.0, 0.0], [-120.0, 0.0], [-60.0, 0.0], [0.0, 0.0],
          [60.0, 0.0], [120.0, 0.0], [180.0, 0.0]
        ]
      }
    },
    {
      type: 'Feature',
      id: 'bnd-tropic-cancer',
      properties: {
        nameVi: 'Chí tuyến Bắc (23°27\' B)',
        nameEn: 'Tropic of Cancer (23.44° N)',
        category: 'boundary',
        continent: 'Toàn cầu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-180.0, 23.4368], [-90.0, 23.4368], [0.0, 23.4368],
          [90.0, 23.4368], [180.0, 23.4368]
        ]
      }
    },
    {
      type: 'Feature',
      id: 'bnd-tropic-capricorn',
      properties: {
        nameVi: 'Chí tuyến Nam (23°27\' N)',
        nameEn: 'Tropic of Capricorn (23.44° S)',
        category: 'boundary',
        continent: 'Toàn cầu'
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-180.0, -23.4368], [-90.0, -23.4368], [0.0, -23.4368],
          [90.0, -23.4368], [180.0, -23.4368]
        ]
      }
    }
  ]
};
