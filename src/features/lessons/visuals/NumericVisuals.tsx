import React,{useState} from 'react';
import {CLIMATE_SAMPLES,climateStatistics,coordinateLabel,coordinatePoint,COORDINATE_PLOT,formatNumber,hemisphereLabel,pointCoordinate,populationDensity} from '../../../utils/visualLearning';
import {MathCheck,RangeControl,VisualMetrics} from './VisualControls';

export function CoordinateVisual(){
  const [longitude,setLongitude]=useState(105),[latitude,setLatitude]=useState(20),point=coordinatePoint(longitude,latitude),p=COORDINATE_PLOT;
  return <>
    <div className="ge-coordinate-layout"><div className="ge-visual-plot"><svg viewBox="0 0 560 300" role="img" aria-label={`Lưới tọa độ minh họa. Điểm A: ${coordinateLabel(longitude,latitude)}. ${hemisphereLabel(longitude,latitude)}`} onClick={event=>{const rect=event.currentTarget.getBoundingClientRect();const position=pointCoordinate((event.clientX-rect.left)/rect.width*560,(event.clientY-rect.top)/rect.height*300);setLongitude(position.longitude);setLatitude(position.latitude);}}>
      <rect x={p.left} y={p.top} width={p.right-p.left} height={p.bottom-p.top} rx="8" className="ge-svg-surface"/>
      {[-180,-120,-60,0,60,120,180].map(lon=><g key={lon}><line x1={coordinatePoint(lon,0).x} x2={coordinatePoint(lon,0).x} y1={p.top} y2={p.bottom} className={lon===0?'ge-svg-reference':'ge-svg-grid'}/><text x={coordinatePoint(lon,0).x} y="277" textAnchor="middle" className="ge-svg-label">{Math.abs(lon)}°{lon===0?'':lon>0?'Đ':'T'}</text></g>)}
      {[-90,-60,-30,0,30,60,90].map(lat=><g key={lat}><line x1={p.left} x2={p.right} y1={coordinatePoint(0,lat).y} y2={coordinatePoint(0,lat).y} className={lat===0?'ge-svg-equator':'ge-svg-grid'}/><text x="40" y={coordinatePoint(0,lat).y+4} textAnchor="end" className="ge-svg-label">{Math.abs(lat)}°{lat===0?'':lat>0?'B':'N'}</text></g>)}
      <text x="288" y="23" className="ge-svg-caption">Kinh tuyến gốc</text><text x="400" y="137" className="ge-svg-caption">Xích đạo</text>
      {Math.abs(latitude)!==90&&<><line x1={point.x} x2={point.x} y1={point.y} y2={p.bottom} className="ge-svg-guide"/><line x1={p.left} x2={point.x} y1={point.y} y2={point.y} className="ge-svg-guide"/></>}
      <circle cx={point.x} cy={point.y} r="11" className="ge-svg-point-halo"/><circle cx={point.x} cy={point.y} r="5" className="ge-svg-point"/><text x={Math.min(point.x+15,520)} y={Math.max(point.y-12,20)} className="ge-svg-point-label">A</text>
    </svg><p>Lưới phẳng giúp đọc tọa độ, không dùng để so sánh độ dài các đường trên mặt cầu.</p></div>
    <div className="ge-visual-controls"><div className="ge-coordinate-readout" role="status"><span>ĐIỂM A · KINH ĐỘ, VĨ ĐỘ</span><strong>{coordinateLabel(longitude,latitude)}</strong><p>{hemisphereLabel(longitude,latitude)}</p></div><RangeControl label="Kinh độ (−: Tây, +: Đông)" min={-180} max={180} value={longitude} onChange={setLongitude} unit="°" disabled={Math.abs(latitude)===90}/><RangeControl label="Vĩ độ (−: Nam, +: Bắc)" min={-90} max={90} value={latitude} onChange={setLatitude} unit="°"/><div className="ge-visual-presets"><button type="button" onClick={()=>{setLongitude(-30);setLatitude(-15);}}>30°T, 15°N</button><button type="button" onClick={()=>{setLongitude(0);setLatitude(0);}}>0°, 0°</button></div><p className="ge-visual-note">Kéo thanh trượt hoặc chạm lưới. B = Bắc; N = Nam; Đ = Đông; T = Tây.</p></div></div>
  </>;
}

