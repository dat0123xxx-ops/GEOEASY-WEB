import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { COORDINATE_PRACTICE } from '../../../content/coordinatePractice';
import {
  COORDINATE_PLOT,
  LATITUDE_TICKS,
  LONGITUDE_TICKS,
  coordinateLabel,
  coordinatePoint,
  hemisphereLabel,
  latitudeLabel,
  longitudeLabel,
  pointCoordinate,
  sameGridCoordinate,
  snapToCoordinateGrid,
} from '../../../utils/visualLearning';
import type { GridCoordinate } from '../../../utils/visualLearning';
import { RangeControl } from './VisualControls';

const VIEW_WIDTH = 560;
const VIEW_HEIGHT = 300;
const ANSWER_LABELS = ['A', 'B', 'C', 'D'];

function CoordinateGrid({
  point,
  description,
  guides = false,
  onPick,
}: {
  point: GridCoordinate | null;
  description: string;
  guides?: boolean;
  onPick?: (point: GridCoordinate) => void;
}) {
  const plot = COORDINATE_PLOT;
  const position = point ? coordinatePoint(...point) : null;

  return <div className="ge-visual-plot">
    <svg
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      role="img"
      aria-label={description}
      className={onPick ? 'ge-coordinate-pick' : undefined}
      onClick={onPick ? event => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width * VIEW_WIDTH;
        const y = (event.clientY - rect.top) / rect.height * VIEW_HEIGHT;
        if (x < plot.left - 4 || x > plot.right + 4 || y < plot.top - 4 || y > plot.bottom + 4) return;
        const { longitude, latitude } = pointCoordinate(x, y);
        onPick([longitude, latitude]);
      } : undefined}
    >
      <rect x={plot.left} y={plot.top} width={plot.right - plot.left} height={plot.bottom - plot.top} rx="8" className="ge-svg-surface"/>
      {LONGITUDE_TICKS.map(longitude => {
        const { x } = coordinatePoint(longitude, 0);
        return <g key={longitude}>
          <line x1={x} x2={x} y1={plot.top} y2={plot.bottom} className={longitude === 0 ? 'ge-svg-reference' : 'ge-svg-grid'}/>
          <text x={x} y="277" textAnchor="middle" className="ge-svg-label">{longitudeLabel(longitude)}</text>
        </g>;
      })}
      {LATITUDE_TICKS.map(latitude => {
        const { y } = coordinatePoint(0, latitude);
        return <g key={latitude}>
          <line x1={plot.left} x2={plot.right} y1={y} y2={y} className={latitude === 0 ? 'ge-svg-equator' : 'ge-svg-grid'}/>
          <text x="40" y={y + 4} textAnchor="end" className="ge-svg-label">{latitudeLabel(latitude)}</text>
        </g>;
      })}
      <text x="288" y="23" className="ge-svg-caption">Kinh tuyến gốc</text>
      <text x="400" y="137" className="ge-svg-caption">Xích đạo</text>
      {position && <>
        {guides && point && Math.abs(point[1]) !== 90 && <>
          <line x1={position.x} x2={position.x} y1={position.y} y2={plot.bottom} className="ge-svg-guide"/>
          <line x1={plot.left} x2={position.x} y1={position.y} y2={position.y} className="ge-svg-guide"/>
        </>}
        <circle cx={position.x} cy={position.y} r="11" className="ge-svg-point-halo"/>
        <circle cx={position.x} cy={position.y} r="5" className="ge-svg-point"/>
        <text x={Math.min(position.x + 15, 525)} y={Math.max(position.y - 12, 20)} className="ge-svg-point-label">A</text>
      </>}
    </svg>
    <p>Đọc vĩ độ trên trục dọc và kinh độ trên trục ngang.</p>
  </div>;
}

