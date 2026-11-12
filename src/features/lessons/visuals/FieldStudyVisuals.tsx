import { useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import { VisualMetrics } from './VisualControls';

const compassMarks = [
  { label: 'B', angle: 0 }, { label: 'Đ', angle: 90 },
  { label: 'N', angle: 180 }, { label: 'T', angle: 270 },
];
const needleAngle = 45;

export function FieldCompassVisual() {
  const [dial, setDial] = useState(0);
  const dialAngle = (dial % 360 + 360) % 360;
  const aligned = dialAngle === needleAngle;
  return <div className="ge-study-model">
    <div className="ge-visual-plot ge-map-plot">
      <svg viewBox="0 0 480 280" role="img" aria-label={aligned
        ? 'Vạch Bắc đã trùng đầu kim Bắc. Cổng ở hướng Đông, 90 độ.'
        : `Trên sơ đồ, kim Bắc ở góc 45 độ, vạch Bắc ở góc ${dialAngle} độ. Xoay mặt chia để hai hướng trùng nhau.`}>
        <circle cx="217" cy="128" r="100" className="ge-study-compass-face"/>
        <g className="ge-study-compass-dial" style={{ transform: `rotate(${dial}deg)` }}>
          {compassMarks.map(mark => <g key={mark.label} transform={`rotate(${mark.angle} 217 128)`}>
            <line x1="217" x2="217" y1="29" y2="39" className="ge-study-highlight"/>
            <text x="217" y="57" textAnchor="middle" className="ge-study-label">{mark.label}</text>
          </g>)}
          {[45, 135, 225, 315].map(angle => <line key={angle} x1="217" x2="217" y1="29" y2="36"
            transform={`rotate(${angle} 217 128)`} className="ge-study-graticule"/>)}
        </g>
        <g transform={`rotate(${needleAngle} 217 128)`}>
          <path d="M 217 57 L 207 128 H 227 Z" className="ge-study-needle-north"/>
          <path d="M 217 199 L 207 128 H 227 Z" className="ge-study-needle-south"/>
        </g>
        <path d="M 217 128 L 299 210" className="ge-svg-guide"/>
        <circle cx="217" cy="128" r="5" className="ge-study-marker"/>
        <circle cx="299" cy="210" r="8" className="ge-study-marker"/>
        <text x="315" y="219" className="ge-study-label">Cổng</text>
        <text x="217" y="255" textAnchor="middle" className="ge-study-label">Đầu kim đỏ chỉ Bắc</text>
      </svg>
    </div>
    <div className="ge-visual-choice" role="group" aria-label="Chỉnh mặt la bàn">
      <button type="button" onClick={() => setDial(value => value - 45)}><RotateCcw size={15}/>Xoay trái 45°</button>
      <button type="button" onClick={() => setDial(value => value + 45)}><RotateCw size={15}/>Xoay phải 45°</button>
    </div>
    <p className="ge-study-readout" role="status">{aligned
      ? <><strong>Đã chỉnh đúng.</strong> Cổng ở hướng Đông, ứng với 90° tính từ Bắc.</>
      : 'Tìm đầu kim đỏ rồi xoay mặt chia để vạch B trùng với đầu kim.'}</p>
  </div>;
}

const contours = [
  { height: 100, left: 40, right: 490, radiusY: 73 },
  { height: 200, left: 147, right: 450, radiusY: 54 },
  { height: 300, left: 239, right: 410, radiusY: 33 },
];
const profilePoints = [
  ...contours.map(item => ({ x: item.left, height: item.height })),
  { x: 340, height: 360 },
  ...[...contours].reverse().map(item => ({ x: item.right, height: item.height })),
];
const profileMarkers = [
  { name: 'A', point: profilePoints[0] }, { name: 'P', point: profilePoints[1] },
  { name: 'Đỉnh', point: profilePoints[3] }, { name: 'Q', point: profilePoints[4] },
  { name: 'B', point: profilePoints[6] },
];
const mapY = 115;
const profileY = (height: number) => 196 - height * .43;

export function ReliefProfileVisual() {
  const [selected, setSelected] = useState(1);
  const marker = profileMarkers[selected];
  const line = profilePoints.map(point => `${point.x},${profileY(point.height)}`).join(' ');
  return <div className="ge-study-model">
    <div className="ge-visual-choice" role="group" aria-label="Điểm trên tuyến A–B">
      {profileMarkers.map((item, index) => <button type="button" key={item.name}
        aria-pressed={index === selected} onClick={() => setSelected(index)}>{item.name}</button>)}
    </div>
    <div className="ge-study-relief">
      <figure className="ge-visual-plot">
        <figcaption>Lược đồ đường đồng mức</figcaption>
        <svg viewBox="0 0 530 214" role="img" aria-label={`Ba đường đồng mức 100, 200 và 300 mét. Khoảng trên sơ đồ từ A đến đường 200 mét là 107 đơn vị, từ B là 40 đơn vị. Mốc ${marker.name} cao ${marker.point.height} mét.`}>
          {contours.map(contour => {
            const center = (contour.left + contour.right) / 2;
            return <g key={contour.height}>
              <ellipse cx={center} cy={mapY} rx={(contour.right - contour.left) / 2} ry={contour.radiusY} className="ge-study-contour"/>
              <text x={center} y={mapY - contour.radiusY - 5} textAnchor="middle" className="ge-study-label">{contour.height} m</text>
            </g>;
          })}
          <line x1="40" x2="490" y1={mapY} y2={mapY} className="ge-svg-guide"/>
          {profileMarkers.map(item => <g key={item.name}>
            <circle cx={item.point.x} cy={mapY} r={item === marker ? 9 : 4} className={item === marker ? 'ge-study-marker' : 'ge-study-profile-point'}/>
            <text x={item.point.x} y={mapY + 24} textAnchor="middle" className="ge-study-label">{item.name}</text>
          </g>)}
        </svg>
      </figure>
      <figure className="ge-visual-plot">
        <figcaption>Lát cắt theo tuyến A–B</figcaption>
        <svg viewBox="0 0 530 214" role="img" aria-label={`Đi từ A lên đỉnh 360 mét rồi xuống tới B. Mốc ${marker.name} cao ${marker.point.height} mét.`}>
          {[100, 200, 300, 400].map(height => <g key={height}>
            <line x1="40" x2="490" y1={profileY(height)} y2={profileY(height)} className="ge-svg-grid"/>
            <text x="34" y={profileY(height) + 5} textAnchor="end" className="ge-study-label">{height}</text>
          </g>)}
          <text x="33" y="13" textAnchor="end" className="ge-study-label">m</text>
          <polygon points={`40,196 ${line} 490,196`} className="ge-study-profile-fill"/>
          <polyline points={line} className="ge-study-highlight"/>
          <line x1={marker.point.x} x2={marker.point.x} y1={profileY(marker.point.height)} y2="196" className="ge-svg-guide"/>
          <circle cx={marker.point.x} cy={profileY(marker.point.height)} r="8" className="ge-study-marker"/>
          <text x="40" y="209" textAnchor="middle" className="ge-study-label">A</text>
          <text x="490" y="209" textAnchor="middle" className="ge-study-label">B</text>
        </svg>
      </figure>
    </div>
    <div aria-live="polite"><VisualMetrics items={[
      { label: 'Điểm đang chọn', value: marker.name }, { label: 'Độ cao', value: `${marker.point.height} m` },
    ]}/></div>
  </div>;
}
