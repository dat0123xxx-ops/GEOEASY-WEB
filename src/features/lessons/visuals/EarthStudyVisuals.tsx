import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { RangeControl, VisualMetrics } from './VisualControls';

const planets = [
  { name: 'Thuỷ tinh', color: '#9b8c7c' }, { name: 'Kim tinh', color: '#d19b54' },
  { name: 'Trái Đất', color: '#4699bc' }, { name: 'Hoả tinh', color: '#c56c57' },
  { name: 'Mộc tinh', color: '#bc936e' }, { name: 'Thổ tinh', color: '#c3a26a' },
  { name: 'Thiên Vương tinh', color: '#71adac' }, { name: 'Hải Vương tinh', color: '#6b83c6' },
];

export function SolarSystemVisual() {
  const [selected, setSelected] = useState(2);
  return <div className="ge-study-model">
    <div className="ge-visual-kicker">THỨ TỰ TỪ MẶT TRỜI</div>
    <ol className="ge-study-planets">{planets.map((planet, index) => <li key={planet.name}>
      <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <span aria-hidden="true" className="ge-study-planet-dot" style={{ backgroundColor: planet.color }}/>
        <span><small>Vị trí {index + 1}</small><strong>{planet.name}</strong></span>
      </button>
    </li>)}</ol>
    <p className="ge-study-readout" aria-live="polite">
      <strong>{planets[selected].name}</strong> là hành tinh thứ {selected + 1} tính từ Mặt Trời.
    </p>
    {selected === 2 && <div className="ge-visual-plot ge-map-plot">
      <svg viewBox="0 0 450 200" role="img" aria-label="Quả Địa Cầu gần hình cầu. Bán kính Xích đạo nối tâm với điểm trên Xích đạo, dài khoảng 6.378 km.">
        <circle cx="110" cy="96" r="68" className="ge-study-globe"/>
        <ellipse cx="110" cy="96" rx="31" ry="68" className="ge-study-graticule"/>
        <path d="M 42 96 Q 110 134 178 96 M 52 63 Q 110 91 168 63 M 52 129 Q 110 157 168 129" className="ge-study-graticule"/>
        <path d="M 110 96 H 178" className="ge-study-highlight"/>
        <path d="M 178 96 H 201" className="ge-svg-guide"/>
        <circle cx="110" cy="96" r="4" className="ge-study-marker"/>
        <text x="103" y="86" textAnchor="end" className="ge-study-label">Tâm</text>
        <text x="210" y="90" className="ge-study-label">Bán kính Xích đạo</text>
        <text x="210" y="118" className="ge-study-value">≈ 6.378 km</text>
        <text x="110" y="188" textAnchor="middle" className="ge-study-label">Quả Địa Cầu</text>
      </svg>
    </div>}
  </div>;
}

const rotationMoments = [
  { hour: 0, label: '0 giờ · giữa đêm' }, { hour: 6, label: '6 giờ · bình minh' },
  { hour: 12, label: '12 giờ · giữa ngày' }, { hour: 18, label: '18 giờ · hoàng hôn' },
];

export function EarthRotationVisual() {
  const [hour, setHour] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setHour(value => (value + 1) % 24), 650);
    return () => window.clearInterval(timer);
  }, [playing]);
  const angle = hour * Math.PI / 12;
  const x = 278 + 59 * Math.cos(angle);
  const y = 122 - 59 * Math.sin(angle);
  const phase = hour === 6 ? 'Bình minh' : hour === 18 ? 'Hoàng hôn' : hour > 6 && hour < 18 ? 'Ban ngày' : 'Ban đêm';
  const goTo = (value: number) => { setPlaying(false); setHour(value); };
  return <div className="ge-study-model">
    <div className="ge-visual-plot ge-map-plot">
      <svg viewBox="0 0 520 230" role="img" aria-label={`Mặt Trời chiếu từ trái. Điểm A ở ${hour} giờ mô phỏng, ${phase.toLowerCase()}.`}>
        <circle cx="62" cy="122" r="31" className="ge-study-sun"/>
        <text x="62" y="177" textAnchor="middle" className="ge-study-label">Mặt Trời</text>
        <path d="M 106 95 H 198 m -8 -5 l 8 5 -8 5 M 106 122 H 198 m -8 -5 l 8 5 -8 5 M 106 149 H 198 m -8 -5 l 8 5 -8 5" className="ge-study-rays"/>
        <circle cx="278" cy="122" r="63" className="ge-study-night"/>
        <path d="M 278 59 A 63 63 0 0 0 278 185 Z" className="ge-study-day"/>
        <path d="M 356 122 A 78 78 0 0 0 278 44 M 290 37 L 278 44 L 290 51" className="ge-study-highlight"/>
        <text x="278" y="25" textAnchor="middle" className="ge-study-label">Tây → Đông</text>
        <circle cx={x} cy={y} r="9" className="ge-study-marker"/>
        <text x={x + (x > 278 ? 14 : -14)} y={y + 5} textAnchor={x > 278 ? 'start' : 'end'} className="ge-study-point-label">A</text>
        <text x="214" y="213" textAnchor="middle" className="ge-study-label">Nửa sáng</text>
        <text x="346" y="213" textAnchor="middle" className="ge-study-label">Nửa tối</text>
      </svg>
    </div>
    <RangeControl label="Giờ mô phỏng ở A" value={hour} min={0} max={23} unit="giờ" onChange={goTo}/>
    <div className="ge-visual-choice" role="group" aria-label="Mốc trong một vòng tự quay">
      {rotationMoments.map(moment => <button type="button" key={moment.hour} aria-pressed={hour === moment.hour}
        onClick={() => goTo(moment.hour)}>{moment.label}</button>)}
      <button type="button" onClick={() => setPlaying(!playing)}>
        {playing ? <Pause size={15}/> : <Play size={15}/>}
        {playing ? 'Tạm dừng' : 'Phát mô phỏng'}
      </button>
    </div>
    <p className="ge-study-readout" aria-live={playing ? 'off' : 'polite'}>
      <strong>{phase} tại A</strong> · {hour} giờ theo Mặt Trời trên mô hình Xích đạo.
    </p>
  </div>;
}