function CoordinateObservation() {
  const [point, setPoint] = useState<GridCoordinate>([105, 20]);
  const [longitude, latitude] = point;
  const label = coordinateLabel(...point);
  const hemisphere = hemisphereLabel(...point);
  return <div className="ge-coordinate-layout">
    <CoordinateGrid point={point} description={`Điểm A ${label}. ${hemisphere}`} guides onPick={setPoint}/>
    <div className="ge-visual-controls">
      <div className="ge-coordinate-readout" role="status">
        <span>ĐIỂM A · VĨ ĐỘ, KINH ĐỘ</span>
        <strong>{label}</strong>
        <p>{hemisphere}</p>
      </div>
      <RangeControl label="Vĩ độ (−: Nam, +: Bắc)" min={-90} max={90} value={latitude}
        onChange={value => setPoint([longitude, value])} unit="°"/>
      <RangeControl label="Kinh độ (−: Tây, +: Đông)" min={-180} max={180} value={longitude}
        onChange={value => setPoint([value, latitude])} unit="°" disabled={Math.abs(latitude) === 90}/>
      <div className="ge-visual-presets">
        <button type="button" onClick={() => setPoint([-30, -15])}>(15°N, 30°T)</button>
        <button type="button" onClick={() => setPoint([0, 0])}>(0°, 0°)</button>
      </div>
      <p className="ge-visual-note">Kéo thanh trượt hoặc chạm lưới. B = Bắc, N = Nam, Đ = Đông, T = Tây.</p>
    </div>
  </div>;
}

function describeGridPoint([longitude, latitude]: GridCoordinate) {
  const column = longitude === 0
    ? 'trên kinh tuyến gốc'
    : `cách kinh tuyến gốc ${Math.abs(longitude) / 60} cột về bên ${longitude < 0 ? 'trái' : 'phải'}`;
  const row = latitude === 0
    ? 'trên Xích đạo'
    : `cách Xích đạo ${Math.abs(latitude) / 30} hàng về phía ${latitude > 0 ? 'trên' : 'dưới'}`;
  return `Điểm A ${column} và ${row}. Mỗi cột cách 60° kinh độ, mỗi hàng cách 30° vĩ độ.`;
}

type PracticeTask = (typeof COORDINATE_PRACTICE)[number];
type Placement = readonly [longitude: number | null, latitude: number | null];

