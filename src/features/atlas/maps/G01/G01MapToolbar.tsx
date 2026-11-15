import React from 'react';
import { BookOpen, Mountain, Plus, Minus, RotateCcw, Layers, HelpCircle, Maximize2, Minimize2 } from 'lucide-react';
import type { MapMode } from './g01.types';

export type G01Panel = 'layers' | 'legend' | null;

interface G01MapToolbarProps {
  mode: MapMode;
  onChangeMode: (mode: MapMode) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  panel: G01Panel;
  onTogglePanel: (panel: Exclude<G01Panel, null>) => void;
  layersPanelId: string;
  legendPanelId: string;
  layersButtonRef?: React.RefObject<HTMLButtonElement | null>;
  legendButtonRef?: React.RefObject<HTMLButtonElement | null>;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function G01MapToolbar(props: G01MapToolbarProps) {
  return (
    <div className="g01-toolbar" aria-label="Điều khiển bản đồ">
      <div className="g01-control-group g01-mode-group" role="group" aria-label="Chế độ bản đồ">
        <button type="button" className="g01-control" aria-pressed={props.mode === 'atlat'} onClick={() => props.onChangeMode('atlat')}>
          <BookOpen size={17} aria-hidden="true" />Atlat
        </button>
        <button type="button" className="g01-control" aria-pressed={props.mode === 'terrain'} onClick={() => props.onChangeMode('terrain')}>
          <Mountain size={17} aria-hidden="true" />Địa hình
        </button>
      </div>
      <div className="g01-control-group g01-panel-actions" role="group" aria-label="Bảng thông tin bản đồ">
        <button ref={props.layersButtonRef} type="button" className="g01-control" aria-expanded={props.panel === 'layers'} aria-controls={props.layersPanelId} onClick={() => props.onTogglePanel('layers')}>
          <Layers size={17} aria-hidden="true" />Lớp bản đồ
        </button>
        <button ref={props.legendButtonRef} type="button" className="g01-control" aria-expanded={props.panel === 'legend'} aria-controls={props.legendPanelId} onClick={() => props.onTogglePanel('legend')}>
          <HelpCircle size={17} aria-hidden="true" />Chú giải
        </button>
      </div>
      <div className="g01-control-group g01-view-actions" role="group" aria-label="Góc nhìn bản đồ">
        <button type="button" className="g01-control g01-icon-control" onClick={props.onZoomIn} aria-label="Phóng to bản đồ" title="Phóng to"><Plus size={19} aria-hidden="true" /></button>
        <button type="button" className="g01-control g01-icon-control" onClick={props.onZoomOut} aria-label="Thu nhỏ bản đồ" title="Thu nhỏ"><Minus size={19} aria-hidden="true" /></button>
        <button type="button" className="g01-control" onClick={props.onResetView} title="Quay về toàn cầu"><RotateCcw size={17} aria-hidden="true" /><span>Toàn cầu</span></button>
        <button type="button" className="g01-control g01-icon-control" onClick={props.onToggleFullscreen} aria-label={props.isFullscreen ? 'Thoát toàn màn hình' : 'Xem toàn màn hình'} title={props.isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}>
          {props.isFullscreen ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