const seasonMoments = [
  { label: 'Tháng 3', event: 'Xuân phân ở Bắc', x: 260, y: 45, north: 'Bắt đầu xuân', south: 'Bắt đầu thu', day: 'Ngày và đêm dài gần bằng nhau.' },
  { label: 'Tháng 6', event: 'Hạ chí ở Bắc', x: 94, y: 145, north: 'Mùa hạ', south: 'Mùa đông', day: 'Ở vĩ độ ôn hoà, ngày dài hơn đêm tại Bắc và ngắn hơn đêm tại Nam.' },
  { label: 'Tháng 9', event: 'Thu phân ở Bắc', x: 260, y: 245, north: 'Bắt đầu thu', south: 'Bắt đầu xuân', day: 'Ngày và đêm dài gần bằng nhau.' },
  { label: 'Tháng 12', event: 'Đông chí ở Bắc', x: 426, y: 145, north: 'Mùa đông', south: 'Mùa hạ', day: 'Ở vĩ độ ôn hoà, ngày ngắn hơn đêm tại Bắc và dài hơn đêm tại Nam.' },
];

export function EarthOrbitVisual() {
  const [selected, setSelected] = useState(1);
  const moment = seasonMoments[selected];
  return <div className="ge-study-model">
    <div className="ge-visual-choice" role="group" aria-label="Mốc trên quỹ đạo">
      {seasonMoments.map((item, index) => <button key={item.label} type="button" aria-pressed={selected === index}
        onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <div className="ge-visual-plot ge-map-plot">
      <svg viewBox="0 0 520 290" role="img" aria-label={`Vị trí ${moment.label}, ${moment.event}. Hướng nghiêng của cực Bắc giữ nguyên trên sơ đồ.`}>
        <ellipse cx="260" cy="145" rx="166" ry="100" className="ge-study-orbit"/>
        <line x1="260" y1="145" x2={moment.x} y2={moment.y} className="ge-study-rays"/>
        <circle cx="260" cy="145" r="32" className="ge-study-sun"/>
        <text x="260" y="197" textAnchor="middle" className="ge-study-label">Mặt Trời</text>
        {seasonMoments.map((item, index) => <g key={item.label} transform={`translate(${item.x} ${item.y})`}>
          <circle r={selected === index ? 24 : 18} className={selected === index ? 'ge-study-orbit-selected' : 'ge-study-orbit-point'}/>
          <path d="M -10 0 H 35 M 29 -5 L 35 0 L 29 5" className="ge-study-highlight"/>
          <text x="0" y={index === 0 ? -29 : 40} textAnchor="middle" className="ge-study-label">{item.label}</text>
        </g>)}
      </svg>
      <p>Mỗi mũi tên cho thấy hình chiếu của hướng nghiêng về cực Bắc khi nhìn từ trên quỹ đạo.</p>
    </div>
    <div aria-live="polite" className="ge-study-model">
      <VisualMetrics items={[{ label: 'Ôn hoà bán cầu Bắc', value: moment.north }, { label: 'Ôn hoà bán cầu Nam', value: moment.south }]}/>
      <p className="ge-study-readout"><strong>{moment.event}</strong> · {moment.day}</p>
    </div>
  </div>;
}
