import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Compass,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Layers,
  MapPin,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { Breadcrumb } from '../../../../components/ui/Breadcrumb';
import { MapMode, LayerId, PlaceIndexItem, StoredG01State } from './g01.types';
import { G01_MAP_CONFIG } from './g01.config';
import { G01_TILE_SOURCES } from './g01.sources';
import { G01_PRESETS, getPresetById } from './g01.presets';
import { getLessonLink } from './g01.lessonLink';
import { G01_RIVERS_LAKES_GEOJSON, G01_MOUNTAINS_GEOJSON, G01_BOUNDARIES_GEOJSON } from './g01.data';
import { G01MapToolbar } from './G01MapToolbar';
import { G01LayerControl } from './G01LayerControl';
import { G01Legend } from './G01Legend';
import { G01Search } from './G01Search';
import { getLessonDetailContent } from '../../../../content/lessonData';

export const G01MapPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlPreset = searchParams.get('preset');
  const urlLessonId = searchParams.get('lessonId');
  const fromLessonId = searchParams.get('from');

  const effectiveLessonId = urlLessonId || fromLessonId;
  const lessonLink = getLessonLink(effectiveLessonId);
  const referringLesson = effectiveLessonId ? getLessonDetailContent(effectiveLessonId) : null;

  // Target preset: prioritizes lessonLink, then urlPreset, then fallback
  const initialPreset = lessonLink
    ? (getPresetById(lessonLink.presetId) || G01_PRESETS['global-overview'])
    : (getPresetById(urlPreset) || G01_PRESETS['global-overview']);

  // State initialization with LocalStorage persistence
  const [mode, setMode] = useState<MapMode>(() => {
    if (lessonLink?.preferredMode) return lessonLink.preferredMode;
    try {
      const saved = localStorage.getItem(G01_MAP_CONFIG.storageKey);
      if (saved) {
        const parsed: StoredG01State = JSON.parse(saved);
        if (parsed.mode) return parsed.mode;
      }
    } catch {}
    return initialPreset.preferredMode || 'atlat';
  });

  const [visibleLayers, setVisibleLayers] = useState<LayerId[]>(() => {
    if (lessonLink?.activeLayers) return lessonLink.activeLayers;
    try {
      const saved = localStorage.getItem(G01_MAP_CONFIG.storageKey);
      if (saved) {
        const parsed: StoredG01State = JSON.parse(saved);
        if (Array.isArray(parsed.visibleLayers)) return parsed.visibleLayers;
      }
    } catch {}
    return ['relief', 'rivers_lakes', 'mountains', 'boundaries'];
  });

  const [showLayers, setShowLayers] = useState(false);
  const [showLegend, setShowLegend] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<PlaceIndexItem | null>(null);
  const [activePresetId, setActivePresetId] = useState<string | null>(
    lessonLink?.presetId || urlPreset || 'global-overview'
  );

  // DOM Refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  // Layer Refs to avoid recreating map instance
  const atlatTileLayerRef = useRef<L.TileLayer | null>(null);
  const terrainTileLayerRef = useRef<L.TileLayer | null>(null);
  const referenceOverlayRef = useRef<L.TileLayer | null>(null);
  const riversLayerRef = useRef<L.GeoJSON | null>(null);
  const mountainsLayerRef = useRef<L.GeoJSON | null>(null);
  const boundariesLayerRef = useRef<L.GeoJSON | null>(null);
  const highlightMarkerRef = useRef<L.Marker | null>(null);

  // Save preferences to LocalStorage
  useEffect(() => {
    try {
      const stateToSave: StoredG01State = {
        version: 1,
        mode,
        visibleLayers
      };
      localStorage.setItem(G01_MAP_CONFIG.storageKey, JSON.stringify(stateToSave));
    } catch {}
  }, [mode, visibleLayers]);

  // Initialize Leaflet Map (Run exactly once)
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const initialBounds = lessonLink?.bounds || initialPreset.bounds;
    const initialCenter = lessonLink ? lessonLink.center : initialPreset.center;
    const initialZoom = lessonLink ? lessonLink.zoom : initialPreset.zoom;

    const map = L.map(mapContainerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      minZoom: G01_MAP_CONFIG.minZoom,
      maxZoom: G01_MAP_CONFIG.maxZoom,
      zoomControl: false,
      attributionControl: true
    });

    mapRef.current = map;

    // Apply verified continental bounds if available with comfortable padding
    if (initialBounds) {
      map.fitBounds(initialBounds, {
        padding: [30, 30],
        maxZoom: 5.5,
        animate: false
      });
    }

    // 1. Base Tile Layers
    const atlatTile = L.tileLayer(G01_TILE_SOURCES.atlatPhysical.url, {
      attribution: G01_TILE_SOURCES.atlatPhysical.attribution,
      maxZoom: G01_TILE_SOURCES.atlatPhysical.maxZoom,
      minZoom: G01_TILE_SOURCES.atlatPhysical.minZoom
    });
    atlatTileLayerRef.current = atlatTile;

    const terrainTile = L.tileLayer(G01_TILE_SOURCES.terrainShadedRelief.url, {
      attribution: G01_TILE_SOURCES.terrainShadedRelief.attribution,
      maxZoom: G01_TILE_SOURCES.terrainShadedRelief.maxZoom,
      minZoom: G01_TILE_SOURCES.terrainShadedRelief.minZoom
    });
    terrainTileLayerRef.current = terrainTile;

    const refOverlay = L.tileLayer(G01_TILE_SOURCES.referenceOverlay.url, {
      attribution: G01_TILE_SOURCES.referenceOverlay.attribution,
      maxZoom: G01_TILE_SOURCES.referenceOverlay.maxZoom,
      minZoom: G01_TILE_SOURCES.referenceOverlay.minZoom,
      zIndex: 10
    });
    referenceOverlayRef.current = refOverlay;

    // Add base layer based on initial mode
    if (mode === 'atlat') {
      atlatTile.addTo(map);
    } else {
      terrainTile.addTo(map);
      refOverlay.addTo(map);
    }

    // 2. Vector GeoJSON Layers
    // (b) Sông & Hồ (Rivers & Lakes)
    const riversLayer = L.geoJSON(G01_RIVERS_LAKES_GEOJSON as any, {
      style: (feature) => ({
        color: '#0070FF',
        weight: feature?.geometry.type === 'Polygon' ? 1.5 : 2.5,
        opacity: 0.9,
        fillColor: '#68B4FF',
        fillOpacity: 0.4
      }),
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <div style="font-family: inherit; font-size: 12px; line-height: 1.4;">
            <div style="font-weight: bold; color: #1E3E62; font-size: 13px;">${props.nameVi}</div>
            <div style="color: #607284; font-size: 11px;">${props.nameEn} · ${props.continent}</div>
            ${props.elevationOrLength ? `<div style="margin-top: 4px; font-weight: 600; color: #0070FF;">${props.elevationOrLength}</div>` : ''}
          </div>
        `);
      }
    });
    riversLayerRef.current = riversLayer;

    // (c) Dãy núi & Đỉnh núi (Mountains & Peaks)
    const mountainPeakIcon = L.divIcon({
      className: 'custom-mountain-peak-marker',
      html: `
        <div style="
          width: 22px; 
          height: 22px; 
          background: #A83800; 
          border: 2px solid #FFFFFF; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          color: white; 
          font-size: 10px; 
          font-weight: bold;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        ">▲</div>
      `,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    const mountainsLayer = L.geoJSON(G01_MOUNTAINS_GEOJSON as any, {
      pointToLayer: (feature, latlng) => {
        return L.marker(latlng, { icon: mountainPeakIcon });
      },
      style: () => ({
        color: '#8B4513',
        weight: 3.5,
        opacity: 0.85,
        dashArray: '6, 3'
      }),
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <div style="font-family: inherit; font-size: 12px; line-height: 1.4;">
            <div style="font-weight: bold; color: #A83800; font-size: 13px;">${props.nameVi}</div>
            <div style="color: #607284; font-size: 11px;">${props.nameEn} · ${props.continent}</div>
            ${props.elevationOrLength ? `<div style="margin-top: 4px; font-weight: 600; color: #8B4513;">${props.elevationOrLength}</div>` : ''}
          </div>
        `);
      }
    });
    mountainsLayerRef.current = mountainsLayer;

    // (d) Ranh giới quốc gia (Boundaries)
    const boundariesLayer = L.geoJSON(G01_BOUNDARIES_GEOJSON as any, {
      style: (feature) => ({
        color: feature?.id === 'bnd-equator' ? '#10B981' : '#718096',
        weight: feature?.id === 'bnd-equator' ? 2 : 1.5,
        opacity: 0.75,
        dashArray: feature?.id === 'bnd-equator' ? undefined : '4, 4'
      }),
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <div style="font-family: inherit; font-size: 12px;">
            <div style="font-weight: bold; color: #3B5374;">${props.nameVi}</div>
            <div style="color: #607284; font-size: 11px;">${props.nameEn}</div>
          </div>
        `);
      }
    });
    boundariesLayerRef.current = boundariesLayer;

    // Add initial active vector layers
    if (visibleLayers.includes('rivers_lakes')) riversLayer.addTo(map);
    if (visibleLayers.includes('mountains')) mountainsLayer.addTo(map);
    if (visibleLayers.includes('boundaries')) boundariesLayer.addTo(map);

    // Invalidate size after render
    setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update Base Layer when Mode changes without recreating Map instance
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const atlatTile = atlatTileLayerRef.current;
    const terrainTile = terrainTileLayerRef.current;
    const refOverlay = referenceOverlayRef.current;

    if (!atlatTile || !terrainTile || !refOverlay) return;

    if (mode === 'atlat') {
      if (map.hasLayer(terrainTile)) map.removeLayer(terrainTile);
      if (map.hasLayer(refOverlay)) map.removeLayer(refOverlay);
      if (!map.hasLayer(atlatTile)) atlatTile.addTo(map);
    } else {
      if (map.hasLayer(atlatTile)) map.removeLayer(atlatTile);
      if (!map.hasLayer(terrainTile)) terrainTile.addTo(map);
      if (!map.hasLayer(refOverlay)) refOverlay.addTo(map);
    }
  }, [mode]);

  // Update Vector Overlays when visibleLayers changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const rivers = riversLayerRef.current;
    const mountains = mountainsLayerRef.current;
    const boundaries = boundariesLayerRef.current;
    const reliefAtlat = atlatTileLayerRef.current;
    const reliefTerrain = terrainTileLayerRef.current;

    // (a) Relief layer visibility
    const showRelief = visibleLayers.includes('relief');
    if (mode === 'atlat' && reliefAtlat) {
      if (showRelief && !map.hasLayer(reliefAtlat)) reliefAtlat.addTo(map);
      if (!showRelief && map.hasLayer(reliefAtlat)) map.removeLayer(reliefAtlat);
    } else if (mode === 'terrain' && reliefTerrain) {
      if (showRelief && !map.hasLayer(reliefTerrain)) reliefTerrain.addTo(map);
      if (!showRelief && map.hasLayer(reliefTerrain)) map.removeLayer(reliefTerrain);
    }

    // (b) Rivers
    if (rivers) {
      if (visibleLayers.includes('rivers_lakes') && !map.hasLayer(rivers)) rivers.addTo(map);
      if (!visibleLayers.includes('rivers_lakes') && map.hasLayer(rivers)) map.removeLayer(rivers);
    }

    // (c) Mountains
    if (mountains) {
      if (visibleLayers.includes('mountains') && !map.hasLayer(mountains)) mountains.addTo(map);
      if (!visibleLayers.includes('mountains') && map.hasLayer(mountains)) map.removeLayer(mountains);
    }

    // (d) Boundaries
    if (boundaries) {
      if (visibleLayers.includes('boundaries') && !map.hasLayer(boundaries)) boundaries.addTo(map);
      if (!visibleLayers.includes('boundaries') && map.hasLayer(boundaries)) map.removeLayer(boundaries);
    }
  }, [visibleLayers, mode]);

  // Preset Selection Action
  const handleSelectPreset = useCallback((presetId: string) => {
    const preset = getPresetById(presetId);
    if (!preset || !mapRef.current) return;

    setActivePresetId(presetId);
    setMode(preset.preferredMode);
    setVisibleLayers(preset.activeLayers);

    if (preset.bounds) {
      mapRef.current.fitBounds(preset.bounds, {
        padding: [30, 30],
        maxZoom: 5.5
      });
    } else {
      mapRef.current.flyTo(preset.center, preset.zoom, {
        duration: 1.4,
        easeLinearity: 0.25
      });
    }

    // Sync URL without page reload
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('preset', presetId);
      next.delete('lessonId');
      return next;
    });
  }, [setSearchParams]);

  // Sync when URL preset or lesson changes externally
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const currentLink = getLessonLink(urlLessonId) || getLessonLink(fromLessonId);
    if (currentLink) {
      setActivePresetId(currentLink.presetId);
      setMode(currentLink.preferredMode);
      setVisibleLayers(currentLink.activeLayers);
      map.fitBounds(currentLink.bounds, {
        padding: [30, 30],
        maxZoom: 5.5
      });
    } else if (urlPreset && urlPreset !== activePresetId) {
      handleSelectPreset(urlPreset);
    }
  }, [urlLessonId, fromLessonId, urlPreset, activePresetId, handleSelectPreset]);

  // Search Place Selection Action
  const handleSelectPlace = (place: PlaceIndexItem) => {
    setSelectedPlace(place);
    const map = mapRef.current;
    if (!map) return;

    map.flyTo([place.lat, place.lon], place.zoomLevel, {
      duration: 1.5,
      easeLinearity: 0.25
    });

    // Create or update highlight marker with animated pulse
    if (highlightMarkerRef.current) {
      highlightMarkerRef.current.remove();
    }

    const pulseIcon = L.divIcon({
      className: 'custom-selected-pulse-marker',
      html: `
        <div style="position: relative; width: 32px; height: 32px;">
          <div style="
            position: absolute; 
            inset: 0; 
            border-radius: 50%; 
            background: rgba(54, 126, 199, 0.4); 
            animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
          "></div>
          <div style="
            position: absolute; 
            top: 4px; 
            left: 4px; 
            width: 24px; 
            height: 24px; 
            border-radius: 50%; 
            background: #367EC7; 
            border: 3px solid white; 
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 11px;
            font-weight: bold;
          ">📍</div>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    const marker = L.marker([place.lat, place.lon], { icon: pulseIcon }).addTo(map);
    marker.bindPopup(`
      <div style="font-family: inherit; font-size: 12px; line-height: 1.4; min-width: 180px;">
        <div style="font-weight: bold; color: #1E3E62; font-size: 14px;">${place.nameVi}</div>
        <div style="color: #607284; font-size: 11px;">${place.nameEn} · ${place.categoryLabelVi}</div>
        ${place.elevationOrLength ? `<div style="margin-top: 4px; font-weight: 700; color: #367EC7;">${place.elevationOrLength}</div>` : ''}
        <div style="margin-top: 6px; font-size: 11px; color: #476282;">${place.description}</div>
      </div>
    `).openPopup();

    highlightMarkerRef.current = marker;
  };

  // Layer toggle handler
  const handleToggleLayer = (layerId: LayerId) => {
    setVisibleLayers((prev) =>
      prev.includes(layerId) ? prev.filter((id) => id !== layerId) : [...prev, layerId]
    );
  };

  // Zoom and view helpers
  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleResetView = () => {
    handleSelectPreset('global-overview');
  };

  const handleToggleFullscreen = () => {
    if (!pageContainerRef.current) return;
    if (!document.fullscreenElement) {
      pageContainerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div ref={pageContainerRef} className="w-full py-6 sm:py-10 space-y-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Returning to Lesson Banner (if navigated from a lesson) */}
        {(referringLesson || lessonLink) && (
          <div className="p-4 sm:p-5 rounded-2xl bg-[#EAF6F1] dark:bg-[#123023] border border-[#A5DEC4] dark:border-[#1E5039] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs animate-in fade-in duration-200">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-[#1E7051] text-white shrink-0 shadow-xs">
                <BookOpen size={18} />
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="text-[11px] text-[#1E7051] dark:text-[#78D3AB] font-bold uppercase tracking-wider flex items-center gap-2">
                  <span>Đang trong hoạt động Atlat của bài học</span>
                  {lessonLink && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1E7051]/15 text-[#1E7051] dark:text-[#97E4C2] font-semibold hidden md:inline">
                      Vùng {lessonLink.regionNameVi} ({lessonLink.sourceConfig.crs})
                    </span>
                  )}
                </div>
                <h2 className="text-sm sm:text-base font-bold text-[#173859] dark:text-[#E9F4FC] truncate">
                  {referringLesson
                    ? `Địa lí Lớp ${referringLesson.grade} – ${referringLesson.title}`
                    : `Địa lí Lớp 7 – ${lessonLink?.descriptionVi}`}
                </h2>
              </div>
            </div>
            <Link
              to={`/lop/${referringLesson ? referringLesson.grade : 7}/${referringLesson ? referringLesson.lessonId : (lessonLink ? lessonLink.lessonId : '')}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E7051] hover:bg-[#16583f] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors shrink-0 self-start sm:self-auto"
            >
              <ArrowLeft size={16} />
              <span>Quay lại bài học</span>
            </Link>
          </div>
        )}

        {/* Breadcrumb Navigation */}
        <Breadcrumb
          items={[
            { label: 'Atlat Địa lí số', to: '/atlat' },
            ...(referringLesson
              ? [{ label: `Bài ${referringLesson.title}`, to: `/lop/${referringLesson.grade}/${referringLesson.lessonId}` }]
              : []),
            { label: 'Bản đồ Tự nhiên Thế giới (G01)' }
          ]}
        />

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#367EC7] dark:text-[#79B9F2]">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span>Module G01 · Bản đồ Dùng chung</span>
              <span aria-hidden="true" className="text-[#607284]">·</span>
              <span className="text-[#607284] dark:text-[#B1C6D6]">Hệ quy chiếu WGS84 & Shaded Relief</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
              Bản đồ Tự nhiên Thế giới (G01)
            </h1>

            <p className="text-xs sm:text-sm text-[#607284] dark:text-[#B1C6D6] max-w-2xl leading-relaxed">
              Quan sát trực quan độ cao địa hình, cấu trúc sơn nguyên, dãy núi cao và mạng lưới sông ngòi toàn cầu. Hỗ trợ chuyển đổi chế độ Atlat (phân tầng cao độ) và Địa hình (đổ bóng Shaded-Relief).
            </p>
          </div>

          {/* Quick preset chips for mobile */}
          <div className="flex sm:hidden flex-wrap gap-1.5">
            {Object.values(G01_PRESETS).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPreset(p.id)}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
                  activePresetId === p.id
                    ? 'bg-[#367EC7] text-white'
                    : 'bg-white dark:bg-[#152E45] text-[#607284] border border-[#DDE6EA] dark:border-[#315066]'
                }`}
              >
                {p.id === 'europe-physical' ? 'Châu Âu' :
                 p.id === 'asia-physical' ? 'Châu Á' :
                 p.id === 'africa-physical' ? 'Châu Phi' : 'Toàn cầu'}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Map Shell */}
        <div className="relative w-full rounded-[28px] overflow-hidden border border-[#DDE6EA] dark:border-[#315066] shadow-[0_12px_40px_rgba(59,83,116,0.08)] bg-[#EBF2F7] dark:bg-[#081524]">
          
          {/* Leaflet Map Canvas Container */}
          <div
            ref={mapContainerRef}
            className="w-full z-0"
            style={{ minHeight: '520px', height: 'clamp(520px, 72vh, 760px)' }}
          />

          {/* Top Floating Controls Bar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pointer-events-none">
            <div className="w-full md:w-80 lg:w-96 pointer-events-auto">
              <G01Search onSelectPlace={handleSelectPlace} />
            </div>

            <div className="pointer-events-auto flex items-center justify-end">
              <G01MapToolbar
                mode={mode}
                onChangeMode={setMode}
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
                onResetView={handleResetView}
                showLayers={showLayers}
                onToggleLayers={() => setShowLayers(!showLayers)}
                showLegend={showLegend}
                onToggleLegend={() => setShowLegend(!showLegend)}
                isFullscreen={isFullscreen}
                onToggleFullscreen={handleToggleFullscreen}
                activePresetId={activePresetId}
                onSelectPreset={handleSelectPreset}
              />
            </div>
          </div>

          {/* Floating Layer Control Drawer (Top Right below toolbar) */}
          {showLayers && (
            <div className="absolute top-20 right-4 z-30 pointer-events-auto animate-in fade-in slide-in-from-top-2 duration-150">
              <G01LayerControl
                visibleLayers={visibleLayers}
                onToggleLayer={handleToggleLayer}
                onClose={() => setShowLayers(false)}
              />
            </div>
          )}

          {/* Floating Legend Box (Bottom Left) */}
          {showLegend && (
            <div className="absolute bottom-6 left-4 z-30 pointer-events-auto animate-in fade-in slide-in-from-bottom-2 duration-150">
              <G01Legend
                mode={mode}
                visibleLayers={visibleLayers}
                onClose={() => setShowLegend(false)}
              />
            </div>
          )}

          {/* Bottom Right Selected Place Card (if selected) */}
          {selectedPlace && (
            <div className="absolute bottom-6 right-4 z-20 max-w-xs sm:max-w-sm p-4 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#367EC7]/40 dark:border-[#79B9F2]/40 shadow-xl pointer-events-auto text-xs space-y-1.5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#3B5374] dark:text-[#E9F4FC]">
                  {selectedPlace.nameVi}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPlace(null)}
                  className="text-[#607284] hover:text-[#3B5374] text-xs font-semibold px-1"
                >
                  ✕
                </button>
              </div>
              <div className="text-[#607284] dark:text-[#B1C6D6]">
                {selectedPlace.nameEn} · {selectedPlace.categoryLabelVi}
              </div>
              {selectedPlace.elevationOrLength && (
                <div className="font-bold text-[#367EC7] dark:text-[#79B9F2]">
                  {selectedPlace.elevationOrLength}
                </div>
              )}
              <p className="text-[#476282] dark:text-[#C5DCED] leading-relaxed pt-1 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
                {selectedPlace.description}
              </p>
            </div>
          )}
        </div>

        {/* 3 Presets Exploration Cards from Curriculum (Lớp 7 Bài 1, Bài 5, Bài 9) */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-2">
              <Sparkles size={18} className="text-[#367EC7] dark:text-[#79B9F2]" />
              <span>Khu vực tự nhiên trọng điểm liên kết bài học Lớp 7</span>
            </h2>
            <span className="text-xs text-[#607284] dark:text-[#B1C6D6]">
              Chọn khu vực để bản đồ tự động di chuyển đến đúng vị trí
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Preset 1: Châu Âu */}
            <div
              onClick={() => handleSelectPreset('europe-physical')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                activePresetId === 'europe-physical'
                  ? 'bg-white dark:bg-[#152E45] border-[#367EC7] shadow-md ring-2 ring-[#367EC7]/20'
                  : 'bg-white dark:bg-[#152E45] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
                  Lớp 7 · Bài 1
                </span>
                <span className="text-xs font-mono text-[#607284]">europe-physical</span>
              </div>
              <div>
                <h3 className="font-bold text-base text-[#3B5374] dark:text-[#E9F4FC]">
                  Vị trí địa lí & Tự nhiên Châu Âu
                </h3>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6] mt-1 leading-relaxed">
                  Đồng bằng Đông Âu, dãy An-pơ, Cac-pat, Uran, sông Von-ga và sông Đa-nuýp.
                </p>
              </div>
              <div className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between text-xs font-bold text-[#367EC7] dark:text-[#79B9F2]">
                <span>Khám phá bản đồ</span>
                <span>→</span>
              </div>
            </div>

            {/* Preset 2: Châu Á */}
            <div
              onClick={() => handleSelectPreset('asia-physical')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                activePresetId === 'asia-physical'
                  ? 'bg-white dark:bg-[#152E45] border-[#367EC7] shadow-md ring-2 ring-[#367EC7]/20'
                  : 'bg-white dark:bg-[#152E45] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
                  Lớp 7 · Bài 5
                </span>
                <span className="text-xs font-mono text-[#607284]">asia-physical</span>
              </div>
              <div>
                <h3 className="font-bold text-base text-[#3B5374] dark:text-[#E9F4FC]">
                  Vị trí địa lí & Tự nhiên Châu Á
                </h3>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6] mt-1 leading-relaxed">
                  Dãy Hi-ma-lay-a, đỉnh Ê-vơ-rét (8848m), sơn nguyên Tây Tạng, sông Trường Giang, Hoàng Hà.
                </p>
              </div>
              <div className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between text-xs font-bold text-[#367EC7] dark:text-[#79B9F2]">
                <span>Khám phá bản đồ</span>
                <span>→</span>
              </div>
            </div>

            {/* Preset 3: Châu Phi */}
            <div
              onClick={() => handleSelectPreset('africa-physical')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                activePresetId === 'africa-physical'
                  ? 'bg-white dark:bg-[#152E45] border-[#367EC7] shadow-md ring-2 ring-[#367EC7]/20'
                  : 'bg-white dark:bg-[#152E45] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
                  Lớp 7 · Bài 9
                </span>
                <span className="text-xs font-mono text-[#607284]">africa-physical</span>
              </div>
              <div>
                <h3 className="font-bold text-base text-[#3B5374] dark:text-[#E9F4FC]">
                  Vị trí địa lí & Tự nhiên Châu Phi
                </h3>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6] mt-1 leading-relaxed">
                  Hoang mạc Xa-ha-ra, sông Nin dài nhất thế giới, hồ Vích-to-ri-a và đỉnh Ki-li-man-gia-rô.
                </p>
              </div>
              <div className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between text-xs font-bold text-[#367EC7] dark:text-[#79B9F2]">
                <span>Khám phá bản đồ</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