export function ClimateVisual(){
  const [sampleIndex,setSampleIndex]=useState(0),[month,setMonth]=useState(0),sample=CLIMATE_SAMPLES[sampleIndex],stats=climateStatistics(sample.temperature,sample.rainfall);
  const x=(index:number)=>68+index*39,yT=(value:number)=>224-value/40*180,yR=(value:number)=>224-value/400*180;
  return <>
    <div className="ge-visual-toolbar"><div className="ge-visual-choice" role="group" aria-label="Mẫu biểu đồ khí hậu">{CLIMATE_SAMPLES.map((item,index)=><button type="button" key={item.name} aria-pressed={sampleIndex===index} onClick={()=>setSampleIndex(index)}>{item.name}</button>)}</div><label className="ge-visual-select">Tháng quan sát<select value={month} onChange={event=>setMonth(Number(event.target.value))}>{Array.from({length:12},(_,i)=><option key={i} value={i}>Tháng {i+1}</option>)}</select></label></div>
    <div className="ge-visual-plot"><svg viewBox="0 0 560 280" role="img" aria-label={`${sample.name}, số liệu giả định. Đường đỏ: nhiệt độ °C; cột xanh: lượng mưa mm. Tháng ${month+1}: ${sample.temperature[month]}°C, ${sample.rainfall[month]} mm.`}>
      {[0,10,20,30,40].map(v=><g key={v}><line x1="48" x2="526" y1={yT(v)} y2={yT(v)} className="ge-svg-grid"/><text x="38" y={yT(v)+4} textAnchor="end" className="ge-svg-temperature">{v}</text><text x="534" y={yT(v)+4} className="ge-svg-rain">{v*10}</text></g>)}
      <text x="20" y="25" className="ge-svg-temperature">°C</text><text x="526" y="25" className="ge-svg-rain">mm</text>
      {sample.rainfall.map((value,i)=><rect key={i} x={x(i)-12} y={yR(value)} width="24" height={224-yR(value)} rx="3" className={`ge-rain-bar ${month===i?'is-selected':''}`}/>)}
      <polyline points={sample.temperature.map((value,i)=>`${x(i)},${yT(value)}`).join(' ')} className="ge-temperature-line"/>
      {sample.temperature.map((value,i)=><circle key={i} cx={x(i)} cy={yT(value)} r={month===i?6:3} className="ge-temperature-point"/>)}
      {sample.temperature.map((_,i)=><text key={i} x={x(i)} y="248" textAnchor="middle" className="ge-svg-label">{i+1}</text>)}<text x="280" y="271" textAnchor="middle" className="ge-svg-label">Tháng</text>
    </svg><div className="ge-chart-legend"><span><i className="ge-legend-temperature"/>Nhiệt độ (°C)</span><span><i className="ge-legend-rain"/>Lượng mưa (mm)</span></div></div>
    <div className="ge-selected-month"><strong>Tháng {month+1}</strong><span>{formatNumber(sample.temperature[month])} °C</span><span>{formatNumber(sample.rainfall[month])} mm</span></div>
    <VisualMetrics items={[{label:`Nóng nhất · tháng ${stats.hotMonths.join(', ')}`,value:`${stats.max} °C`},{label:`Lạnh nhất · tháng ${stats.coldMonths.join(', ')}`,value:`${stats.min} °C`},{label:'Biên độ nhiệt năm',value:`${stats.amplitude} °C`},{label:'Tổng lượng mưa năm',value:`${formatNumber(stats.totalRain,0)} mm`}]}/>
    <details className="ge-visual-table"><summary>Xem bảng số liệu 12 tháng</summary><div><table><caption>{sample.name} · nhiệt độ trung bình tháng (°C), lượng mưa tháng (mm)</caption><thead><tr><th scope="col">Tháng</th><th scope="col">Nhiệt độ (°C)</th><th scope="col">Lượng mưa (mm)</th></tr></thead><tbody>{sample.temperature.map((v,i)=><tr key={i}><th scope="row">{i+1}</th><td>{v}</td><td>{sample.rainfall[i]}</td></tr>)}</tbody></table></div></details>
    <MathCheck key={sampleIndex} question="Biên độ nhiệt năm của mẫu đang chọn bằng bao nhiêu?" expected={stats.amplitude} unit="°C" explanation={`${stats.max} − ${stats.min} = ${stats.amplitude}°C. Tổng lượng mưa được tính bằng cách cộng lượng mưa của cả 12 tháng.`}/>
  </>;
}

export function DensityVisual(){
  const [populationA,setPopulationA]=useState(200000),[populationB,setPopulationB]=useState(200000),[areaA,setAreaA]=useState(100),[areaB,setAreaB]=useState(200);
  const densityA=populationDensity(populationA,areaA),densityB=populationDensity(populationB,areaB),max=Math.max(densityA,densityB,1);
  return <>
    <div className="ge-density-controls">{[{name:'A',population:populationA,area:areaA,onPopulation:setPopulationA,onArea:setAreaA},{name:'B',population:populationB,area:areaB,onPopulation:setPopulationB,onArea:setAreaB}].map(item=><fieldset key={item.name}><legend>Địa bàn {item.name}</legend><RangeControl label={`Số dân ${item.name}`} value={item.population} min={50000} max={1000000} step={50000} unit="người" onChange={item.onPopulation}/><RangeControl label={`Diện tích ${item.name}`} value={item.area} min={50} max={1000} step={50} unit="km²" onChange={item.onArea}/></fieldset>)}</div>
    <div className="ge-density-bars" role="img" aria-label={`Mật độ A: ${formatNumber(densityA)} người/km²; mật độ B: ${formatNumber(densityB)} người/km².`}>{[{name:'A',value:densityA},{name:'B',value:densityB}].map(item=><div key={item.name}><span>{item.name}</span><div className="ge-density-track"><div style={{width:`${item.value/max*100}%`}}/></div><strong>{formatNumber(item.value)} <small>người/km²</small></strong></div>)}</div>
    <div className="ge-visual-formula"><strong>Mật độ = Số dân ÷ Diện tích</strong><p>A: {formatNumber(populationA,0)} ÷ {formatNumber(areaA,0)} = {formatNumber(densityA,2)} người/km²</p><p>B: {formatNumber(populationB,0)} ÷ {formatNumber(areaB,0)} = {formatNumber(densityB,2)} người/km²</p></div>
    <p className="ge-visual-note">Để nhận biết loại hình quần cư, em cần đọc thêm hoạt động kinh tế, chức năng và cách tổ chức không gian của nơi đó.</p>
    <MathCheck key={`${populationA}-${areaA}`} question="Tính mật độ dân số của A; làm tròn đến hai chữ số thập phân nếu cần." expected={Math.round(densityA*100)/100} unit="người/km²" explanation={`${formatNumber(populationA,0)} người ÷ ${formatNumber(areaA,0)} km² = ${formatNumber(densityA,2)} người/km².`}/>
  </>;
}