function CoordinateRound({
  task,
  isLast,
  onCheck,
  onNext,
}: {
  task: PracticeTask;
  isLast: boolean;
  onCheck: (correct: boolean) => void;
  onNext: () => void;
}) {
  const radioName = useId();
  const [optionIndex, setOptionIndex] = useState<number | null>(null);
  const [placement, setPlacement] = useState<Placement>([null, null]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [longitude, latitude] = placement;
  const placed: GridCoordinate | null = longitude !== null && latitude !== null ? [longitude, latitude] : null;
  const selection = task.kind === 'read' ? (optionIndex === null ? null : task.options[optionIndex]) : placed;
  const targetLabel = coordinateLabel(...task.target);
  const locked = checked !== null;
  const clue = task.kind === 'read' ? describeGridPoint(task.target) : '';

  return <form className="ge-coordinate-round" onSubmit={event => {
    event.preventDefault();
    if (!selection || locked) return;
    const correct = sameGridCoordinate(selection, task.target);
    setChecked(correct);
    onCheck(correct);
  }}>
    {task.kind === 'read' ? <>
      <p className="ge-coordinate-prompt">Quan sát điểm A trên lưới rồi chọn cặp tọa độ của điểm đó.</p>
      <CoordinateGrid point={task.target} description={clue} guides/>
      <details className="ge-coordinate-clue">
        <summary>Đọc mô tả lưới</summary>
        <p>{clue}</p>
      </details>
      <fieldset className="ge-coordinate-options" disabled={locked}>
        <legend>Chọn một cặp theo thứ tự vĩ độ, kinh độ</legend>
        {task.options.map((point, index) => <label key={index}>
          <input type="radio" name={radioName} checked={optionIndex === index} onChange={() => setOptionIndex(index)}/>
          <span aria-hidden="true">{ANSWER_LABELS[index]}</span>
          <strong>{coordinateLabel(...point)}</strong>
        </label>)}
      </fieldset>
    </> : <>
      <p className="ge-coordinate-prompt">Đặt điểm A tại <strong>{targetLabel}</strong>.</p>
      <CoordinateGrid
        point={placed}
        description={placed ? `Điểm em đặt ${coordinateLabel(...placed)}.` : 'Lưới tọa độ đang chờ em đặt điểm A.'}
        guides
        onPick={locked ? undefined : point => setPlacement(snapToCoordinateGrid(...point))}
      />
      <p className="ge-visual-note">Chạm giao điểm trên lưới hoặc chọn vĩ độ và kinh độ bên dưới.</p>
      <fieldset className="ge-coordinate-selects" disabled={locked}>
        <label>Vĩ độ
          <select value={latitude ?? ''} onChange={event => setPlacement([
            longitude, event.target.value === '' ? null : Number(event.target.value),
          ])}>
            <option value="">Chọn vĩ độ</option>
            {LATITUDE_TICKS.map(tick => <option key={tick} value={tick}>{latitudeLabel(tick)}</option>)}
          </select>
        </label>
        <label>Kinh độ
          <select value={longitude ?? ''} onChange={event => setPlacement([
            event.target.value === '' ? null : Number(event.target.value), latitude,
          ])}>
            <option value="">Chọn kinh độ</option>
            {LONGITUDE_TICKS.map(tick => <option key={tick} value={tick}>
              {longitudeLabel(tick)}{Math.abs(tick) === 180 ? (tick < 0 ? ' (mép trái)' : ' (mép phải)') : ''}
            </option>)}
          </select>
        </label>
      </fieldset>
    </>}
    {locked && <div className={`ge-visual-feedback ${checked ? 'is-correct' : ''}`} role="status">
      <strong>{checked ? 'Đúng rồi!' : `Chưa khớp. Tọa độ cần tìm là ${targetLabel}.`}</strong>
      <p>{task.explanation}</p>
    </div>}
    <div className="ge-coordinate-actions">
      {!locked && <button type="submit" className="ge-button ge-button-primary" disabled={!selection}>
        <CheckCircle2 size={15}/>Kiểm tra
      </button>}
      {locked && <>
        {checked === false && <button type="button" className="ge-button ge-button-quiet" onClick={() => {
          setOptionIndex(null);
          setPlacement([null, null]);
          setChecked(null);
        }}><RotateCcw size={15}/>Thử lại lượt này</button>}
        <button type="button" className="ge-button ge-button-primary" onClick={onNext}>
          {isLast ? 'Xem kết quả' : 'Lượt tiếp'}<ArrowRight size={15}/>
        </button>
      </>}
    </div>
  </form>;
}

function CoordinatePractice() {
  const [step, setStep] = useState(0);
  const [firstChecks, setFirstChecks] = useState<boolean[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const count = COORDINATE_PRACTICE.length;
  const task = COORDINATE_PRACTICE[step];
  const correctCount = firstChecks.filter(Boolean).length;

  useEffect(() => {
    if (step > 0) title.current?.focus();
  }, [step]);

  return <div className="ge-coordinate-practice">
    <div className="ge-coordinate-practice-heading">
      <div>
        <span className="ge-visual-kicker">{task ? `LƯỢT ${step + 1}/${count}` : 'ĐÃ HOÀN THÀNH'}</span>
        <h3 ref={title} tabIndex={-1}>{task ? (task.kind === 'read' ? 'Đọc tọa độ' : 'Đặt điểm trên lưới') : 'Kết quả thực hành'}</h3>
      </div>
      <progress aria-label="Tiến độ thực hành tọa độ" max={count} value={firstChecks.length}/>
    </div>
    {task ? <CoordinateRound
      key={task.id}
      task={task}
      isLast={step === count - 1}
      onCheck={correct => setFirstChecks(previous => previous.length === step ? [...previous, correct] : previous)}
      onNext={() => setStep(previous => previous === step ? previous + 1 : previous)}
    /> : <div className="ge-coordinate-summary">
      <p>Em đã làm đủ {count} lượt và đúng ngay lần đầu {correctCount}/{count} lượt.</p>
      <button type="button" className="ge-button ge-button-quiet" onClick={() => {
        setFirstChecks([]);
        setStep(0);
        title.current?.focus();
      }}><RotateCcw size={15}/>Làm lại {count} lượt</button>
    </div>}
  </div>;
}

export function CoordinateVisual() {
  const [practicing, setPracticing] = useState(false);
  return <>
    <div className="ge-visual-choice" role="group" aria-label="Cách học tọa độ">
      <button type="button" aria-pressed={!practicing} onClick={() => setPracticing(false)}>Quan sát</button>
      <button type="button" aria-pressed={practicing} onClick={() => setPracticing(true)}>Thực hành {COORDINATE_PRACTICE.length} lượt</button>
    </div>
    <div hidden={practicing}><CoordinateObservation/></div>
    <div hidden={!practicing}><CoordinatePractice/></div>
  </>;
}
