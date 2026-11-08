import { GradeNumber } from './index';
export type VisualLessonKind = 'coordinates'|'europe'|'climate'|'density'|'map_methods'|'production_chain'|'sector_shares';
export interface VisualLessonSpec {
  reviewStatus:'in_review';
  lessonId:string;
  grade:GradeNumber;
  kind:VisualLessonKind;
  title:string;
  lead:string;
  sectionIds:string[];
  syntheticLabel?:string;
  prompt:string;
  hint:string;
}
