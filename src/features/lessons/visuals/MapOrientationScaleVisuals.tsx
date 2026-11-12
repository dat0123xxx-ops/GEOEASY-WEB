import { useState } from 'react';
import { DIRECTION_EXERCISES, SCALE_EXERCISES, groundDistanceKm, mapDirection } from '../../../content/grade6MapSkills';
import { formatNumber } from '../../../utils/visualLearning';
import { MapChoiceCheck, NorthArrow } from './MapSkillControls';
import { MathCheck } from './VisualControls';

type GridLines = 'meridians' | 'parallels';
const CONIC_RADII = [78, 108, 138, 168, 198];
const CONIC_ANGLES = [-45, -22.5, 0, 22.5, 45];

function conePoint(radius: number, angle: number) {
  const radians = angle * Math.PI / 180;
  return { x: 160 + radius * Math.sin(radians), y: -27 + radius * Math.cos(radians) };
}

function ProjectionGrid({ conic, highlight }: { conic: boolean; highlight: GridLines }) {
  return <div className="ge-visual-plot ge-map-projection">
    <h4>{conic ? 'Lưới hình nón' : 'Lưới hình trụ'}</h4>
    <svg viewBox="0 0 320 190" role="img" aria-label={conic
      ? 'Mẫu lưới hình nón. Các kinh tuyến thẳng hội tụ và các vĩ tuyến có dạng cung tròn.'
      : 'Mẫu lưới hình trụ. Kinh tuyến dọc và vĩ tuyến ngang giao nhau vuông góc.'}>
      <g className={highlight === 'meridians' ? 'is-highlighted' : ''}>
        {conic ? CONIC_ANGLES.map(angle => {
          const near = conePoint(CONIC_RADII[0], angle);
          const far = conePoint(CONIC_RADII[4], angle);
          return <line key={angle} x1={near.x} y1={near.y} x2={far.x} y2={far.y}/>;
        }) : [30, 95, 160, 225, 290].map(x => <line key={x} x1={x} y1="32" x2={x} y2="164"/>)}
      </g>
      <g className={highlight === 'parallels' ? 'is-highlighted' : ''}>
        {conic ? CONIC_RADII.map(radius => {
          const left = conePoint(radius, -45);
          const right = conePoint(radius, 45);
          return <path key={radius} d={`M ${left.x} ${left.y} A ${radius} ${radius} 0 0 0 ${right.x} ${right.y}`}/>;
        }) : [32, 65, 98, 131, 164].map(y => <line key={y} x1="30" y1={y} x2="290" y2={y}/>)}
      </g>
    </svg>
    <p>{conic
      ? 'Kéo dài các kinh tuyến sẽ thấy chúng gặp nhau. Vĩ tuyến là những cung tròn.'
      : 'Kinh tuyến và vĩ tuyến đều là đường thẳng trong mẫu lưới này.'}</p>
  </div>;
}

function DirectionTask({ exercise }: { exercise: (typeof DIRECTION_EXERCISES)[number] }) {
  const [value, setValue] = useState('');
  const { start, end, northAngle, description } = exercise;
  return <>
    <div className="ge-visual-plot ge-map-plot">
      <svg viewBox="0 0 520 246" role="img" aria-label={description}>
        <rect x="14" y="14" width="492" height="218" rx="13" className="ge-svg-surface"/>
        {[74, 144, 214, 284, 354, 424].map(x => <line className="ge-svg-grid" key={x} x1={x} y1="14" x2={x} y2="232"/>)}
        {[58, 102, 146, 190].map(y => <line className="ge-svg-grid" key={y} x1="14" y1={y} x2="506" y2={y}/>)}
        <line className="ge-map-segment" x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]}/>
        {([['A', start], ['B', end]] as const).map(([name, [x, y]]) => <g key={name}>
          <circle className="ge-map-marker" cx={x} cy={y} r="7"/>
          <text className="ge-map-svg-label" x={x + 12} y={y - 9}>{name}</text>
        </g>)}
        <NorthArrow x={445} y={73} angle={northAngle}/>
      </svg>
      <p>{description}</p>
    </div>
    <MapChoiceCheck question="Từ A đến B theo hướng nào?" value={value} onChange={setValue}
      options={exercise.options.map(direction => ({ id: direction, label: direction }))}
      correct={mapDirection(start, end, northAngle)} explanation={exercise.explanation} buttonLabel="Kiểm tra hướng"/>
  </>;
}

