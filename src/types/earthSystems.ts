export type EarthModuleId = 'structure' | 'spheres' | 'plates' | 'atmosphere';
export type SphereId = 'lithosphere' | 'atmosphere' | 'hydrosphere' | 'soil' | 'biosphere';
export type BoundaryKind = 'convergent' | 'divergent' | 'transform' | 'other';
export type TectonicScenarioId = 'collision' | 'subduction' | 'divergent' | 'transform';
export type WeatherView = 'formation' | 'circulation' | 'belts' | 'monsoon';
export type Hemisphere = 'north' | 'south' | 'equator';
export type MonsoonRegionId = 'south-asia' | 'southeast-asia' | 'west-africa' | 'australia';
export interface WeatherState {
  view: WeatherView;
  pressure: 'low' | 'high';
  hemisphere: Hemisphere;
  thermal: 'warm' | 'cold';
  season: number;
  region: MonsoonRegionId;
  centerShift: number;
  feature: string;
}
export interface EarthSceneState {
  module:EarthModuleId; selected:string; cutaway:boolean; peel:number;
  spheres:SphereId[]; interaction:string; plateView:'globe'|'contact'; boundary:BoundaryKind|'all'; progress:number;
  tectonicScenario:TectonicScenarioId; tectonicFeature:string;
  weather: WeatherState;
}
export interface EarthPart { id:string; name:string; color:string; short:string; detail:string; remember:string; }
export interface EarthLessonModule { lessonId:string; module:EarthModuleId; sectionIds:string[]; focus?:string; task:string; }
export interface EarthModuleInfo { id:EarthModuleId; name:string; subtitle:string; notice:string; reviewStatus:'in_review'; sourceIds:string[]; }
export interface EarthGeoData {
  boundaries:{id:number; plates:string[]; kind:BoundaryKind; lines:number[][][]}[];
  land:number[][][];
  metadata:{retrievedAt:string; boundaryCount:number; sources:{title:string;url:string;note:string}[]};
}
