import React from 'react';
import { Layers, Info, Mountain, Waves, Compass, Shield, X } from 'lucide-react';
import type { MapMode, LayerId } from './g01.types';
import { ELEVATION_COLOR_SCALE, OCEAN_DEPTH_COLOR_SCALE } from './g01.config';

interface G01LegendProps {
  mode: MapMode;
  visibleLayers: LayerId[];
  onClose?: () => void;
  headingId?: string;
}

export function G01Legend({ mode, visibleLayers, onClose, headingId }: G01LegendProps) {
  const hasRelief = visibleLayers.includes('relief');
  const hasSymbols = visibleLayers.some(id => id !== 'relief');
  return (
    <div className="g01-panel">
      <div className="g01-panel-header">
        <h2 id={headingId}><Layers size={18} aria-hidden="true" />Chú giải <span className="g01-count">{mode === 'atlat' ? 'Atlat' : 'Địa hình'}</span></h2>
        {onClose && <button type="button" onClick={onClose} aria-label="Đóng bảng chú giải" className="g01-control g01-icon-control"><X size={18} aria-hidden="true" /></button>}
      </div>
      <div className="g01-legend-body">
        {hasRelief && <section aria-label="Chú giải nền địa hình" className="g01-legend-section">
          <h3><Mountain size={17} aria-hidden="true" />{mode === 'atlat' ? 'Phân tầng cao độ (mét)' : 'Địa hình đổ bóng'}</h3>
          {mode === 'atlat' ? <>
            <ul className="g01-color-scale">{ELEVATION_COLOR_SCALE.map(step => <li key={step.range}>
              <span className="g01-swatch" style={{ backgroundColor: step.color }} aria-hidden="true" />
              <span><strong>{step.range}</strong><span>{step.label}</span></span>
            </li>)}</ul>
            <h3>Độ sâu đại dương (mét)</h3>
            <ul className="g01-color-scale">{OCEAN_DEPTH_COLOR_SCALE.map(step => <li key={step.range}>
              <span className="g01-swatch" style={{ backgroundColor: step.color }} aria-hidden="true" /><span>{step.range}</span>
            </li>)}</ul>
          </> : <div className="g01-inset">
            <p><strong>Đổ bóng mềm Shaded-Relief:</strong> Mô phỏng ánh sáng chiếu góc 315° thể hiện rõ rệt hình thái các sườn núi dốc, thung lũng sâu, khe nứt kiến tạo và bồn địa.</p>
            <p>Nguồn DEM: USGS SRTM 90m độ cao số thực tế.</p>
          </div>}
        </section>}
        {hasSymbols && <section className="g01-legend-section" aria-label="Kí hiệu lớp đang bật">
          <h3>Kí hiệu lớp đang bật</h3>
          <ul className="g01-symbols">
            {visibleLayers.includes('rivers_lakes') && <li><Waves size={18} aria-hidden="true" /><span className="g01-symbol-line" style={{ background: '#0084FF' }} aria-hidden="true" /><span>Dòng sông lớn &amp; hồ nước ngọt</span></li>}
            {visibleLayers.includes('mountains') && <>
              <li><Mountain size={18} aria-hidden="true" /><span className="g01-symbol-line" style={{ background: '#8B4513' }} aria-hidden="true" /><span>Trục dãy núi uốn nếp chính</span></li>
              <li><Compass size={18} aria-hidden="true" /><span aria-hidden="true">▲</span><span>Đỉnh núi cao tiêu biểu (&gt; 4 000 m)</span></li>
            </>}
            {visibleLayers.includes('boundaries') && <li><Shield size={18} aria-hidden="true" /><span className="g01-symbol-boundary" aria-hidden="true" /><span>Ranh giới tự nhiên &amp; tham chiếu quốc gia</span></li>}
          </ul>
        </section>}
        {visibleLayers.length === 0 && <p className="g01-inset">Chưa bật lớp dữ liệu. Chọn “Lớp bản đồ” để xem các kí hiệu tương ứng.</p>}
        <details className="g01-metadata">
          <summary><Info size={17} aria-hidden="true" />Nguồn dữ liệu &amp; giấy phép</summary>
          <div className="g01-inset">
            <p><strong>Bản đồ nền:</strong> Esri World Physical / USGS Shaded Relief</p>
            <p><strong>Dữ liệu vector:</strong> Natural Earth 1:50m &amp; 1:110m (Public Domain)</p>
            <p><strong>Hệ quy chiếu:</strong> WGS84 (EPSG:4326) / Web Mercator (EPSG:3857)</p>
            <p><strong>Biên soạn:</strong> Tổ bộ môn Địa lí GEOEASY (Dùng cho giảng dạy Lớp 6–12)</p>
          </div>
        </details>
      </div>
    </div>
  );
}
