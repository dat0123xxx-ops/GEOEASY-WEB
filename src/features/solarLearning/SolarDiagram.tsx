import React,{useId} from 'react';
import {solarState,type SolarConfig} from './solarGeometry';

export function SolarDiagram({config}:{config:SolarConfig}){
 const id=useId(),s=solarState(config),delta=s.declinationDeg*Math.PI/180;
 const x=180+68*s.diagramPoint.x,y=130-68*s.diagramPoint.y;
 return <svg viewBox="0 0 420 260" role="img" aria-labelledby={`${id}-title ${id}-desc`} className="ge-solar-diagram">
  <title id={`${id}-title`}>Sơ đồ chiếu sáng Trái Đất và điểm A</title>
  <desc id={`${id}-desc`}>Mặt Trời ở bên phải. Phần sáng ở phía Mặt Trời. Điểm A đang {s.illumination==='day'?'ở ban ngày':s.illumination==='night'?'ở ban đêm':'sát đường phân chia sáng tối'}. Đây là phép chiếu giản lược, dùng cùng dữ kiện với bảng.</desc>
  <defs><clipPath id={`${id}-clip`}><circle cx="180" cy="130" r="68"/></clipPath></defs>
  <circle cx="180" cy="130" r="68" fill="#303735" stroke="currentColor"/>
  <rect x="180" y="62" width="68" height="136" fill="#eee6c8" clipPath={`url(#${id}-clip)`}/>
  <ellipse cx="180" cy="130" rx="68" ry="23" fill="none" stroke="#87988c" strokeDasharray="4 4"/>
  <path d={`M${180-90*Math.sin(delta)},${130+90*Math.cos(delta)}L${180+90*Math.sin(delta)},${130-90*Math.cos(delta)}`} stroke="#77a591" strokeWidth="3"/>
  <text x={180+96*Math.sin(delta)} y={130-96*Math.cos(delta)} textAnchor="middle" fill="currentColor">Bắc</text>
  <circle cx="345" cy="130" r="22" fill="#d4b86c" stroke="currentColor"/>
  <text x="345" y="178" textAnchor="middle" fill="currentColor">Mặt Trời</text>
  {[100,130,160].map(v=><path key={v} d={`M310 ${v}H265m7 -4l-7 4 7 4`} stroke="#a48b45" fill="none"/>) }
  {[100,130,160].map((v,i)=><path key={'ray'+v} d={`M314 ${v}H263`} pathLength="100" stroke="#f4b53b" strokeLinecap="round" strokeDasharray="21 29" strokeDashoffset={-config.solarHour/12*100-i*13} strokeWidth="2.8" fill="none"/>)}
  <circle cx={x} cy={y} r="6" fill="#6bc7bd" stroke="#172b28" strokeWidth="2"/>
  <path d={`M${x} ${y}L49 47`} fill="none" stroke="#77a591"/>
  <rect x="32" y="28" width="34" height="32" fill="var(--color-surface)" stroke="currentColor"/>
  <text x="49" y="49" textAnchor="middle" fill="currentColor" fontWeight="700">A</text>
  <text x="180" y="238" textAnchor="middle" fill="currentColor" fontSize="13">Mặt cắt chiếu sáng · không theo tỉ lệ</text>
 </svg>;
}
