import React, { useEffect, useId, useRef } from 'react';
import { MapPin, X } from 'lucide-react';
import type { LayerId, MapMode, PlaceIndexItem } from './g01.types';
import { G01_PRESETS } from './g01.presets';
import { G01MapToolbar, type G01Panel } from './G01MapToolbar';
import { G01Search } from './G01Search';
import { G01LayerControl } from './G01LayerControl';
import { G01Legend } from './G01Legend';
import { G01_LAYERS } from './g01.config';
import { LearningUpdate } from '../../../../components/learning/LearningUpdate';
import './g01.workspace.css';

const regionLabels: Record<string, string> = { 'global-overview': 'Toàn cầu', 'europe-physical': 'Châu Âu', 'asia-physical': 'Châu Á', 'africa-physical': 'Châu Phi' };

interface G01MapWorkspaceProps {
  mode: MapMode;
  onChangeMode: (mode: MapMode) => void;
  visibleLayers: LayerId[];
  onToggleLayer: (layer: LayerId) => void;
  activePresetId: string;
  onSelectPreset: (id: string) => void;
  onSelectPlace: (place: PlaceIndexItem) => void;
  selectedPlace: PlaceIndexItem | null;
  onClearSelectedPlace: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  panel: G01Panel;
  onPanelChange: (panel: G01Panel) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  hostRef?: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}

export function G01MapWorkspace(props: G01MapWorkspaceProps) {
  const baseId = useId();
  const layersId = baseId + '-layers';
  const legendId = baseId + '-legend';
  const layersRef = useRef<HTMLElement>(null);
  const legendRef = useRef<HTMLElement>(null);
  const layersButtonRef = useRef<HTMLButtonElement>(null);
  const legendButtonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const previousPanel = useRef<G01Panel>(props.panel);

  useEffect(() => {
    const previous = previousPanel.current;
    previousPanel.current = props.panel;
    if (!previous && !props.panel) return;
    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      if (cancelled) return;
      if (props.panel) (props.panel === 'layers' ? layersRef : legendRef).current?.focus();
      else (previous === 'layers' ? layersButtonRef : legendButtonRef).current?.focus({ preventScroll: false });
    });
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }, [props.panel]);

  const escapePanel = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.stopPropagation();
      props.onPanelChange(null);
    }
  };
  return (
    <div ref={props.hostRef} className="g01-workspace" data-panel-open={props.panel ? 'true' : 'false'}>
      <div className="g01-controls">
        <div className="g01-discovery">
          <G01Search onSelectPlace={props.onSelectPlace} inputElementRef={searchRef} />
          <div className="g01-region-field">
            <label htmlFor={baseId + '-region'} className="g01-field-label">Chọn khu vực</label>
            <select id={baseId + '-region'} value={props.activePresetId} onChange={event => props.onSelectPreset(event.target.value)}>
              {Object.values(G01_PRESETS).map(preset => <option key={preset.id} value={preset.id}>{regionLabels[preset.id] ?? preset.title}</option>)}
            </select>
          </div>
        </div>
        <G01MapToolbar mode={props.mode} onChangeMode={props.onChangeMode} onZoomIn={props.onZoomIn} onZoomOut={props.onZoomOut} onResetView={props.onResetView} panel={props.panel} onTogglePanel={next => props.onPanelChange(props.panel === next ? null : next)} layersPanelId={layersId} legendPanelId={legendId} layersButtonRef={layersButtonRef} legendButtonRef={legendButtonRef} isFullscreen={props.isFullscreen} onToggleFullscreen={props.onToggleFullscreen} />
        <LearningUpdate updateKey={`${props.activePresetId}:${props.mode}:${[...props.visibleLayers].sort().join(',')}:${props.selectedPlace?.id ?? ''}`}>
          <p className="g01-map-context" role="status" aria-live="polite" aria-atomic="true"><span>{regionLabels[props.activePresetId] ?? 'Bản đồ'}</span><span>{props.mode === 'atlat' ? 'Atlat' : 'Địa hình'} · {props.visibleLayers.length}/4 lớp bật</span>{props.selectedPlace && <span>Đang chọn: {props.selectedPlace.nameVi}</span>}</p>
          <p className="g01-layer-summary">Lớp đang bật: {G01_LAYERS.filter(layer => props.visibleLayers.includes(layer.id)).map(layer => layer.name).join(', ') || 'Không có lớp dữ liệu bật'}</p>
        </LearningUpdate>
      </div>
      <div className="g01-map-layout">
        <div className="g01-map-column">
          <div className="g01-canvas-frame">{props.children}</div>
          {props.selectedPlace && <section className="g01-place-card" aria-label="Địa danh đang chọn">
            <div className="g01-place-heading"><MapPin size={20} aria-hidden="true" /><h2>{props.selectedPlace.nameVi}</h2><button type="button" className="g01-control g01-icon-control" aria-label="Bỏ chọn địa danh" onClick={() => { props.onClearSelectedPlace(); searchRef.current?.focus({ preventScroll: true }); }}><X size={18} aria-hidden="true" /></button></div>
            <p>{props.selectedPlace.nameEn} · {props.selectedPlace.categoryLabelVi}</p>
            {props.selectedPlace.elevationOrLength && <strong>{props.selectedPlace.elevationOrLength}</strong>}
            <p>{props.selectedPlace.description}</p>
          </section>}
        </div>
        <div className="g01-sidepanels" hidden={props.panel === null}>
          <aside ref={layersRef} id={layersId} tabIndex={-1} aria-labelledby={layersId + '-title'} hidden={props.panel !== 'layers'} onKeyDown={escapePanel}>
            <G01LayerControl headingId={layersId + '-title'} visibleLayers={props.visibleLayers} onToggleLayer={props.onToggleLayer} onClose={() => props.onPanelChange(null)} />
          </aside>
          <aside ref={legendRef} id={legendId} tabIndex={-1} aria-labelledby={legendId + '-title'} hidden={props.panel !== 'legend'} onKeyDown={escapePanel}>
            <G01Legend headingId={legendId + '-title'} mode={props.mode} visibleLayers={props.visibleLayers} onClose={() => props.onPanelChange(null)} />
          </aside>
        </div>
      </div>
    </div>
  );
}
