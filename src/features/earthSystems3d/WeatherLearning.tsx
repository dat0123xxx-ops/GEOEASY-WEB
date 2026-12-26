import React, { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Wind } from 'lucide-react';
import { EarthSceneState, WeatherState, WeatherView } from '../../types/earthSystems';
import { FORMATION_STAGES, getMonsoonRegion, getWeatherFeatures, getWeatherTopic, hemisphereName, MONSOON_REGIONS, WEATHER_COLORS, WEATHER_TOPICS } from '../../content/atmosphere';
import { pressureRotation, seasonLabel, weatherStage } from '../../utils/atmosphere';
import './weather.css';
import {useAnimationClock} from '../modelMotion/useAnimationClock';

type Change = React.Dispatch<React.SetStateAction<EarthSceneState>>;

export function WeatherControls({ state, onChange }: { state: EarthSceneState; onChange: Change }) {
  const weather = state.weather;
  const regionId = useId();
  const patch = (values: Partial<WeatherState>) => onChange(previous => ({ ...previous, weather: { ...previous.weather, ...values } }));
  const chooseView = (view: WeatherView) => {
    if (view === weather.view) return;
    onChange(previous => ({ ...previous, progress: 0, weather: { ...previous.weather, view, feature: '' } }));
  };
  return <div className="ge-weather-controls">
    <div className="ge-weather-tabs" role="group" aria-label="Các nội dung khí áp và gió">
      {WEATHER_TOPICS.map((topic, index) => <button type="button" key={topic.id} aria-pressed={weather.view === topic.id} onClick={() => chooseView(topic.id)}>
        <span>0{index + 1}</span><strong>{topic.name}</strong><small>{topic.short}</small>
      </button>)}
    </div>
    {weather.view === 'formation' && <div className="ge-weather-options" role="group" aria-label="Cột khí cần quan sát">
      <span>Nhấn mạnh</span>
      <button type="button" aria-pressed={weather.thermal === 'warm'} onClick={() => patch({ thermal: 'warm', feature: 'warm-column' })}>Cột ấm · áp thấp nhiệt</button>
      <button type="button" aria-pressed={weather.thermal === 'cold'} onClick={() => patch({ thermal: 'cold', feature: 'cold-column' })}>Cột lạnh · áp cao nhiệt</button>
    </div>}
    {weather.view === 'circulation' && <>
      <div className="ge-weather-options" role="group" aria-label="Chọn tâm khí áp">
        <button type="button" aria-pressed={weather.pressure === 'low'} onClick={() => patch({ pressure: 'low' })}>L · Áp thấp</button>
        <button type="button" aria-pressed={weather.pressure === 'high'} onClick={() => patch({ pressure: 'high' })}>H · Áp cao</button>
      </div>
      <div className="ge-weather-options" role="group" aria-label="Bán cầu quan sát">
        {(['north', 'south', 'equator'] as const).map(value => <button type="button" key={value} aria-pressed={weather.hemisphere === value} onClick={() => patch({ hemisphere: value })}>{hemisphereName(value)}</button>)}
      </div>
    </>}
    {weather.view === 'monsoon' && <label className="ge-weather-region" htmlFor={regionId}>
      Khu vực gió mùa
      <select id={regionId} value={weather.region} onChange={event => patch({ region: event.target.value as WeatherState['region'], feature: '' })}>
        {MONSOON_REGIONS.map(region => <option value={region.id} key={region.id}>{region.name}</option>)}
      </select>
    </label>}
  </div>;
}

