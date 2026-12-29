import {EARTH_MODULES,getEarthModulesForLesson,earthModuleUrl} from './earthSystems';
import type {EarthModuleId} from '../types/earthSystems';
import {getLessonById} from '../utils/curriculum';
import {SOLAR_LESSONS,solarModelHref} from '../features/solarLearning/solarNavigation';
import {TERRAIN_LESSONS,terrainModelHref} from '../features/terrainLearning/terrainNavigation';
import {WATER_LESSONS,waterModelHref} from '../features/waterLearning/waterNavigation';
import {isOrographicLesson,orographicModelHref} from '../features/orographicLearning/orographicNavigation';

import {erosionLesson,erosionModelHref,EROSION_TITLE} from '../features/erosion/navigation';
import {isCycleLesson,cycleModelHref} from '../features/waterCycle/cycleNavigation';
import {isCoriolisLesson,coriolisModelHref} from '../features/coriolisLearning/coriolisNavigation';

import {geologyLinks,type Geology} from '../features/geology/navigation';

import {natureLinks,type Lab} from '../features/natureLab/navigation';

export type ThreeDItemId=Lab|Geology|EarthModuleId|'globe'|'sun-earth'|'terrain'|'watershed'|'orographic'|'coriolis'|'water-cycle'|'erosion';
const lessonTagLabels:Record<ThreeDItemId,string>={
 zonality:'Địa đới và phi địa đới 3D',lakes:'Hình thành hồ 3D',dryland:'Hoang mạc hóa 3D',
 globe:'Địa cầu 3D',structure:'Cấu tạo Trái Đất 3D',spheres:'Các quyển 3D',plates:'Mảng kiến tạo 3D',
 atmosphere:'Khí áp và gió mùa 3D','sun-earth':'Ngày đêm và mùa 3D',terrain:'Địa hình 3D',
 feralit:'Feralit 3D',karst:'Karst 3D',erosion:'Ngoại lực 3D','water-cycle':'Tuần hoàn nước 3D',watershed:'Lưu vực 3D',orographic:'Gió vượt núi 3D',coriolis:'Lực Coriolis 3D',
};
// Read the same lesson registries as the library without loading its presentation copy or solar maths.
export function getLessonThreeDLinks(lessonId:string){
 const links:{id:ThreeDItemId;title:string;tagLabel:string;href:string}[]=[];
 const add=(id:ThreeDItemId,title:string,href:string)=>links.push({id,title,tagLabel:lessonTagLabels[id],href});
 for(const model of natureLinks(lessonId))add(model.id,model.title,model.href);
 for(const model of geologyLinks(lessonId))add(model.id,model.title,model.href);
 if(erosionLesson(lessonId))add('erosion',EROSION_TITLE,erosionModelHref(lessonId));
 if(isCycleLesson(lessonId))add('water-cycle','Vòng tuần hoàn của nước',cycleModelHref(lessonId));
 if(isCoriolisLesson(lessonId))add('coriolis','Lực Coriolis',coriolisModelHref(lessonId));
 if(isOrographicLesson(lessonId))add('orographic','Gió vượt núi',orographicModelHref(lessonId));
 if(WATER_LESSONS.includes(lessonId as typeof WATER_LESSONS[number]))add('watershed','Lưu vực và cân bằng nước',waterModelHref(lessonId));
 if(TERRAIN_LESSONS.includes(lessonId as typeof TERRAIN_LESSONS[number]))add('terrain','Địa hình, đồng mức và lát cắt',terrainModelHref(lessonId));
 if(SOLAR_LESSONS.includes(lessonId as typeof SOLAR_LESSONS[number]))add('sun-earth','Trái Đất và Mặt Trời',solarModelHref(lessonId));
 const modules=getEarthModulesForLesson(lessonId);
 for(const model of EARTH_MODULES)if(modules.some(link=>link.module===model.id))add(model.id,model.name,earthModuleUrl(model.id,lessonId));
 if(getLessonById(lessonId)?.simulationId==='trai-dat-3d')add('globe','Địa cầu & tọa độ',`/trai-dat-3d?from=${encodeURIComponent(lessonId)}`);
 return links;
}
