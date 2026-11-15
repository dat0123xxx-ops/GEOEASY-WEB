import React,{useState} from 'react';
import {CLIMATE_SAMPLES,climateStatistics,formatNumber,populationDensity} from '../../../utils/visualLearning';
import {MathCheck,RangeControl,VisualMetrics} from './VisualControls';
import {LearningUpdate} from '../../../components/learning/LearningUpdate';

function LatitudeClimateStrip() {
  const x = (latitude: number) => 35 + (latitude + 90) * 490 / 180;
  const limits = [-90, -66.5, -23.5, 23.5, 66.5, 90];
  const labels = ['Lạnh', 'Ôn hoà', 'Nóng', 'Ôn hoà', 'Lạnh'];
  const boundaryLabels = ['90°N', '66,5°N', '23,5°N', '23,5°B', '66,5°B', '90°B'];
  return <figure className="ge-visual-plot ge-map-plot">
    <svg viewBox="0 0 560 105" role="img" aria-label="Đới nóng giữa hai chí tuyến khoảng 23,5 độ. Mỗi đới ôn hoà từ chí tuyến đến vòng cực khoảng 66,5 độ. Đới lạnh từ vòng cực đến cực.">
      {labels.map((label, index) => <g key={limits[index]}>
        <rect x={x(limits[index])} y="21" width={x(limits[index + 1]) - x(limits[index])} height="42"
          className={`ge-study-climate-band is-zone-${label === 'Nóng' ? 'hot' : label === 'Lạnh' ? 'cold' : 'mild'}`}/>
        <text x={(x(limits[index]) + x(limits[index + 1])) / 2} y="48" textAnchor="middle" className="ge-study-label">{label}</text>
      </g>)}
      {limits.map((limit, index) => <g key={limit}>
        <line x1={x(limit)} x2={x(limit)} y1="63" y2="72" className="ge-study-graticule"/>
        <text x={x(limit)} y="91" textAnchor="middle" className="ge-study-label">{boundaryLabels[index]}</text>
      </g>)}
    </svg>
    <p>Dải vĩ độ từ cực Nam đến cực Bắc. So sánh vĩ độ của điểm với chí tuyến và vòng cực để xác định đới.</p>
  </figure>;
}

export function ClimateVisual({practice=false}:{practice?:boolean}={}){
  const [sampleIndex,setSampleIndex]=useState(0),[month,setMonth]=useState(0),sample=CLIMATE_SAMPLES[sampleIndex],stats=climateStatistics(sample.temperature,sample.rainfall);
  const x=(index:number)=>68+index*39,yT=(value:number)=>224-value/40*180,yR=(value:number)=>224-value/400*180;
  const metrics=<VisualMetrics items={[{label:`Nóng nhất · tháng ${stats.hotMonths.join(', ')}`,value:`${stats.max} °C`},{label:`Lạnh nhất · tháng ${stats.coldMonths.join(', ')}`,value:`${stats.min} °C`},{label:'Biên độ nhiệt năm',value:`${stats.amplitude} °C`},{label:'Tổng lượng mưa năm',value:`${formatNumber(stats.totalRain,0)} mm`}]}/>;
  return <>
    <div className="ge-visual-toolbar"><div className="ge-visual-choice" role="group" aria-label="Mẫu biểu đồ khí hậu">{CLIMATE_SAMPLES.map((item,index)=><button type="button" key={item.name} aria-pressed={sampleIndex===index} onClick={()=>setSampleIndex(index)}>{item.name}</button>)}</div><label className="ge-visual-select">Tháng quan sát<select value={month} onChange={event=>setMonth(Number(event.target.value))}>{Array.from({length:12},(_,i)=><option key={i} value={i}>Tháng {i+1}</option>)}</select></label></div>
    <LearningUpdate updateKey={`${sampleIndex}:${month}`} className="ge-visual-plot"><svg viewBox="0 0 560 280" role="img" aria-label={`${sample.name}, số liệu giả định. Đường đỏ: nhiệt độ °C; cột xanh: lượng mưa mm. Tháng ${month+1}: ${sample.temperature[month]}°C, ${sample.rainfall[month]} mm.`}>
      <rect x={x(month)-19} y="44" width="38" height="180" className="ge-climate-month-band" aria-hidden="true"/>
      {[0,10,20,30,40].map(v=><g key={v}><line x1="48" x2="526" y1={yT(v)} y2={yT(v)} className="ge-svg-grid"/><text x="38" y={yT(v)+4} textAnchor="end" className="ge-svg-temperature">{v}</text><text x="534" y={yT(v)+4} className="ge-svg-rain">{v*10}</text></g>)}
      <text x="20" y="25" className="ge-svg-temperature">°C</text><text x="526" y="25" className="ge-svg-rain">mm</text>
      {sample.rainfall.map((value,i)=><rect key={i} x={x(i)-12} y={yR(value)} width="24" height={224-yR(value)} rx="3" className={`ge-rain-bar ${month===i?'is-selected':''}`}/>)}
      <polyline points={sample.temperature.map((value,i)=>`${x(i)},${yT(value)}`).join(' ')} className="ge-temperature-line"/>
      {sample.temperature.map((value,i)=><circle key={i} cx={x(i)} cy={yT(value)} r={month===i?6:3} className="ge-temperature-point"/>)}
      {sample.temperature.map((_,i)=><text key={i} x={x(i)} y="248" textAnchor="middle" className="ge-svg-label">{i+1}</text>)}<text x="280" y="271" textAnchor="middle" className="ge-svg-label">Tháng</text>
    </svg><div className="ge-chart-legend"><span><i className="ge-legend-temperature"/>Nhiệt độ (°C)</span><span><i className="ge-legend-rain"/>Lượng mưa (mm)</span></div></LearningUpdate>
    <div className="ge-selected-month" role="status" aria-atomic="true"><strong>Tháng {month+1}</strong><span>{formatNumber(sample.temperature[month])} °C</span><span>{formatNumber(sample.rainfall[month])} mm</span></div>
    {!practice&&metrics}
    <details className="ge-visual-table ge-reading-table"><summary>Xem bảng số liệu 12 tháng</summary><div><table><caption>{sample.name} · nhiệt độ trung bình tháng (°C), lượng mưa tháng (mm)</caption><thead><tr><th scope="col">Tháng</th><th scope="col">Nhiệt độ (°C)</th><th scope="col">Lượng mưa (mm)</th></tr></thead><tbody>{sample.temperature.map((v,i)=><tr key={i} aria-current={month===i?'true':undefined}><th scope="row">{i+1}</th><td>{v}</td><td>{sample.rainfall[i]}</td></tr>)}</tbody></table></div></details>
    <MathCheck key={sampleIndex} question="Biên độ nhiệt năm của mẫu đang chọn bằng bao nhiêu?" expected={stats.amplitude} unit="°C" explanation={`${stats.max} − ${stats.min} = ${stats.amplitude}°C. Tổng lượng mưa được tính bằng cách cộng lượng mưa của cả 12 tháng.`}/>
    {practice&&<>
      <MathCheck key={`rain-${sampleIndex}`} question="Tổng lượng mưa cả 12 tháng là bao nhiêu? Viết liền các chữ số." expected={stats.totalRain} unit="mm"
        explanation={`Cộng 12 giá trị ở cột lượng mưa. ${sample.name} có tổng lượng mưa ${formatNumber(stats.totalRain,0)} mm.`}/>
      <details key={`metrics-${sampleIndex}`} className="ge-visual-table"><summary>Đối chiếu kết quả của mẫu đang chọn</summary>
        {metrics}
        <p className="ge-visual-note">Trung bình các giá trị nhiệt độ tháng của mẫu: {formatNumber(stats.mean,1)} °C.</p>
      </details>
      <LatitudeClimateStrip/>
    </>}
  </>;
}

