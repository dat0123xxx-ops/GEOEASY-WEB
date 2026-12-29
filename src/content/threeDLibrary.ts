import { EARTH_LESSON_MODULES, EARTH_MODULES, earthModuleUrl } from './earthSystems';
import { getAllLessons, getLessonById } from '../utils/curriculum';
import { earthLessonHref } from '../utils/earthLearningFlow';
import type { EarthModuleId } from '../types/earthSystems';
import {SOLAR_LESSONS,SOLAR_ROUTE,solarLessonHref} from '../features/solarLearning/solarNavigation';
import {TERRAIN_LESSONS,TERRAIN_ROUTE,terrainLessonHref} from '../features/terrainLearning/terrainNavigation';
import {WATER_LESSONS,WATER_ROUTE,waterLessonHref} from '../features/waterLearning/waterNavigation';
import {OROGRAPHIC_LESSONS,OROGRAPHIC_ROUTE,orographicLessonHref} from '../features/orographicLearning/orographicNavigation';
import {EROSION_LESSONS,EROSION_ROUTE,EROSION_TITLE,erosionLessonHref} from '../features/erosion/navigation';
import {CYCLE_LESSONS,CYCLE_ROUTE,cycleLessonHref} from '../features/waterCycle/cycleNavigation';
import {CORIOLIS_LESSONS,CORIOLIS_ROUTE,coriolisLessonHref} from '../features/coriolisLearning/coriolisNavigation';
import {sections,lessonUrl,routes,titles,type Geology} from '../features/geology/navigation';
import {labs,targets,routes as labRoutes,titles as labTitles,returnUrl,type Lab} from '../features/natureLab/navigation';
import type {ThreeDItemId} from './lessonThreeDLinks';
export type {ThreeDItemId} from './lessonThreeDLinks';
export {getLessonThreeDLinks} from './lessonThreeDLinks';

