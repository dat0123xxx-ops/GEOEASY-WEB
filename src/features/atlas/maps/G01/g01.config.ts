import { LayerConfig, LayerId } from './g01.types';
import { DATA_METADATA } from './g01.sources';

export const G01_MAP_CONFIG = {
  mapId: 'G01',
  title: 'Bản đồ Tự nhiên Thế giới',
  subtitle: 'Hệ thống bản đồ vật lí đa tầng tỉ lệ chuẩn WGS84 cho chương trình Địa lí 6–12',
  version: '1.0.0',
  defaultCenter: [20.0, 15.0] as [number, number],
  defaultZoom: 2.5,
  minZoom: 2,
  maxZoom: 10,
  storageKey: 'geoeasy_g01_map_pref_v1',
};

export const G01_LAYERS: LayerConfig[] = [
  {
    id: 'relief',
    name: 'Địa hình (Phân tầng cao độ & Đổ bóng)',
    shortName: 'Địa hình',
    description: 'Thang màu cao độ địa hình (0–8848m) và lớp bóng dốc đổ bóng 3D cấu trúc núi, cao nguyên, đồng bằng',
    type: 'tile',
    sourceId: 'esri-world-physical',
    requiredAttribution: 'USGS, NASA SRTM, Esri',
    dataYearOrVersion: DATA_METADATA.demSource,
    supportedModes: ['atlat', 'terrain'],
    defaultVisibility: true,
    zIndex: 1,
    iconName: 'Mountain'
  },
  {
    id: 'rivers_lakes',
    name: 'Mạng lưới Sông & Hồ lớn',
    shortName: 'Sông & Hồ',
    description: 'Hệ thống các dòng sông lớn (Nin, A-ma-dôn, Mê Công, Trường Giang, Von-ga,...) và các hồ nước ngọt/mặn lớn',
    type: 'geojson',
    sourceId: 'natural-earth-rivers-lakes',
    requiredAttribution: 'Natural Earth 1:50m / 1:110m Physical',
    dataYearOrVersion: DATA_METADATA.naturalEarthVersion,
    supportedModes: ['atlat', 'terrain'],
    defaultVisibility: true,
    zIndex: 3,
    iconName: 'Waves'
  },
  {
    id: 'mountains',
    name: 'Dãy núi chính & Đỉnh núi cao',
    shortName: 'Dãy núi & Đỉnh',
    description: 'Vị trí các dãy núi uốn nếp trẻ, sơn nguyên cổ và các đỉnh núi cao nhất các châu lục (Ê-vơ-rét, Mông Blăng, A-côn-ca-goa,...)',
    type: 'geojson',
    sourceId: 'natural-earth-mountain-peaks',
    requiredAttribution: 'Natural Earth & Thống kê Địa lí SGK',
    dataYearOrVersion: DATA_METADATA.naturalEarthVersion,
    supportedModes: ['atlat', 'terrain'],
    defaultVisibility: true,
    zIndex: 4,
    iconName: 'Compass'
  },
  {
    id: 'boundaries',
    name: 'Ranh giới Quốc gia (Admin-0)',
    shortName: 'Ranh giới',
    description: 'Đường biên giới quốc gia tham chiếu theo dữ liệu chuẩn hóa toàn cầu Natural Earth Admin-0',
    type: 'geojson',
    sourceId: 'natural-earth-boundaries',
    requiredAttribution: 'Natural Earth Admin-0 (Public Domain tham khảo giáo dục)',
    dataYearOrVersion: DATA_METADATA.naturalEarthVersion,
    supportedModes: ['atlat', 'terrain'],
    defaultVisibility: true,
    zIndex: 2,
    iconName: 'Shield'
  }
];

export const ELEVATION_COLOR_SCALE = [
  {
    range: 'Dưới 0 m (Vùng đất trũng)',
    color: '#38A800',
    label: 'Đất trũng dưới mực nước biển (Biển Chết, Thung lũng Chết)'
  },
  {
    range: '0 – 200 m (Đồng bằng thấp)',
    color: '#70A800',
    label: 'Đồng bằng phù sa duyên hải, châu thổ sông'
  },
  {
    range: '200 – 500 m (Đồng bằng cao, đồi)',
    color: '#E6E600',
    label: 'Vùng đồi thấp, bồn địa lượn sóng'
  },
  {
    range: '500 – 1 000 m (Bán bình nguyên)',
    color: '#FFAA00',
    label: 'Bán bình nguyên, cao nguyên thấp'
  },
  {
    range: '1 000 – 2 000 m (Núi trung bình)',
    color: '#E67300',
    label: 'Vùng núi trung bình và cao nguyên đồ sộ'
  },
  {
    range: '2 000 – 3 000 m (Núi cao)',
    color: '#A83800',
    label: 'Dãy núi cao uốn nếp'
  },
  {
    range: 'Trên 3 000 m (Băng tuyết vĩnh cửu)',
    color: '#732600',
    label: 'Các đỉnh núi cao nhất thế giới (Hi-ma-lay-a, An-pơ, An-đét)'
  }
];

export const OCEAN_DEPTH_COLOR_SCALE = [
  {
    range: '0 – 200 m',
    color: '#BEE8FF',
    label: 'Thềm lục địa nông'
  },
  {
    range: '200 – 2 000 m',
    color: '#73B2FF',
    label: 'Sườn lục địa'
  },
  {
    range: '2 000 – 4 000 m',
    color: '#0070FF',
    label: 'Lòng chảo đại dương'
  },
  {
    range: 'Sâu trên 4 000 m',
    color: '#004DA8',
    label: 'Vực sâu đại dương (Vực Ma-ri-a-na,...)'
  }
];
