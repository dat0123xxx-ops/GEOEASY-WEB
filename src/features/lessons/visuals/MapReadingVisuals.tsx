import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  MAP_ROUTES, MAP_SYMBOLS, MEMORY_PLACES, MEMORY_ROUTE, bestMapRoute, mapDirection, recallRouteResults,
} from '../../../content/grade6MapSkills';
import type { MapSymbolId } from '../../../content/grade6MapSkills';
import { formatNumber } from '../../../utils/visualLearning';
import { MapChoiceCheck, NorthArrow } from './MapSkillControls';
import { LearningUpdate } from '../../../components/learning/LearningUpdate';

function LegendMap({ symbol, route = '' }: { symbol?: MapSymbolId; route?: string }) {
  const featureClass = (id: MapSymbolId) => symbol && symbol !== id ? 'ge-map-feature is-muted' : 'ge-map-feature';
  return <LearningUpdate updateKey={`${symbol ?? ''}:${route}`} className="ge-visual-plot ge-map-plot">
    <svg viewBox="0 0 520 251" role="img" aria-label={symbol
      ? `Lược đồ giả định. Kí hiệu ${MAP_SYMBOLS.find(item => item.id === symbol)?.title} được làm nổi bật.`
      : `Hai tuyến nối trường học và thư viện.${route ? ` Tuyến ${route} đang được chọn.` : ''}`}>
      <rect x="14" y="14" width="492" height="223" rx="13" className="ge-svg-surface"/>
      <g className={featureClass('garden')}>
        <rect x="57" y="42" width="148" height="73" rx="13" className="ge-map-garden"/>
        <text x="131" y="86" textAnchor="middle" className="ge-map-svg-label">Vườn cây</text>
      </g>
      <g className={featureClass('river')}>
        <path d="M 463 19 C 443 53 489 95 468 131 S 449 191 475 232" className="ge-map-river"/>
        <text x="471" y="160" className="ge-map-svg-label">Sông</text>
      </g>
      <g className={featureClass('road')}>
        {MAP_ROUTES.map(item => <polyline key={item.id} points={item.points}
          className={`ge-map-road is-route-${item.id} ${route === item.id ? 'is-chosen' : ''}`}/>)}
        <text x="258" y="117" className="ge-map-svg-label">A</text>
        <text x="258" y="211" className="ge-map-svg-label">B</text>
      </g>
      <g className={featureClass('school')}>
        <rect x="81" y="186" width="16" height="16" rx="2" className="ge-map-marker"/>
        <text x="89" y="172" className="ge-map-svg-label" textAnchor="middle">Trường học</text>
      </g>
      <g className={featureClass('library')}>
        <circle cx="416" cy="65" r="9" className="ge-map-library"/>
        <text x="416" y="42" className="ge-map-svg-label" textAnchor="middle">Thư viện</text>
      </g>
    </svg>
    <p>Lược đồ giả định. Dùng khoảng cách ghi trong dữ kiện để so sánh hai tuyến.</p>
  </LearningUpdate>;
}

function RoutePractice() {
  const [pavedOnly, setPavedOnly] = useState(false);
  const [selected, setSelected] = useState('');
  const selectScenario = (next: boolean) => {
    if (next === pavedOnly) return;
    setPavedOnly(next);
    setSelected('');
  };

  return <>
    <h3>Chọn tuyến từ trường đến thư viện</h3>
    <div className="ge-visual-choice" role="group" aria-label="Điều kiện đường đi">
      <button type="button" aria-pressed={!pavedOnly} onClick={() => selectScenario(false)}>Cả hai tuyến mở</button>
      <button type="button" aria-pressed={pavedOnly} onClick={() => selectScenario(true)}>Đường đất tạm đóng</button>
    </div>
    <LegendMap route={selected}/>
    <div className="ge-map-data">
      {MAP_ROUTES.map(route => <span key={route.id}>
        <strong>Tuyến {route.id} · {formatNumber(route.kilometres)} km</strong> {route.description}
      </span>)}
    </div>
    <p className="ge-map-prompt">{pavedOnly ? 'Sau mưa, đoạn đường đất tạm đóng.' : 'Cả hai tuyến đang mở.'}</p>
    <MapChoiceCheck key={String(pavedOnly)} question="Trong điều kiện trên, tuyến nào ngắn nhất có thể đi?"
      options={MAP_ROUTES.map(route => ({ id: route.id, label: `Tuyến ${route.id}` }))}
      value={selected} onChange={setSelected} correct={bestMapRoute(pavedOnly).id}
      explanation={pavedOnly
        ? 'Khi đoạn đường đất tạm đóng, tuyến B có đường lát suốt tuyến và đi được tới thư viện.'
        : 'Cả hai tuyến đều mở. Tuyến A dài 1,2 km, ngắn hơn tuyến B dài 1,7 km.'}
      buttonLabel="Kiểm tra tuyến"/>
  </>;
}