export function MapOrientationVisual() {
  const [highlight, setHighlight] = useState<GridLines>('meridians');
  const [index, setIndex] = useState(0);
  return <>
    <section className="ge-map-skill" aria-label="So sánh hai lưới kinh, vĩ tuyến">
      <h3>Quan sát hai mẫu lưới</h3>
      <div className="ge-visual-choice" role="group" aria-label="Đường được làm nổi bật">
        <button type="button" aria-pressed={highlight === 'meridians'} onClick={() => setHighlight('meridians')}>Kinh tuyến</button>
        <button type="button" aria-pressed={highlight === 'parallels'} onClick={() => setHighlight('parallels')}>Vĩ tuyến</button>
      </div>
      <div className="ge-map-two-columns">
        <ProjectionGrid conic highlight={highlight}/>
        <ProjectionGrid conic={false} highlight={highlight}/>
      </div>
    </section>
    <section className="ge-map-skill" aria-label="Xác định hướng trên sơ đồ">
      <h3>Đọc mũi tên Bắc rồi tìm hướng</h3>
      <div className="ge-visual-choice" role="group" aria-label="Hướng của mũi tên Bắc">
        {DIRECTION_EXERCISES.map((item, itemIndex) => <button key={item.label} type="button"
          aria-pressed={itemIndex === index} onClick={() => setIndex(itemIndex)}>{item.label}</button>)}
      </div>
      <DirectionTask key={index} exercise={DIRECTION_EXERCISES[index]}/>
    </section>
  </>;
}

export function MapScaleVisual() {
  const [index, setIndex] = useState(0);
  const { denominator, mapCentimetres } = SCALE_EXERCISES[index];
  const mapNumber = formatNumber(denominator, 0);
  const realCm = mapCentimetres * denominator;
  const realKm = groundDistanceKm(mapCentimetres, denominator);
  const xStart = 54;
  const segmentWidth = 67;
  const xEnd = xStart + segmentWidth * mapCentimetres;
  return <section className="ge-map-skill" aria-label="Đọc tỉ lệ và tính khoảng cách">
    <div className="ge-visual-choice" role="group" aria-label="Chọn mẫu tỉ lệ">
      {SCALE_EXERCISES.map((sample, i) => <button key={sample.label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{sample.label}</button>)}
    </div>
    <div className="ge-map-data"><span>Tỉ lệ số <strong>1 : {mapNumber}</strong></span><span>Đoạn AB đo trên bản đồ <strong>{mapCentimetres} cm</strong></span></div>
    <div className="ge-visual-plot ge-map-plot">
      <svg viewBox="0 0 520 167" role="img" aria-label={`Đoạn A đến B đo được ${mapCentimetres} cm. Thước tỉ lệ bên dưới chia các đoạn 1 cm, mỗi đoạn tương ứng ${formatNumber(groundDistanceKm(1, denominator), 2)} km.`}>
        <line className="ge-map-segment" x1={xStart} y1="44" x2={xEnd} y2="44"/>
        <circle cx={xStart} cy="44" r="5" className="ge-map-marker"/>
        <circle cx={xEnd} cy="44" r="5" className="ge-map-marker"/>
        <text x={xStart} y="29" textAnchor="middle" className="ge-map-svg-label">A</text>
        <text x={xEnd} y="29" textAnchor="middle" className="ge-map-svg-label">B</text>
        <text x={(xStart + xEnd) / 2} y="31" textAnchor="middle" className="ge-map-svg-label">{mapCentimetres} cm</text>
        <text x={xStart} y="82" className="ge-map-svg-label">Thước tỉ lệ</text>
        {Array.from({ length: mapCentimetres }, (_, i) => <rect key={i} x={xStart + i * segmentWidth} y="95"
          width={segmentWidth} height="16" className={`ge-map-scale-block ${i % 2 === 0 ? 'is-filled' : ''}`}/>)}
        {Array.from({ length: mapCentimetres + 1 }, (_, i) => <text key={i} x={xStart + i * segmentWidth} y="134"
          textAnchor="middle" className="ge-map-svg-label">{formatNumber(groundDistanceKm(i, denominator), 2)}</text>)}
        <text x={xEnd + 23} y="134" className="ge-map-svg-label">km</text>
      </svg>
      <p>Mỗi ô thước ứng với 1 cm của bản đồ mẫu. Dùng số đo AB đã cho để đối chiếu tỉ lệ thước và tỉ lệ số.</p>
    </div>
    <MathCheck key={index} question="Khoảng cách thực tế từ A đến B là bao nhiêu ki-lô-mét?" expected={realKm} unit="km"
      explanation={`${mapCentimetres} × ${mapNumber} = ${formatNumber(realCm, 0)} cm. Chia cho 100.000 để đổi sang ${formatNumber(realKm, 2)} km.`}/>
  </section>;
}
