import {getEarthModule,getEarthModulesForLesson} from '../content/earthSystems';
import {getLessonById} from './curriculum';
import {EarthModuleId} from '../types/earthSystems';

export function getEarthLessonContext(id:string|null|undefined){
  if(!id)return null;
  const lesson=getLessonById(id);
  return lesson&&getEarthModulesForLesson(lesson.id).length?lesson:null;
}
export function getInlineEarthModule(lessonId:string,requested:string|null):EarthModuleId|null{
  return requested&&getEarthModule(requested)&&getEarthModulesForLesson(lessonId).some(link=>link.module===requested)?requested as EarthModuleId:null;
}
export function earthLessonHref(lessonId:string,module:EarthModuleId,target:'model'|'practice'|{sectionId:string}='model'):string|null{
  const lesson=getEarthLessonContext(lessonId);if(!lesson)return null;
  const links=getEarthModulesForLesson(lesson.id),link=links.find(link=>link.module===module)??links[0];
  if(typeof target==='object'&&!link.sectionIds.includes(target.sectionId))return null;
  const anchor=target==='model'?'section-earth-model':target==='practice'?'section-activities':`section-${target.sectionId}`;
  return `/lop/${lesson.grade}/${lesson.id}?mo-hinh=${link.module}#${anchor}`;
}