export function MapLegendVisual() {
  const [readingLegend, setReadingLegend] = useState(true);
  const [symbol, setSymbol] = useState<MapSymbolId>('school');
  const active = MAP_SYMBOLS.find(item => item.id === symbol)!;

  return <section className="ge-map-skill" aria-label="Đọc chú giải và chọn đường">
    <div className="ge-visual-choice" role="group" aria-label="Kĩ năng trên lược đồ">
      <button type="button" aria-pressed={readingLegend} onClick={() => setReadingLegend(true)}>Đọc bảng chú giải</button>
      <button type="button" aria-pressed={!readingLegend} onClick={() => setReadingLegend(false)}>Tìm đường đi</button>
    </div>
    {readingLegend ? <>
      <h3>Chọn một kí hiệu để tìm trên lược đồ</h3>
      <LegendMap symbol={symbol}/>
      <div className="ge-visual-choice ge-map-legend" role="group" aria-label="Bảng chú giải lược đồ">
        {MAP_SYMBOLS.map(item => <button key={item.id} type="button" aria-pressed={symbol === item.id}
          onClick={() => setSymbol(item.id)}>
          <i aria-hidden="true" className={`ge-map-swatch is-${item.id}`}/>
          <span>{item.title}<small>{item.type}</small></span>
        </button>)}
      </div>
      <div className="ge-selected-month" role="status"><strong>{active.title} · Kí hiệu {active.type.toLowerCase()}</strong><span>{active.note}</span></div>
    </> : <RoutePractice/>}
  </section>;
}

type RecallAnswer = { place: string; direction: string };
const RECALL_DIRECTIONS = ['Bắc', 'Đông', 'Nam', 'Tây'];
const INTERMEDIATE_PLACES = ['tree', 'culture'] as const;
const emptyRecall = (): RecallAnswer[] => MEMORY_ROUTE.map((leg, index) => ({
  place: index === MEMORY_ROUTE.length - 1 ? leg.to : '',
  direction: '',
}));

function MemoryRouteModel() {
  const stops = ['school', ...MEMORY_ROUTE.map(leg => leg.to)] as const;
  const points = stops.map(id => MEMORY_PLACES[id].position.join(',')).join(' ');
  return <>
    <div className="ge-visual-plot ge-map-plot">
      <svg viewBox="0 0 520 247" role="img" aria-label="Tuyến mẫu từ cổng trường qua cây đa và nhà văn hóa rồi tới thư viện. Bắc ở phía trên.">
        <rect x="14" y="14" width="492" height="219" rx="13" className="ge-svg-surface"/>
        <polyline points={points} className="ge-map-memory-line"/>
        {stops.map((id, index) => {
          const { label, position: [x, y] } = MEMORY_PLACES[id];
          return <g key={id}>
            <circle cx={x} cy={y} r="12" className="ge-map-marker"/>
            <text x={x} y={y + 5} textAnchor="middle" className="ge-map-stop-number">{index}</text>
            <text x={x} y={y < 100 ? y - 22 : y + 30} textAnchor="middle" className="ge-map-svg-label">{label}</text>
          </g>;
        })}
        <NorthArrow x={446} y={163}/>
      </svg>
      <p>Lược đồ giả định. Các số đánh dấu thứ tự từ điểm xuất phát.</p>
    </div>
    <ol className="ge-map-route-steps">
      {MEMORY_ROUTE.map((leg, index) => <li key={leg.from}>
        <b>{index + 1}</b>
        <span>Từ {MEMORY_PLACES[leg.from].label} đi về <strong>{mapDirection(MEMORY_PLACES[leg.from].position, MEMORY_PLACES[leg.to].position, 0)}</strong> đến {MEMORY_PLACES[leg.to].label}.</span>
      </li>)}
    </ol>
  </>;
}