export const THREE_D_GROUPS = [
  { id: 'all', label: 'Tất cả', description: 'Chọn một góc quan sát để bắt đầu.' },
  { id: 'foundations', label: 'Cấu tạo & các quyển', description: 'Từ cấu tạo Trái Đất đến các quyển và quy luật phân hóa thiên nhiên.' },
  { id: 'processes', label: 'Quá trình tự nhiên', description: 'Khám phá hoang mạc hóa, sự hình thành đất, tác động của ngoại lực, vòng tuần hoàn nước, chuyển động mảng, khí áp và gió mùa.' },
  { id: 'landforms', label: 'Địa hình & bản đồ', description: 'Tìm hiểu nguồn gốc hồ, khám phá hang động đá vôi, đọc đường đồng mức và quan sát lát cắt địa hình.' },
  { id: 'coordinates', label: 'Địa cầu & tọa độ', description: 'Luyện đọc kinh tuyến, vĩ tuyến và vị trí địa lí.' },
] as const;
export type ThreeDGroup = typeof THREE_D_GROUPS[number]['id'];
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
function geologyLessons<K extends Geology>(kind:K,tasks:Record<keyof typeof sections[K],string>):LibraryLesson[] {
  return Object.keys(sections[kind]).map(id=>{
    const {grade,title}=getLessonById(id)!;
    return {id,grade,title,href:lessonUrl(kind,id)!,task:tasks[id as keyof typeof tasks]};
  });
}
const labCards:Record<Lab,Pick<ThreeDLibraryItem,'question'|'notice'|'description'|'group'>>={
  zonality:{
    group:'foundations',question:'Cùng vĩ độ, vì sao cảnh quan vẫn khác nhau?',
    description:'Đi từ Xích đạo về cực, từ bờ biển vào nội địa rồi lên núi. Phân biệt địa đới, địa ô và đai cao.',
    notice:'Ba tuyến minh họa. Địa ô và đai cao là hai biểu hiện của quy luật phi địa đới.',
  },
  lakes:{
    group:'landforms',question:'Một khúc sông có thể trở thành hồ như thế nào?',
    description:'Theo dõi sông đổi dòng và so sánh hồ móng ngựa với hồ kiến tạo, núi lửa, băng hà và nhân tạo.',
    notice:'Chọn một trong năm nguồn gốc. Đổi góc nhìn để tìm dấu vết hình thành lòng hồ.',
  },
  dryland:{
    group:'processes',question:'Cùng gặp hạn, vì sao hai khoảnh đất biến đổi khác nhau?',
    description:'So sánh chăn thả quá mức và bảo vệ lớp phủ. Quan sát cây cỏ, đất mặt và hạt đất bị gió cuốn đi.',
    notice:'Tình huống giả định ở vùng đất khô. Một mùa hạn riêng lẻ chưa đủ để kết luận có hoang mạc hóa.',
  },
};
export const THREE_D_LIBRARY: ThreeDLibraryItem[] = [
  ...labs.map(kind=>({
    id:kind,title:labTitles[kind],href:labRoutes[kind],...labCards[kind],
    lessons:targets[kind].map(([id,,task,scene])=>{
      const {grade,title}=getLessonById(id)!;
      return {id,grade,title,href:returnUrl(kind,id,scene)!,task};
    }),
  })),
  {
    id:'feralit',group:'processes',title:titles.feralit,href:routes.feralit,
    question:'Vì sao đất ở nhiều vùng đồi nóng ẩm có màu đỏ vàng?',
    description:'Nhìn vào phẫu diện đất. Theo dõi nước thấm qua các tầng và so sánh những chất bị rửa trôi với những chất còn lại.',
    notice:'Hai tình huống dùng cùng đá mẹ và thời gian giả định. Màu đất không cho biết chính xác độ phì.',
    lessons:geologyLessons('feralit',{
      'geo6-b22':'Tìm tầng đất đỏ vàng trong phẫu diện.',
      'geo8-b09':'Giải thích mối liên hệ giữa khí hậu nóng ẩm, rửa trôi và tính chua của đất.',
      'geo10-b14':'So sánh ảnh hưởng của nước thấm qua đất khi giữ nguyên đá mẹ.',
      'geo10-b16':'Liên hệ quá trình feralit hóa với sự phân bố đất đỏ vàng nhiệt đới.',
      'geo12-b02':'Phân biệt nguyên nhân làm đất chua với nguyên nhân tạo màu đỏ vàng.',
    }),
  },
  {
    id:'karst',group:'landforms',title:titles.karst,href:routes.karst,
    question:'Vì sao nước có thể vừa khoét rộng hang vừa tạo cột đá?',
    description:'Theo nước qua phễu hút và khe nứt. Vào trong hang để xem thạch nhũ từ trần và măng đá từ nền dần gặp nhau.',
    notice:'Mô hình hang trong đá vôi. Hình dạng và thời gian được giản lược, chỉ một số cặp nhũ và măng đá nối thành cột.',
    lessons:geologyLessons('karst',{
      'geo6-b11':'Tìm dấu vết của ngoại sinh trên khối đá vôi.',
      'geo8-b02':'Quan sát địa hình các-xtơ trên mặt đất và trong lòng núi.',
      'geo9-b12':'Giải thích sự hình thành hang ở vùng núi đá vôi phía Bắc.',
      'geo10-b07':'Phân biệt sự hòa tan đá vôi và sự kết tủa khoáng vật trong hang.',
      'geo12-b02':'Liên hệ tác động của nước với địa hình các-xtơ ở nước ta.',
    }),
  },
  {
    id:'erosion',group:'processes',title:EROSION_TITLE,href:EROSION_ROUTE,
    question:'Hạt cát từ vách đá có thể đi xa đến đâu?',
    description:'Theo chân một hạt cát từ sườn núi đến bãi bồi. Thử đổi cỡ hạt và sức nước để so sánh vị trí lắng đọng.',
    notice:'Địa hình và chuyển động được giản lược. Em có thể dừng ở từng quá trình hoặc kéo thanh thời gian.',
    lessons:EROSION_LESSONS.map(([id,,task])=>{
      const lesson=getLessonById(id)!;
      return {id,grade:lesson.grade,title:lesson.title,href:erosionLessonHref(id)!,task};
    }),
  },
  {
    id:'water-cycle',group:'processes',title:'Vòng tuần hoàn của nước',href:CYCLE_ROUTE,
    question:'Từ biển lên mây, nước trở về biển bằng những đường nào?',
    description:'So sánh vòng lớn và vòng nhỏ. Xoay mặt cắt để tìm dòng chảy mặt, nước ngầm và hơi nước từ cây.',
    notice:'Địa hình và tốc độ được minh họa theo quy ước. Em có thể chuyển sang sơ đồ 2D.',
    lessons:CYCLE_LESSONS.map(([id,task])=>{
      const lesson=getLessonById(id)!;
      return {id,grade:lesson.grade,title:lesson.title,href:cycleLessonHref(id)!,task};
    }),
  },
  {id:'coriolis',group:'processes',title:'Lực Coriolis',description:'Quan sát Trái Đất tự quay và đường chuyển động ở hai bán cầu; thử đổi vĩ độ, hướng và vận tốc.',question:'Vì sao chuyển động ngang lệch phải ở bán cầu Bắc và lệch trái ở bán cầu Nam?',notice:'Mặt phẳng địa phương, vĩ độ cố định; chỉ xét gia tốc Coriolis ngang. Có 2D và tự kiểm tra, không dự báo gió hoặc dòng biển.',href:CORIOLIS_ROUTE,
   lessons:CORIOLIS_LESSONS.map(id=>{const lesson=getLessonById(id)!;return{id,grade:lesson.grade,title:lesson.title,href:coriolisLessonHref(id)!,task:'Đổi vĩ độ và hướng chuyển động; so đường lệch với đường không tự quay.'};})},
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
