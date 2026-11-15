import React from 'react';
import { Layers, Mountain, Waves, Compass, Shield, Check, X } from 'lucide-react';
import type { LayerId } from './g01.types';
import { G01_LAYERS } from './g01.config';

interface G01LayerControlProps {
  visibleLayers: LayerId[];
  onToggleLayer: (layerId: LayerId) => void;
  onClose?: () => void;
  headingId?: string;
}

const icons = { relief: Mountain, rivers_lakes: Waves, mountains: Compass, boundaries: Shield };

export function G01LayerControl({ visibleLayers, onToggleLayer, onClose, headingId }: G01LayerControlProps) {
  return (
    <div className="g01-panel">
      <div className="g01-panel-header">
        <h2 id={headingId}><Layers size={18} aria-hidden="true" />Lớp bản đồ <span className="g01-count">{visibleLayers.length}/{G01_LAYERS.length}</span></h2>
        {onClose && <button type="button" onClick={onClose} aria-label="Đóng bảng lớp bản đồ" className="g01-control g01-icon-control"><X size={18} aria-hidden="true" /></button>}
      </div>
      <p className="g01-panel-hint">Chọn lớp để bật hoặc tắt. Chú giải thay đổi theo các lớp đang hiển thị.</p>
      <div className="g01-layer-list" role="group" aria-label="Các lớp dữ liệu">
        {G01_LAYERS.map(layer => {
          const visible = visibleLayers.includes(layer.id);
          const Icon = icons[layer.id];
          return (
            <button type="button" key={layer.id} aria-pressed={visible} className="g01-layer-option" onClick={() => onToggleLayer(layer.id)}>
              <Icon size={21} aria-hidden="true" />
              <span className="g01-layer-copy"><strong>{layer.name}</strong><span>{layer.description}</span></span>
              <span className="g01-check" aria-hidden="true">{visible && <Check size={16} strokeWidth={3} />}</span>
            </button>
          );
        })}
      </div>
      {visibleLayers.length === 0 && <p className="g01-panel-hint" role="status">Các lớp dữ liệu đang tắt. Bật một lớp để tiếp tục quan sát.</p>}
    </div>
  );
}
