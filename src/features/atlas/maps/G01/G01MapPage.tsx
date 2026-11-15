import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowLeft,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { Breadcrumb } from '../../../../components/ui/Breadcrumb';
import { useFeedback } from '../../../../components/ui/InteractionFeedback';
import { MapMode, LayerId, MapPreset, PlaceIndexItem, StoredG01State } from './g01.types';
import { G01_MAP_CONFIG } from './g01.config';
import { G01_TILE_SOURCES } from './g01.sources';
import { getPresetById, resolveG01Preset } from './g01.presets';
import { getLessonLink } from './g01.lessonLink';
import { G01_RIVERS_LAKES_GEOJSON, G01_MOUNTAINS_GEOJSON, G01_BOUNDARIES_GEOJSON } from './g01.data';
import type { G01Panel } from './G01MapToolbar';
import { G01MapWorkspace } from './G01MapWorkspace';
import { observeG01MapSize } from './g01.observeMapSize';
import { getLessonDetailContent } from '../../../../content/lessonData';

function showMapPreset(map: L.Map, preset: MapPreset, animate: boolean) {
  map.stop();
  if (preset.bounds) {
    map.fitBounds(preset.bounds, {
      padding: [map.getSize().x < 600 ? 20 : 30, 30],
      maxZoom: 5.5,
      animate
    });
  } else {
    map.setView(preset.center, preset.zoom, { animate });
  }
}