const PLAY_NAMES: Record<WeatherView, string> = { formation: 'Phát quá trình', circulation: 'Chạy dòng gió', belts: 'Phát chuyển mùa', monsoon: 'Chạy dòng gió' };
const PLAY_NOTES: Record<WeatherView, string> = {
  formation: 'Thời gian và các chấm khí được rút gọn để giải thích sự phân bố lại không khí.',
  circulation: 'Theo vệt sáng để xem gió đi vào tâm áp thấp hay tỏa ra từ tâm áp cao. Thử đổi bán cầu.',
  belts: 'Các vòng dịch chuyển với mức quy ước. Chọn tháng 1 và tháng 7 để đối chiếu.',
  monsoon: 'Vệt sáng đi theo chiều gió. Kéo thanh mùa để so sánh tháng 1 với tháng 7. Tốc độ chỉ để minh họa.',
};

export function WeatherPlayback({ previewWind, state, onChange, reducedMotion,playing:controlled,onPlayingChange,viewport,enabled=true,onRunningChange }: { previewWind?:(p:number)=>void;state: EarthSceneState; onChange: Change; reducedMotion: boolean;playing?:boolean;onPlayingChange?:(value:boolean)=>void;viewport?:React.RefObject<HTMLElement|null>;enabled?:boolean;onRunningChange?:(value:boolean)=>void }) {
  const weather = state.weather;
  const [localPlaying,setLocalPlaying]=useState(()=>!reducedMotion),playing=controlled??localPlaying,setPlaying=onPlayingChange??setLocalPlaying,elapsed=useRef(0);
  const settings=JSON.stringify([weather.view,weather.pressure,weather.hemisphere,weather.region,weather.thermal]),previousSettings=useRef(settings);
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const isSeason = weather.view === 'belts' || weather.view === 'monsoon';
  const loop = weather.view === 'circulation' || weather.view === 'monsoon';
  const phase = weather.view === 'belts' ? weather.season : state.progress;
  const stage = weatherStage(state.progress);
  const resumeAtEnd=useRef(phase>=1);

  const reveal = () => root.current?.closest('.ge-earth-view-column')?.querySelector('.ge-earth-view-frame')?.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' });

  useEffect(()=>{if(previousSettings.current!==settings){setPlaying(false);previousSettings.current=settings;}},[settings]);
  useEffect(()=>{if(reducedMotion)setPlaying(false);},[reducedMotion]);
  useEffect(()=>{if(phase<1)resumeAtEnd.current=false;else if(!loop){if(resumeAtEnd.current&&playing&&!reducedMotion)onChange(previous=>weather.view==='belts'?{...previous,weather:{...previous.weather,season:0}}:{...previous,progress:0});else setPlaying(false);}},[loop,phase]);
  // Interpolate the wind without re-rendering the whole lesson at display frequency.
  // The vector renderer and session store only receive the regular checkpoints.
  const {running}=useAnimationClock({playing,reducedMotion,enabled,target:viewport??root,onFrame:seconds=>{
    elapsed.current+=seconds;
    if(elapsed.current<.1){
      if(loop)previewWind?.((state.progress+elapsed.current*.13)%1);
      return;
    }
    const delta=elapsed.current;elapsed.current=0;
    onChange(previous=>{
      if(previous.weather.view==='belts')return {...previous,weather:{...previous.weather,season:Math.min(1,previous.weather.season+delta*.1)}};
      const next=previous.progress+delta*(loop?.13:.1);
      return {...previous,progress:loop?next%1:Math.min(1,next)};
    });
  }});
  useEffect(()=>{elapsed.current=0;},[settings,phase]);
  useEffect(()=>{onRunningChange?.(running);},[running,onRunningChange]);

  const play = () => {
    if(!enabled)return;
    if (playing) {
      setPlaying(false);
      return;
    }
    if (!loop && phase >= 1) {
      onChange(previous => weather.view === 'belts'
        ? { ...previous, weather: { ...previous.weather, season: 0 } }
        : { ...previous, progress: 0 });
    }
    setPlaying(true);
    reveal();
  };
  const progress = (value: number, show = false) => {
    setPlaying(false);
    onChange(previous => ({ ...previous, progress: value }));
    if (show) reveal();
  };
  const season = (value: number, show = false) => {
    if (weather.view === 'belts') setPlaying(false);
    onChange(previous => ({ ...previous, weather: { ...previous.weather, season: value } }));
    if (show) reveal();
  };
  const reset = () => {
    setPlaying(false);
    onChange(previous => ({ ...previous, progress: 0, weather: { ...previous.weather, season: 0, centerShift: 0 } }));
    reveal();
  };

  return <section ref={root} className="ge-weather-playback" aria-label="Điều khiển khí áp và gió">
    <div className="ge-weather-playbar">
      <button type="button" className="ge-button ge-button-primary" disabled={reducedMotion||!enabled} aria-pressed={playing&&enabled&&!reducedMotion} onClick={play}>
        {playing ? <Pause size={15}/> : <Play size={15}/>}<span>{playing ? 'Tạm dừng' : 'Phát tiếp'}</span>
      </button>
      <button type="button" aria-label="Đặt lại diễn biến khí áp" onClick={reset}><RotateCcw size={16}/></button>
    </div>
    {weather.view === 'formation' && <>
      <label htmlFor={id}>Tua quá trình <output>Giai đoạn {stage + 1}/4</output></label>
      <input id={id} type="range" min="0" max="100" value={Math.round(state.progress * 100)} onChange={event => progress(Number(event.target.value) / 100)}/>
      <div className="ge-weather-steps" role="group" aria-label="Các giai đoạn hình thành khí áp">
        {FORMATION_STAGES.map((item, index) => <button type="button" key={item.name} aria-current={stage === index ? 'step' : undefined} onClick={() => progress(index / 3, true)}><span>{index + 1}</span>{item.name}</button>)}
      </div>
    </>}
    {isSeason && <>
      <div className="ge-weather-seasons" role="group" aria-label="Hai sơ đồ mùa">
        <button type="button" aria-pressed={weather.season < .1} onClick={() => season(0, true)}>Tháng 1</button>
        <button type="button" aria-pressed={weather.season > .9} onClick={() => season(1, true)}>Tháng 7</button>
      </div>
      <label htmlFor={id}>Chuyển giữa hai sơ đồ <output>{seasonLabel(weather.season)}</output></label>
      <input id={id} type="range" min="0" max="100" value={Math.round(weather.season * 100)} onChange={event => season(Number(event.target.value) / 100)}/>
    </>}
    {weather.view === 'circulation' && <>
      <label htmlFor={id}>Thử dịch vị trí tâm áp <output>{weather.centerShift < -.1 ? 'Sang trái' : weather.centerShift > .1 ? 'Sang phải' : 'Ở giữa'}</output></label>
      <input id={id} type="range" min="-100" max="100" value={Math.round(weather.centerShift * 100)} onChange={event => {
        const centerShift = Number(event.target.value) / 100;
        onChange(previous => ({ ...previous, weather: { ...previous.weather, centerShift } }));
      }}/>
    </>}
    <p>{reducedMotion && 'Đang giảm chuyển động. Em có thể dùng thanh tua và các nút chọn. '}{PLAY_NOTES[weather.view]}</p>
  </section>;
}