export function MemoryMapVisual() {
  const [phase, setPhase] = useState<'observe' | 'recall' | 'review'>('observe');
  const [answers, setAnswers] = useState(emptyRecall);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousPhase = useRef(phase);
  useEffect(() => {
    if (previousPhase.current === phase) return;
    previousPhase.current = phase;
    heading.current?.focus();
  }, [phase]);
  const changeAnswer = (index: number, key: keyof RecallAnswer, value: string) =>
    setAnswers(previous => previous.map((answer, i) => i === index ? { ...answer, [key]: value } : answer));
  const ready = answers.every(answer => answer.place && answer.direction);

  if (phase === 'recall') return <section className="ge-map-skill" aria-label="Dựng lại lược đồ từ trí nhớ">
    <h3 ref={heading} tabIndex={-1}>Dựng lại tuyến từ trí nhớ</h3>
    <p className="ge-map-prompt">Xuất phát ở cổng trường. Chọn điểm đến và hướng đi cho từng chặng.</p>
    <form className="ge-map-recall" onSubmit={event => {
      event.preventDefault();
      if (ready) setPhase('review');
    }}>
      {answers.map((answer, index) => <fieldset key={index} className="ge-coordinate-selects">
        <legend>Chặng {index + 1}</legend>
        {index < INTERMEDIATE_PLACES.length ? <label>Điểm đến chặng {index + 1}
          <select value={answer.place} onChange={event => changeAnswer(index, 'place', event.target.value)}>
            <option value="">Chọn mốc</option>
            {INTERMEDIATE_PLACES.map(id => <option key={id} value={id}>{MEMORY_PLACES[id].label}</option>)}
          </select>
        </label> : <p className="ge-map-fixed-stop"><span>Điểm đến cuối tuyến</span><strong>Thư viện</strong></p>}
        <label>Hướng đi chặng {index + 1}
          <select value={answer.direction} onChange={event => changeAnswer(index, 'direction', event.target.value)}>
            <option value="">Chọn hướng</option>
            {RECALL_DIRECTIONS.map(direction => <option key={direction} value={direction}>{direction}</option>)}
          </select>
        </label>
      </fieldset>)}
      <div className="ge-coordinate-actions">
        <button className="ge-button ge-button-primary" type="submit" disabled={!ready}><CheckCircle2 size={15}/>Đối chiếu lược đồ</button>
        <button className="ge-button ge-button-quiet" type="button" onClick={() => setPhase('observe')}>Xem lại tuyến</button>
      </div>
    </form>
  </section>;

  const results = recallRouteResults(answers);
  const placesCorrect = results.slice(0, INTERMEDIATE_PLACES.length).filter(result => result.place).length;
  const directionsCorrect = results.filter(result => result.direction).length;
  const correct = placesCorrect === INTERMEDIATE_PLACES.length && directionsCorrect === MEMORY_ROUTE.length;

  return <section className="ge-map-skill" aria-label={phase === 'observe' ? 'Quan sát tuyến mẫu' : 'Mẫu lược đồ để đối chiếu'}>
    <h3 ref={heading} tabIndex={-1}>{phase === 'observe' ? 'Quan sát tuyến mẫu' : 'Đối chiếu với tuyến mẫu'}</h3>
    {phase === 'observe' ? <p className="ge-map-prompt">Nhớ điểm bắt đầu, thứ tự các mốc và hướng của từng chặng.</p>
      : <div className={`ge-visual-feedback ${correct ? 'is-correct' : ''}`} role="status">
        <strong>{correct ? 'Đúng rồi!' : 'Em hãy so sánh với mẫu.'}</strong>
        <p>Đúng {placesCorrect}/{INTERMEDIATE_PLACES.length} mốc trung gian và {directionsCorrect}/{MEMORY_ROUTE.length} hướng đi.</p>
        <ul>{results.map((result, index) => <li key={index}>Chặng {index + 1} · {result.place ? 'đúng điểm đến' : 'xem lại điểm đến'} · {result.direction ? 'đúng hướng' : 'xem lại hướng'}.</li>)}</ul>
      </div>}
    <MemoryRouteModel/>
    <div className="ge-coordinate-actions">
      {phase === 'observe' ? <button className="ge-button ge-button-primary" type="button" onClick={() => setPhase('recall')}>
        Bắt đầu làm từ trí nhớ<ArrowRight size={15}/>
      </button> : <button className="ge-button ge-button-quiet" type="button" onClick={() => {
        setAnswers(emptyRecall());
        setPhase('recall');
      }}><RotateCcw size={15}/>Thử lại từ trí nhớ</button>}
    </div>
  </section>;
}
