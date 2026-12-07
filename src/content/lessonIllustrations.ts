import registry from './lessonIllustrations.json';
import type {LessonIllustration} from '../types/lessonIllustration';

export const LESSON_ILLUSTRATIONS_UPDATED_AT='2026-12-06';

export interface IllustrationPlacement {
  lessonId:string;
  sectionId:string;
  subtopicIndex?:number;
  figureId:string;
  sourceIds:string[];
  caption?:string;
  observation?:string;
  scientificNote?:string;
  updatedAt?:string;
}

const figures=registry.figures as LessonIllustration[];
const placements=registry.placements as IllustrationPlacement[];

export function getLessonIllustrationsUpdatedAt(lessonId:string):string|undefined {
  const dates=placements.filter(item=>item.lessonId===lessonId).map(item=>item.updatedAt??LESSON_ILLUSTRATIONS_UPDATED_AT);
  return dates.length?dates.sort().at(-1):undefined;
}

/** Curated placement is explicit: never infer a photo from a keyword or an unrelated country. */
export function getLessonIllustrations(lessonId:string,sectionId:string,subtopicIndex?:number):LessonIllustration[]|undefined{
  const result=placements.filter(item=>item.lessonId===lessonId&&item.sectionId===sectionId&&item.subtopicIndex===subtopicIndex).flatMap(item=>{
    const figure=figures.find(figure=>figure.id===item.figureId);
    if(!figure)return [];
    const scientificNote=item.scientificNote
      ? figure.kind==='map'?[figure.scientificNote,item.scientificNote].filter(Boolean).join(' '):item.scientificNote
      : figure.scientificNote;
    return [{...figure,...(item.caption?{caption:item.caption}:{}),...(item.observation?{observation:item.observation}:{}),...(scientificNote?{scientificNote}:{})}];
  });
  return result.length?result:undefined;
}
