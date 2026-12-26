import React,{useId} from 'react';
import {FLOW_CELLS,OUTLETS,basinArea,waterNumber as fmt,type BasinId,type WaterStep} from './waterModel';

export function WaterMap({basin,raining=false,flowing=false}:{basin:BasinId;raining?:boolean;flowing?:boolean}){
 const marker=useId().replace(/:/g,'');
 return <svg className="ge-water-map" viewBox="0 0 720 740" role="img" aria-label={`Hai lưu vực trên bản đồ giả định; đang xét lưu vực ${basin==='west'?'tây':'đông'}, diện tích ${fmt(basinArea(basin))} mét vuông; nước chảy về hai cửa ra phía nam.`}>
  <defs><marker id={marker} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#083f73"/></marker></defs>
  {FLOW_CELLS.map(c=>{const selected=c.outlet===OUTLETS[basin==='west'?0:1];return <g key={c.id}><rect x={60+c.x-50} y={650-c.y-50} width="100" height="100" fill={selected?'#c5d9cf':'#e5e2d5'} stroke="#8c9489"/><text x={60+c.x} y={650-c.y-20} textAnchor="middle" fontSize="14" fill="#20271f">{fmt(c.height)} m</text></g>;})}
  {[150,450].map(x=><path key={x} d={`M${60+x} 50V650`} fill="none" stroke="#083f73" strokeWidth="4"/>)}
  {FLOW_CELLS.filter(c=>c.outlet===OUTLETS[basin==='west'?0:1]).map(c=>{const next=c.next===null?{x:c.x,y:0}:FLOW_CELLS[c.next];return <path key={c.id} d={`M${60+c.x} ${650-c.y}L${60+c.x+(next.x-c.x)*.8} ${650-c.y-(next.y-c.y)*.8}`} fill="none" stroke="#083f73" strokeWidth="2.5" markerEnd={`url(#${marker})`}/>;})}
  {raining&&FLOW_CELLS.filter(c=>c.outlet===OUTLETS[basin==='west'?0:1]).map(c=>
   <path key={'rain'+c.id} className="ge-flow-rain" d={`M${60+c.x-38} ${650-c.y-35}v26m8 -24v26m8 -30v25`} stroke="#0873ad" strokeWidth="2" strokeDasharray="4 4" style={{animationDelay:(-c.id*.07)+'s'}}/>)}
  {flowing&&<path className="ge-flow-trace" d={`M${basin==='west'?210:510} 50V650`} stroke="#32eeff" pathLength="100" strokeWidth="3" strokeDasharray="6 19"/>}
  <path d="M360 50V650"  stroke="#20271f" strokeWidth="3" strokeDasharray="10 8"/><text x="370" y="28" fontSize="16" fill="currentColor">Đường phân thủy X = 300 m</text>
  <text x="65" y="28" fontSize="16" fill="currentColor">Bắc ↑ · Y tăng</text><text x="620" y="700" fontSize="16" fill="currentColor">Đông →</text>
  <text x="210" y="677" textAnchor="middle" fontSize="16" fill="currentColor">Cửa ra tây</text><text x="510" y="677" textAnchor="middle" fontSize="16" fill="currentColor">Cửa ra đông</text>
  <text x="60" y="715" fontSize="16" fill="currentColor">Mỗi ô 100 × 100 m · mặt bằng 600 × 600 m</text>
 </svg>;
}
export function WaterBudget({step}:{step:WaterStep}){
 const values=[['Đã thấm',step.infiltration,'#9cb59b'],['Còn trữ mặt',step.stored,'#d4b86c'],['Đã ra',step.outflow,'#8eafc2']] as const;
 let x=0;
 return <><svg className="ge-water-budget" viewBox="0 0 600 52" role="img" aria-label={`Mưa ${fmt(step.rain)} mét khối bằng đã thấm ${fmt(step.infiltration)}, còn trữ mặt ${fmt(step.stored)} và đã ra ${fmt(step.outflow)} mét khối.`}>{step.rain>0?values.map(([label,n,color])=>{const width=n/step.rain*598,start=x;x+=width;return <rect key={label} x={1+start} y="1" width={width} height="50" fill={color} stroke="#263228"/>;}):<text x="10" y="34" fontSize="18" fill="currentColor">Chưa có mưa mới đi vào hộp</text>}</svg><p className="ge-terrain-note">Đã thấm (xanh lá) {fmt(step.infiltration)} m³ + còn trữ mặt (vàng) {fmt(step.stored)} m³ + đã ra (xanh lam) {fmt(step.outflow)} m³ = mưa tích luỹ {fmt(step.rain)} m³. Các phần có nhãn số, không chỉ dựa vào màu.</p></>;
}