function MonsoonComparison({ weather }: { weather: WeatherState }) {
  const region = getMonsoonRegion(weather.region)!;
  const australia = weather.region === 'australia';
  return <div className="ge-weather-monsoon">
    <h4>{region.name}</h4>
    <div className={'ge-weather-season-card' + (weather.season <= .5 ? ' is-current' : '')}>
      <span>THÁNG 1{australia && ' · MÙA HẠ NAM BÁN CẦU'}</span><strong>{region.january.wind}</strong><p>{region.january.text}</p>
    </div>
    <div className={'ge-weather-season-card is-july' + (weather.season >= .5 ? ' is-current' : '')}>
      <span>THÁNG 7{australia && ' · MÙA ĐÔNG NAM BÁN CẦU'}</span><strong>{region.july.wind}</strong><p>{region.july.text}</p>
    </div>
    <p className="ge-weather-note">{region.note}</p>
  </div>;
}

export function WeatherInspector({ state, onSelect }: { state: EarthSceneState; onSelect: (id: string) => void }) {
  const weather = state.weather;
  const topic = getWeatherTopic(weather.view)!;
  const features = getWeatherFeatures(weather.view);
  const selected = features.find(item => item.id === weather.feature);
  const stage = weatherStage(state.progress);
  const rotation = pressureRotation(weather.pressure, weather.hemisphere);
  const low = weather.pressure === 'low';
  return <>
    <div className="ge-weather-explanation"><span className="ge-eyebrow"><Wind size={13}/>KHÔNG KHÍ ĐANG VẬN ĐỘNG</span><h3>{topic.name}</h3><p>{topic.summary}</p></div>
    {weather.view === 'formation' && <div className="ge-weather-status" role="status"><span>GIAI ĐOẠN {stage + 1}/4</span><h4>{FORMATION_STAGES[stage].name}</h4><p>{FORMATION_STAGES[stage].text}</p></div>}
    {weather.view === 'circulation' && <div className="ge-weather-status" role="status">
      <span>{hemisphereName(weather.hemisphere)} · {low ? 'ÁP THẤP' : 'ÁP CAO'}</span>
      <h4>{rotation === 0 ? 'Dòng khí hướng vào hoặc ra' : rotation > 0 ? 'Ngược chiều kim đồng hồ' : 'Cùng chiều kim đồng hồ'}</h4>
      <p>{rotation === 0 ? 'Thành phần Coriolis gây lệch ngang bằng 0 tại Xích đạo. Mũi tên hướng theo chênh lệch khí áp trong cảnh.' : ('Gần mặt đất, dòng khí ' + (low ? 'xoáy vào và hội tụ.' : 'xoáy ra và phân kỳ.') + ' Khôi phục góc nhìn ban đầu để đọc chiều từ trên xuống.')}</p>
    </div>}
    {weather.view === 'belts' && <div className="ge-weather-status" role="status">
      <span>{seasonLabel(weather.season)} · SƠ ĐỒ QUY ƯỚC</span>
      <h4>{weather.season < .1 ? 'Các đai lệch về phía Nam' : weather.season > .9 ? 'Các đai lệch về phía Bắc' : 'So sánh sự dịch chuyển'}</h4>
      <p>Dải hội tụ thường dịch về phía bán cầu đang có mùa hạ, rõ hơn trên đất liền. Chọn H hoặc L để đọc tên đai.</p>
    </div>}
    {weather.view === 'monsoon' && <MonsoonComparison weather={weather}/>}
    <div className="ge-weather-features">
      <h4>Chọn ký hiệu trên hình hoặc chú giải</h4>
      <div role="group" aria-label="Chú giải khí áp và gió">
        {features.map((item, index) => <button type="button" key={item.id} aria-pressed={weather.feature === item.id} onClick={() => onSelect(item.id)}><span>{index + 1}</span>{item.name}</button>)}
      </div>
      {selected && <p className="ge-weather-feature-detail" role="status"><strong>{selected.name}. </strong>{selected.detail}</p>}
    </div>
    <div className="ge-weather-key" aria-label="Ký hiệu quy ước">
      <span><i style={{ background: WEATHER_COLORS.high }}/>H · áp cao</span><span><i style={{ background: WEATHER_COLORS.low }}/>L · áp thấp</span>
      {weather.view === 'monsoon' && <><span><i style={{ background: WEATHER_COLORS.january }}/>Gió tháng 1</span><span><i style={{ background: WEATHER_COLORS.july }}/>Gió tháng 7</span><span><i style={{ background: WEATHER_COLORS.itcz }}/>Dải hội tụ</span></>}
    </div>
    <p className="ge-weather-note">{topic.remember}</p>
  </>;
}
