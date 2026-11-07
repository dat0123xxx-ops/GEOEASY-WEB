/**
 * Tile and Data Sources Configuration for G01 Map Module
 * All URLs and sources verified for CORS, HTTPS, and format compatibility.
 */

export interface TileSourceConfig {
  id: string;
  name: string;
  url: string;
  attribution: string;
  maxZoom: number;
  minZoom: number;
  subdomains?: string[];
  tileSize?: number;
  format: 'image/jpeg' | 'image/png';
  license: string;
  sourceProvider: string;
}

export const G01_TILE_SOURCES = {
  // Mode 1: Atlat (Hypsometric elevation tints + ocean bathymetry)
  atlatPhysical: {
    id: 'esri-world-physical',
    name: 'Bản đồ Tự nhiên Thế giới (Phân tầng cao độ)',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Nguồn: US National Park Service, USGS, NOAA',
    maxZoom: 8,
    minZoom: 1,
    format: 'image/jpeg',
    license: 'Esri Master License Agreement (Educational/Evaluation use)',
    sourceProvider: 'Esri / USGS / NOAA'
  } as TileSourceConfig,

  // Mode 2: Terrain (Soft shaded relief / hillshade from USGS SRTM DEM)
  terrainShadedRelief: {
    id: 'esri-world-shaded-relief',
    name: 'Bản đồ Đổ bóng Địa hình (Shaded Relief)',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Nguồn: USGS, NASA SRTM, DeLorme',
    maxZoom: 13,
    minZoom: 1,
    format: 'image/jpeg',
    license: 'Esri Master License Agreement (Educational/Evaluation use)',
    sourceProvider: 'USGS / NASA SRTM / Esri'
  } as TileSourceConfig,

  // Physical Reference Label Overlay (Transparent PNG with physical features & cities)
  referenceOverlay: {
    id: 'esri-reference-overlay',
    name: 'Lớp Nhãn Địa danh & Tọa độ Tham chiếu',
    url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Reference_Overlay/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Nhãn &copy; Esri, NAVTEQ, DeLorme',
    maxZoom: 13,
    minZoom: 1,
    format: 'image/png',
    license: 'Esri Master License Agreement',
    sourceProvider: 'Esri / NAVTEQ'
  } as TileSourceConfig
};

export const DATA_METADATA = {
  naturalEarthVersion: '5.1.1 (Scale 1:50m / 1:110m WGS84)',
  naturalEarthLicense: 'Public Domain (Tự do sử dụng cho mục đích giáo dục & phi thương mại)',
  demSource: 'USGS / NASA Shuttle Radar Topography Mission (SRTM) 90m Global Shaded Relief',
  coordinateReferenceSystem: 'EPSG:4326 (WGS84) / Pseudo-Mercator EPSG:3857 for web display'
};