export const G01MapPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { reducedMotion, notify } = useFeedback();
  const urlPreset = searchParams.get('preset');
  const urlLessonId = searchParams.get('lessonId');
  const fromLessonId = searchParams.get('from');

  const lessonLink = getLessonLink(fromLessonId) ?? getLessonLink(urlLessonId);
  const referringLesson = (fromLessonId && getLessonDetailContent(fromLessonId))
    || (urlLessonId && getLessonDetailContent(urlLessonId));
  const activePreset = resolveG01Preset(urlPreset, urlLessonId, fromLessonId);
  const activePresetId = activePreset.id;
  const hasMapTarget = Boolean(lessonLink || getPresetById(urlPreset));

  // State initialization with LocalStorage persistence
  const [mode, setMode] = useState<MapMode>(() => {
    if (hasMapTarget) return activePreset.preferredMode;
    try {
      const saved = localStorage.getItem(G01_MAP_CONFIG.storageKey);
      if (saved) {
        const parsed: StoredG01State = JSON.parse(saved);
        if (parsed.mode) return parsed.mode;
      }
    } catch {}
    return activePreset.preferredMode;
  });

  const [visibleLayers, setVisibleLayers] = useState<LayerId[]>(() => {
    if (hasMapTarget) return activePreset.activeLayers;
    try {
      const saved = localStorage.getItem(G01_MAP_CONFIG.storageKey);
      if (saved) {
        const parsed: StoredG01State = JSON.parse(saved);
        if (Array.isArray(parsed.visibleLayers)) return parsed.visibleLayers;
      }
    } catch {}
    return activePreset.activeLayers;
  });

  const [panel, setPanel] = useState<G01Panel>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<PlaceIndexItem | null>(null);

  // DOM Refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const appliedPreset = useRef(activePreset);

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

    const map = L.map(mapContainerRef.current, {
      center: activePreset.center,
      zoom: activePreset.zoom,
      minZoom: G01_MAP_CONFIG.minZoom,
      maxZoom: G01_MAP_CONFIG.maxZoom,
      zoomSnap: 0.25,
      zoomControl: false,
      attributionControl: true
    });

    mapRef.current = map;

    showMapPreset(map, activePreset, false);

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

    const stopObservingSize = observeG01MapSize(mapContainerRef.current, () => map.invalidateSize({ animate: false, pan: true }));

    return () => {
      stopObservingSize();
      map.remove();
      mapRef.current = null;
      highlightMarkerRef.current = null;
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

  const clearSelectedPlace = useCallback(() => {
    highlightMarkerRef.current?.remove();
    highlightMarkerRef.current = null;
    setSelectedPlace(null);
  }, []);

  const applyPreset = useCallback((preset: MapPreset) => {
    const map = mapRef.current;
    if (!map) return;
    clearSelectedPlace();
    map.closePopup();
    setMode(preset.preferredMode);
    setVisibleLayers(preset.activeLayers);
    showMapPreset(map, preset, !reducedMotion);
  }, [clearSelectedPlace, reducedMotion]);

  useEffect(() => {
    if (appliedPreset.current === activePreset) return;
    appliedPreset.current = activePreset;
    applyPreset(activePreset);
  }, [activePreset, applyPreset]);

  const handleSelectPreset = (presetId: string) => {
    const preset = getPresetById(presetId);
    if (!preset) return;
    if (preset.id === activePresetId) {
      applyPreset(preset);
      return;
    }
    setSearchParams(previous => {
      const next = new URLSearchParams(previous);
      const legacyLesson = getLessonLink(next.get('lessonId'));
      if (!next.get('from') && legacyLesson) next.set('from', legacyLesson.lessonId);
      next.set('preset', presetId);
      next.delete('lessonId');
      return next;
    });
  };

  // Search Place Selection Action
  const handleSelectPlace = (place: PlaceIndexItem) => {
    const map = mapRef.current;
    if (!map) return;
    clearSelectedPlace();
    map.closePopup();
    map.stop();
    setSelectedPlace(place);
    const position: L.LatLngTuple = [place.lat, place.lon];
    if (reducedMotion) map.setView(position, place.zoomLevel, { animate: false });
    else map.flyTo(position, place.zoomLevel, { duration: 0.85 });

    const pulseIcon = L.divIcon({
      className: 'custom-selected-pulse-marker',
      html: `
        <div style="position: relative; width: 32px; height: 32px;">
          <div style="
            position: absolute;
            inset: 0;
            border-radius: 50%;
            background: rgba(54, 126, 199, 0.4);
            animation: ${reducedMotion ? 'none' : 'ping 0.7s cubic-bezier(0, 0, 0.2, 1) 2'};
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

    const marker = L.marker(position, { icon: pulseIcon, title: place.nameVi }).addTo(map);
    marker.bindPopup(`
      <div style="font-family: inherit; font-size: 12px; line-height: 1.4; min-width: 180px;">
        <div style="font-weight: bold; color: #1E3E62; font-size: 14px;">${place.nameVi}</div>
        <div style="color: #607284; font-size: 11px;">${place.nameEn} · ${place.categoryLabelVi}</div>
        ${place.elevationOrLength ? `<div style="margin-top: 4px; font-weight: 700; color: #367EC7;">${place.elevationOrLength}</div>` : ''}
        <div style="margin-top: 6px; font-size: 11px; color: #476282;">${place.description}</div>
      </div>
    `, { autoPan: false, maxWidth: 240 }).openPopup();

    highlightMarkerRef.current = marker;
  };

  // Layer toggle handler
  const handleToggleLayer = (layerId: LayerId) => {
    setVisibleLayers((prev) =>
      prev.includes(layerId) ? prev.filter((id) => id !== layerId) : [...prev, layerId]
    );
  };

  // Zoom and view helpers
  const handleZoomIn = () => mapRef.current?.zoomIn(1, { animate: !reducedMotion });
  const handleZoomOut = () => mapRef.current?.zoomOut(1, { animate: !reducedMotion });
  const handleResetView = () => {
    handleSelectPreset('global-overview');
  };

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === pageContainerRef.current);
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const handleToggleFullscreen = async () => {
    const target = pageContainerRef.current;
    if (!target) return;
    try {
      if (document.fullscreenElement === target) await document.exitFullscreen();
      else if (target.requestFullscreen) await target.requestFullscreen();
      else notify('Thiết bị này chưa mở được toàn màn hình. Em vẫn có thể dùng nút phóng to bản đồ.');
    } catch {
      notify('Chưa mở được toàn màn hình. Em vẫn có thể dùng nút phóng to bản đồ.');
    }
  };

  return (
    <div className="w-full py-6 sm:py-10 space-y-6">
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
                      Bài về {lessonLink.regionNameVi}
                    </span>
                  )}
                </div>
                <h2 className="text-sm sm:text-base font-bold text-[#173859] dark:text-[#E9F4FC] break-words">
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
              <span>Atlat Địa lí số · G01</span>
              <span aria-hidden="true" className="text-[#607284]">·</span>
              <span className="text-[#607284] dark:text-[#B1C6D6]">Học Địa lí lớp 6–12</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
              Bản đồ Tự nhiên Thế giới (G01)
            </h1>

            <p className="text-xs sm:text-sm text-[#607284] dark:text-[#B1C6D6] max-w-2xl leading-relaxed">
              Quan sát trực quan độ cao địa hình, cấu trúc sơn nguyên, dãy núi cao và mạng lưới sông ngòi toàn cầu. Hỗ trợ chuyển đổi chế độ Atlat (phân tầng cao độ) và Địa hình (đổ bóng Shaded-Relief).
            </p>
          </div>

        </div>

        <G01MapWorkspace
          hostRef={pageContainerRef}
          mode={mode}
          onChangeMode={setMode}
          visibleLayers={visibleLayers}
          onToggleLayer={handleToggleLayer}
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
          onSelectPlace={handleSelectPlace}
          selectedPlace={selectedPlace}
          onClearSelectedPlace={clearSelectedPlace}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetView={handleResetView}
          panel={panel}
          onPanelChange={setPanel}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        >
          <div ref={mapContainerRef} className="g01-map-canvas" />
        </G01MapWorkspace>

        {/* 3 Presets Exploration Cards from Curriculum (Lớp 7 Bài 1, Bài 5, Bài 9) */}
        <div className="space-y-4 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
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
            <button
              type="button"
              aria-pressed={activePresetId === 'europe-physical'}
              onClick={() => handleSelectPreset('europe-physical')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer text-left w-full space-y-3 ${
                activePresetId === 'europe-physical'
                  ? 'bg-white dark:bg-[#152E45] border-[#367EC7] shadow-md ring-2 ring-[#367EC7]/20'
                  : 'bg-white dark:bg-[#152E45] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/50'
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
                  Lớp 7 · Bài 1
                </span>

              </span>
              <span>
                <span className="block font-bold text-base text-[#3B5374] dark:text-[#E9F4FC]">
                  Vị trí địa lí & Tự nhiên Châu Âu
                </span>
                <span className="block text-xs text-[#607284] dark:text-[#B1C6D6] mt-1 leading-relaxed">
                  Đồng bằng Đông Âu, dãy An-pơ, Cac-pat, Uran, sông Von-ga và sông Đa-nuýp.
                </span>
              </span>
              <span className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between text-xs font-bold text-[#367EC7] dark:text-[#79B9F2]">
                <span>Khám phá bản đồ</span>
                <span>→</span>
              </span>
            </button>

            {/* Preset 2: Châu Á */}
            <button
              type="button"
              aria-pressed={activePresetId === 'asia-physical'}
              onClick={() => handleSelectPreset('asia-physical')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer text-left w-full space-y-3 ${
                activePresetId === 'asia-physical'
                  ? 'bg-white dark:bg-[#152E45] border-[#367EC7] shadow-md ring-2 ring-[#367EC7]/20'
                  : 'bg-white dark:bg-[#152E45] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/50'
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
                  Lớp 7 · Bài 5
                </span>

              </span>
              <span>
                <span className="block font-bold text-base text-[#3B5374] dark:text-[#E9F4FC]">
                  Vị trí địa lí & Tự nhiên Châu Á
                </span>
                <span className="block text-xs text-[#607284] dark:text-[#B1C6D6] mt-1 leading-relaxed">
                  Dãy Hi-ma-lay-a, đỉnh Ê-vơ-rét (8848m), sơn nguyên Tây Tạng, sông Trường Giang, Hoàng Hà.
                </span>
              </span>
              <span className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between text-xs font-bold text-[#367EC7] dark:text-[#79B9F2]">
                <span>Khám phá bản đồ</span>
                <span>→</span>
              </span>
            </button>

            {/* Preset 3: Châu Phi */}
            <button
              type="button"
              aria-pressed={activePresetId === 'africa-physical'}
              onClick={() => handleSelectPreset('africa-physical')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer text-left w-full space-y-3 ${
                activePresetId === 'africa-physical'
                  ? 'bg-white dark:bg-[#152E45] border-[#367EC7] shadow-md ring-2 ring-[#367EC7]/20'
                  : 'bg-white dark:bg-[#152E45] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/50'
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
                  Lớp 7 · Bài 9
                </span>

              </span>
              <span>
                <span className="block font-bold text-base text-[#3B5374] dark:text-[#E9F4FC]">
                  Vị trí địa lí & Tự nhiên Châu Phi
                </span>
                <span className="block text-xs text-[#607284] dark:text-[#B1C6D6] mt-1 leading-relaxed">
                  Hoang mạc Xa-ha-ra, sông Nin dài nhất thế giới, hồ Vích-to-ri-a và đỉnh Ki-li-man-gia-rô.
                </span>
              </span>
              <span className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between text-xs font-bold text-[#367EC7] dark:text-[#79B9F2]">
                <span>Khám phá bản đồ</span>
                <span>→</span>
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
