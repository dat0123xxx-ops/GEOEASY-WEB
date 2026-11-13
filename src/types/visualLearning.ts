import { GradeNumber } from './index';
export type VisualLessonKind =
  | 'coordinates' | 'map_orientation' | 'map_scale' | 'map_legend' | 'memory_map'
  | 'europe' | 'europe_study' | 'climate' | 'density' | 'map_methods' | 'production_chain' | 'sector_shares'
  | 'evidence' | 'solar_system' | 'earth_rotation' | 'earth_orbit' | 'field_compass' | 'relief_profile';

export interface VisualExercise {
  evidence?: string[];
  table?: { title: string; columns: string[]; rows: string[][] };
  question: string;
  options: readonly [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
  notebook?: { title: string; fields: { label: string; hint: string }[] };
}

export interface VisualLessonSpec {
  reviewStatus:'in_review';
  lessonId:string;
  grade:GradeNumber;
  kind:VisualLessonKind;
  title:string;
  lead:string;
  sectionIds:string[];
  syntheticLabel?:string;
  updatedAt?:string;
  prompt?:string;
  hint?:string;
  exercise?:VisualExercise;
}
