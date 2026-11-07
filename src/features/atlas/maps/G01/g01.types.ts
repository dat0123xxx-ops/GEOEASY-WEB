/**
 * Types and interfaces for GEOEASY G01 World Physical Map Module
 */

export type MapMode = 'atlat' | 'terrain';

export type LayerId = 'relief' | 'rivers_lakes' | 'mountains' | 'boundaries';

export interface LayerConfig {
  id: LayerId;
  name: string;
  shortName: string;
  description: string;
  type: 'tile' | 'geojson';
  sourceId: string;
  requiredAttribution: string;
  dataYearOrVersion: string;
  supportedModes: MapMode[];
  defaultVisibility: boolean;
  zIndex: number;
  iconName: string;
}

export interface MapPreset {
  id: string;
  title: string;
  subtitle: string;
  lessonId: string;
  lessonTitle: string;
  grade: number;
  center: [number, number]; // [lat, lng]
  zoom: number;
  bounds?: [[number, number], [number, number]]; // [[south, west], [north, east]]
  activeLayers: LayerId[];
  preferredMode: MapMode;
  keyFeatures: string[];
}

export type PlaceCategory = 
  | 'mountain_range'
  | 'peak'
  | 'river'
  | 'lake'
  | 'plain'
  | 'plateau'
  | 'peninsula'
  | 'sea_ocean';

export interface PlaceIndexItem {
  id: string;
  nameVi: string;
  nameEn: string;
  synonymsVi?: string[];
  category: PlaceCategory;
  categoryLabelVi: string;
  continent: 'Châu Âu' | 'Châu Á' | 'Châu Phi' | 'Châu Mỹ' | 'Châu Đại Dương' | 'Toàn cầu';
  lat: number;
  lon: number;
  zoomLevel: number;
  elevationOrLength?: string;
  description: string;
  presetId?: string;
}

export interface StoredG01State {
  version: number;
  mode: MapMode;
  visibleLayers: LayerId[];
  lastCenter?: [number, number];
  lastZoom?: number;
}
