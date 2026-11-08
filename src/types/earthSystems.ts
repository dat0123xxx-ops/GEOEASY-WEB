export type EarthModuleId = 'structure' | 'spheres' | 'plates';
export type SphereId = 'lithosphere' | 'atmosphere' | 'hydrosphere' | 'soil' | 'biosphere';
export type BoundaryKind = 'convergent' | 'divergent' | 'transform' | 'other';
export type TectonicScenarioId = 'collision' | 'subduction' | 'divergent' | 'transform';
export interface EarthSceneState {
  module:EarthModuleId; selected:string; cutaway:boolean; peel:number;
  spheres:SphereId[]; interaction:string; plateView:'globe'|'contact'; boundary:BoundaryKind|'all'; progress:number;
  tectonicScenario:TectonicScenarioId; tectonicFeature:string;
}
export interface EarthPart { id:string; name:string; color:string; short:string; detail:string; remember:string; }
export interface EarthLessonModule { lessonId:string; module:EarthModuleId; sectionIds:string[]; focus?:string; task:string; }
export interface EarthModuleInfo { id:EarthModuleId; name:string; subtitle:string; notice:string; reviewStatus:'in_review'; sourceIds:string[]; }
export interface EarthGeoData {
  boundaries:{id:number; plates:string[]; kind:BoundaryKind; lines:number[][][]}[];
  land:number[][][];
  metadata:{retrievedAt:string; boundaryCount:number; sources:{title:string;url:string;note:string}[]};
}
