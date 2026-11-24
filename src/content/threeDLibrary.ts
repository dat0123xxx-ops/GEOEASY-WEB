import { EARTH_LESSON_MODULES, EARTH_MODULES, earthModuleUrl } from './earthSystems';
import { getAllLessons, getLessonById } from '../utils/curriculum';
import { earthLessonHref } from '../utils/earthLearningFlow';
import type { EarthModuleId } from '../types/earthSystems';
import {SOLAR_LESSONS,SOLAR_ROUTE,solarLessonHref} from '../features/solarLearning/solarGeometry';

export const THREE_D_GROUPS = [
  { id: 'all', label: 'Tất cả', description: 'Chọn một góc quan sát để bắt đầu.' },
  { id: 'foundations', label: 'Cấu tạo & các quyển', description: 'Từ bên trong Trái Đất đến các thành phần gần bề mặt.' },
  { id: 'processes', label: 'Quá trình tự nhiên', description: 'Quan sát chuyển động mảng, khí áp và gió mùa.' },
  { id: 'coordinates', label: 'Địa cầu & tọa độ', description: 'Luyện đọc kinh tuyến, vĩ tuyến và vị trí địa lí.' },
] as const;
export type ThreeDGroup = typeof THREE_D_GROUPS[number]['id'];
export type ThreeDItemId = EarthModuleId | 'globe' | 'sun-earth';
interface LibraryLesson { id: string; grade: number; title: string; href: string; task: string; }
export interface ThreeDLibraryItem {
  id: ThreeDItemId; group: Exclude<ThreeDGroup, 'all'>; title: string; description: string;
  question: string; notice: string; href: string; lessons: LibraryLesson[];
}
const presentation: Record<EarthModuleId, { group: Exclude<ThreeDGroup, 'all'>; question: string }> = {
  structure: { group: 'foundations', question: 'Từ vỏ đến nhân, các lớp khác nhau thế nào?' },
  spheres: { group: 'foundations', question: 'Nước, đất, không khí và sinh vật liên hệ ra sao?' },
  plates: { group: 'processes', question: 'Điều gì xảy ra khi các mảng tiếp xúc và chuyển động?' },
  atmosphere: { group: 'processes', question: 'Vì sao khí chuyển động, gió mùa đổi hướng?' },
};
export const THREE_D_LIBRARY: ThreeDLibraryItem[] = [
  {id:'sun-earth',group:'processes',title:'Trái Đất và Mặt Trời',description:'Quan sát ngày đêm, trục nghiêng và mùa; thử thay một điều kiện rồi tự giải thích.',question:'Vì sao hai bán cầu có mùa trái nhau?',notice:'Quỹ đạo tròn giản lược; kích thước/thời gian quy ước, chưa xét khí quyển. Có sơ đồ 2D và bảng dữ liệu.',href:SOLAR_ROUTE,
   lessons:SOLAR_LESSONS.map(id=>{const lesson=getLessonById(id)!;return{id,grade:lesson.grade,title:lesson.title,href:solarLessonHref(id)!,task:'Đọc tóm tắt, tự giải thích rồi mở mô hình từ bài để có đường quay lại.'};})},
  ...EARTH_MODULES.map(module => ({
    id: module.id, ...presentation[module.id], title: module.name, description: module.subtitle,
    notice: module.notice, href: earthModuleUrl(module.id),
    lessons: EARTH_LESSON_MODULES.filter(link => link.module === module.id).flatMap(link => {
      const lesson = getLessonById(link.lessonId), href = earthLessonHref(link.lessonId, module.id);
      return lesson && href ? [{ id: lesson.id, grade: lesson.grade, title: lesson.title, href, task: link.task }] : [];
    }),
  })),
  {
    id: 'globe', group: 'coordinates', title: 'Địa cầu & tọa độ',
    description: 'Quan sát bề mặt, lưới kinh vĩ tuyến và các mốc địa lí.',
    question: 'Em đọc vị trí trên lưới kinh vĩ tuyến như thế nào?',
    notice: 'Vị trí trên địa cầu đang chờ hiệu chuẩn. Khi đọc tọa độ, đối chiếu bài học và bản đồ.',
    href: '/trai-dat-3d',
    lessons: getAllLessons().filter(lesson => lesson.simulationId === 'trai-dat-3d').map(lesson => ({
      id: lesson.id, grade: lesson.grade, title: lesson.title, href: `/lop/${lesson.grade}/${lesson.id}`,
      task: 'Đọc kiến thức và mở địa cầu từ bài học để có đường quay lại.',
    })),
  },
];
export function parseThreeDGroup(value: string | null): ThreeDGroup {
  return THREE_D_GROUPS.find(group => group.id === value)?.id ?? 'all';
}
export function libraryItemsForGroup(group: ThreeDGroup) {
  return group === 'all' ? THREE_D_LIBRARY : THREE_D_LIBRARY.filter(item => item.group === group);
}
export const THREE_D_LESSON_COUNT = new Set(THREE_D_LIBRARY.flatMap(item => item.lessons.map(lesson => lesson.id))).size;
