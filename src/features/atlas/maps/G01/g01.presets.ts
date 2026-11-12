import { MapPreset } from './g01.types';
import { G01_LESSON_LINKS, getLessonLink } from './g01.lessonLink';

export const G01_PRESETS: Record<string, MapPreset> = {
  'europe-physical': {
    id: 'europe-physical',
    title: 'Châu Âu – Địa hình & Mạng lưới sông ngòi',
    subtitle: 'Khu vực tự nhiên Châu Âu: Đồng bằng Đông Âu, dãy An-pơ, Cac-pat, Uran, sông Von-ga và Đa-nuýp',
    lessonId: 'geo7-b01',
    lessonTitle: 'Vị trí địa lí, đặc điểm tự nhiên châu Âu',
    grade: 7,
    center: [52.0, 20.0],
    zoom: 4,
    bounds: G01_LESSON_LINKS['geo7-b01'].bounds,
    activeLayers: ['relief', 'rivers_lakes', 'mountains', 'boundaries'],
    preferredMode: 'atlat',
    keyFeatures: [
      'Dãy An-pơ (Alps) & Đỉnh Mông Blăng (4810m)',
      'Dãy U-ran (Ural) ranh giới tự nhiên Á - Âu',
      'Đồng bằng Bắc Âu & Đồng bằng Đông Âu',
      'Sông Von-ga (dài nhất châu Âu, 3690 km)',
      'Sông Đa-nuýp chảy qua nhiều quốc gia châu Âu'
    ]
  },

  'asia-physical': {
    id: 'asia-physical',
    title: 'Châu Á – Địa hình núi cao & Các dòng sông lớn',
    subtitle: 'Nóc nhà thế giới: Dãy Hi-ma-lay-a, sơn nguyên Tây Tạng, sông Hoàng Hà, Trường Giang, Mê Công',
    lessonId: 'geo7-b05',
    lessonTitle: 'Vị trí địa lí, đặc điểm tự nhiên Châu Á',
    grade: 7,
    center: [34.0, 90.0],
    zoom: 3.5,
    bounds: G01_LESSON_LINKS['geo7-b05'].bounds,
    activeLayers: ['relief', 'rivers_lakes', 'mountains', 'boundaries'],
    preferredMode: 'atlat',
    keyFeatures: [
      'Dãy Hi-ma-lay-a & Đỉnh Ê-vơ-rét (8848.86m)',
      'Sơn nguyên Tây Tạng (cao nhất thế giới)',
      'Sông Trường Giang (Dương Tử) dài nhất châu Á (6300 km)',
      'Sông Hoàng Hà, sông Mê Công, sông Ấn, sông Hằng',
      'Đồng bằng Ấn - Hằng & Đồng bằng Hoa Bắc'
    ]
  },

  'africa-physical': {
    id: 'africa-physical',
    title: 'Châu Phi – Sơn nguyên, Bồn địa & Sông Nin huyền thoại',
    subtitle: 'Lục địa khối: Hoang mạc Xa-ha-ra, bồn địa Côn-gô, sơn nguyên Đông Phi, sông Nin dài nhất thế giới',
    lessonId: 'geo7-b09',
    lessonTitle: 'Vị trí địa lí, đặc điểm tự nhiên Châu Phi',
    grade: 7,
    center: [3.0, 22.0],
    zoom: 3.5,
    bounds: G01_LESSON_LINKS['geo7-b09'].bounds,
    activeLayers: ['relief', 'rivers_lakes', 'mountains', 'boundaries'],
    preferredMode: 'terrain',
    keyFeatures: [
      'Sông Nin (Nile) dài nhất hành tinh (6650 km)',
      'Đỉnh Ki-li-man-gia-rô (5895m) phủ tuyết xích đạo',
      'Sơn nguyên Đông Phi & Bồn địa Côn-gô',
      'Hoang mạc Xa-ha-ra lớn nhất thế giới',
      'Hồ Vích-to-ri-a (Victoria) - hồ nước ngọt lớn nhất châu Phi'
    ]
  },

  'global-overview': {
    id: 'global-overview',
    title: 'Toàn cảnh Bản đồ Tự nhiên Thế giới',
    subtitle: 'Tổng thể các lục địa, đại dương, vành đai lửa Thái Bình Dương và các hệ thống núi lớn',
    lessonId: 'geo6-b01',
    lessonTitle: 'Hệ thống kinh, vĩ tuyến. Tọa độ địa lí',
    grade: 6,
    center: [18.0, 15.0],
    zoom: 2.2,
    bounds: [[-60.0, -170.0], [80.0, 170.0]],
    activeLayers: ['relief', 'rivers_lakes', 'mountains', 'boundaries'],
    preferredMode: 'atlat',
    keyFeatures: [
      '6 Lục địa: Á-Âu, Phi, Bắc Mỹ, Nam Mỹ, Nam Cực, Australia',
      '4 Đại dương: Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương',
      'Vành đai uốn nếp trẻ Thái Bình Dương và Địa Trung Hải'
    ]
  }
};

export function getPresetById(presetId?: string | null): MapPreset | null {
  return presetId && Object.hasOwn(G01_PRESETS, presetId) ? G01_PRESETS[presetId] : null;
}

export function resolveG01Preset(presetId: string | null, lessonId: string | null, fromLessonId: string | null): MapPreset {
  return getPresetById(getLessonLink(lessonId)?.presetId)
    ?? getPresetById(presetId)
    ?? getPresetById(getLessonLink(fromLessonId)?.presetId)
    ?? G01_PRESETS['global-overview'];
}

export function getPresetByLessonId(lessonId?: string | null): MapPreset | null {
  if (!lessonId) return null;
  const match = Object.values(G01_PRESETS).find(
    (p) => p.lessonId.toLowerCase() === lessonId.toLowerCase()
  );
  return match || null;
}
