import { EARTH_LESSON_MODULES, EARTH_MODULES, earthModuleUrl } from './earthSystems';
import { getAllLessons, getLessonById } from '../utils/curriculum';
import { earthLessonHref } from '../utils/earthLearningFlow';
import type { EarthModuleId } from '../types/earthSystems';
import {SOLAR_LESSONS,SOLAR_ROUTE,solarLessonHref,solarModelHref} from '../features/solarLearning/solarGeometry';
import {TERRAIN_LESSONS,TERRAIN_ROUTE,terrainLessonHref} from '../features/terrainLearning/terrainNavigation';
import {WATER_LESSONS,WATER_ROUTE,waterLessonHref} from '../features/waterLearning/waterNavigation';
import {OROGRAPHIC_LESSONS,OROGRAPHIC_ROUTE,orographicLessonHref} from '../features/orographicLearning/orographicNavigation';

export const THREE_D_GROUPS = [
  { id: 'all', label: 'Tất cả', description: 'Chọn một góc quan sát để bắt đầu.' },
  { id: 'foundations', label: 'Cấu tạo & các quyển', description: 'Từ bên trong Trái Đất đến các thành phần gần bề mặt.' },
  { id: 'processes', label: 'Quá trình tự nhiên', description: 'Quan sát chuyển động mảng, khí áp và gió mùa.' },
  { id: 'landforms', label: 'Địa hình & bản đồ', description: 'Đọc bề mặt, đường đồng mức và lát cắt từ cùng dữ liệu.' },
  { id: 'coordinates', label: 'Địa cầu & tọa độ', description: 'Luyện đọc kinh tuyến, vĩ tuyến và vị trí địa lí.' },
] as const;
export type ThreeDGroup = typeof THREE_D_GROUPS[number]['id'];
export type ThreeDItemId = EarthModuleId | 'globe' | 'sun-earth' | 'terrain' | 'watershed' | 'orographic';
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
  {id:'orographic',group:'processes',title:'Gió vượt núi',description:'Đổi hướng gió, nguồn ẩm và độ cao; phân biệt khí, mây và điều kiện tạo mưa.',question:'Sườn đón gió có luôn mưa?',notice:'Mô hình định tính và ngưỡng giả định; không áp một suất giảm nhiệt cho mọi khối khí. Có mặt cắt2D/bảng; không dự báo thời tiết.',href:OROGRAPHIC_ROUTE,
   lessons:OROGRAPHIC_LESSONS.map(id=>{const lesson=getLessonById(id)!;return{id,grade:lesson.grade,title:lesson.title,href:orographicLessonHref(id)!,task:'Thử một biến, dẫn bằng chứng và kiểm phạm vi lời giải thích.'};})},
  {id:'watershed',group:'processes',title:'Lưu vực và cân bằng nước',description:'Đọc đường phân thủy, thử mặt phủ và độ ẩm, cân nhắc ba phương án giữ nước.',question:'Cùng lượng mưa, vì sao lượng nước ra có thể khác?',notice:'Địa hình, mưa và hệ số giả định; thể tích m³ khác tốc độ m³/s. Có bản2D và bảng; không dự báo lũ.',href:WATER_ROUTE,
   lessons:WATER_LESSONS.map(id=>{const lesson=getLessonById(id)!;return{id,grade:lesson.grade,title:lesson.title,href:waterLessonHref(id)!,task:'Đọc bài, thử một biến và giải thích phương án giữ nước bằng bằng chứng.'};})},
  {id:'terrain',group:'landforms',title:'Địa hình, đồng mức và lát cắt',description:'Xoay địa hình giả định, đọc cao độ và so hai tuyến theo mục tiêu đã chọn.',question:'Tuyến ngắn hơn có luôn phù hợp hơn?',notice:'Cao độ/cự li theo mét; phóng đại cao được ghi riêng. Mẫu giả định không dùng tìm đường thực tế; có bản2D và bảng.',href:TERRAIN_ROUTE,
   lessons:TERRAIN_LESSONS.map(id=>{const lesson=getLessonById(id)!;return{id,grade:lesson.grade,title:lesson.title,href:terrainLessonHref(id)!,task:'Đọc bài, mở mẫu địa hình và giải thích lựa chọn bằng hai dữ kiện.'};})},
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

const lessonTagLabels:Record<ThreeDItemId,string>={
 globe:'Địa cầu 3D',structure:'Cấu tạo Trái Đất 3D',spheres:'Các quyển 3D',plates:'Mảng kiến tạo 3D',
 atmosphere:'Khí áp và gió mùa 3D','sun-earth':'Ngày đêm và mùa 3D',terrain:'Địa hình 3D',
 watershed:'Lưu vực 3D',orographic:'Gió vượt núi 3D',
};
export function getLessonThreeDLinks(lessonId:string){
 return THREE_D_LIBRARY.filter(item=>item.lessons.some(lesson=>lesson.id===lessonId)).map(item=>({
  id:item.id,title:item.title,tagLabel:lessonTagLabels[item.id],
  href:item.id==='sun-earth'?solarModelHref(lessonId):`${item.href}${item.href.includes('?')?'&':'?'}from=${encodeURIComponent(lessonId)}`,
 }));
}