export function DensityVisual({showSettlementNote=true}:{showSettlementNote?:boolean}={}){
  const [populationA,setPopulationA]=useState(200000),[populationB,setPopulationB]=useState(200000),[areaA,setAreaA]=useState(100),[areaB,setAreaB]=useState(200);
  const densityA=populationDensity(populationA,areaA),densityB=populationDensity(populationB,areaB),max=Math.max(densityA,densityB,1);
  return <>
    <div className="ge-density-controls">{[{name:'A',population:populationA,area:areaA,onPopulation:setPopulationA,onArea:setAreaA},{name:'B',population:populationB,area:areaB,onPopulation:setPopulationB,onArea:setAreaB}].map(item=><fieldset key={item.name}><legend>Địa bàn {item.name}</legend><RangeControl label={`Số dân ${item.name}`} value={item.population} min={50000} max={1000000} step={50000} unit="người" onChange={item.onPopulation}/><RangeControl label={`Diện tích ${item.name}`} value={item.area} min={50} max={1000} step={50} unit="km²" onChange={item.onArea}/></fieldset>)}</div>
    <LearningUpdate updateKey={`${populationA}:${areaA}:${populationB}:${areaB}`} className="ge-density-bars" role="img" aria-label={`Mật độ A: ${formatNumber(densityA)} người/km²; mật độ B: ${formatNumber(densityB)} người/km².`}>{[{name:'A',value:densityA},{name:'B',value:densityB}].map(item=><div key={item.name}><span>{item.name}</span><div className="ge-density-track"><div style={{width:`${item.value/max*100}%`}}/></div><strong>{formatNumber(item.value)} <small>người/km²</small></strong></div>)}</LearningUpdate>
    <div className="ge-visual-formula"><strong>Mật độ = Số dân ÷ Diện tích</strong><p>A: {formatNumber(populationA,0)} ÷ {formatNumber(areaA,0)} = {formatNumber(densityA,2)} người/km²</p><p>B: {formatNumber(populationB,0)} ÷ {formatNumber(areaB,0)} = {formatNumber(densityB,2)} người/km²</p></div>
    <p className="ge-visual-note">{showSettlementNote
      ? 'Để nhận biết loại hình quần cư, em cần đọc thêm hoạt động kinh tế, chức năng và cách tổ chức không gian của nơi đó.'
      : 'Khi hai nơi có cùng số dân, nơi có diện tích nhỏ hơn sẽ có mật độ cao hơn.'}</p>
    <MathCheck key={`${populationA}-${areaA}`} question="Tính mật độ dân số của A; làm tròn đến hai chữ số thập phân nếu cần." expected={Math.round(densityA*100)/100} unit="người/km²" explanation={`${formatNumber(populationA,0)} người ÷ ${formatNumber(areaA,0)} km² = ${formatNumber(densityA,2)} người/km².`}/>
  </>;
}
