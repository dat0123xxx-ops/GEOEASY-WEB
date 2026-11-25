import React from 'react';
import {orographicRun,cloudLabel,rainLabel,type OrographicConfig} from './orographicModel';
export function OrographicDiagram({config,step}:{config:OrographicConfig;step:number}){
 const r=orographicRun(config),current=r.steps[step],x=(v:number)=>60+v/4000*600,y=(h:number)=>300-h/3000*245;
 return <svg viewBox="0 0 720 390" className="ge-terrain-profile" role="img" aria-label={`Gió ${config.wind==='west-east'?'tây sang đông':'đông sang tây'}; sườn đón gió phía ${r.windward}. Bước ${step}, cao ${current.height} mét; ${cloudLabel(current.cloud)}; ${rainLabel(current.rain)}.`}>
  <path d={`M60 300L360 ${y(config.height)}L660 300Z`} fill="#a7b797" stroke="#344c3b" strokeWidth="2"/>
  <polyline points={r.steps.map(s=>`${x(s.x)},${y(s.height)}`).join(' ')} fill="none" stroke="#245d87" strokeWidth="3"/>
  {r.steps.slice(0,8).map((s,i)=>{const next=r.steps[i+1],px=x((s.x+next.x)/2),py=y((s.height+next.height)/2),dir=next.x>s.x?1:-1;return <path key={i} d={`M${px-dir*9} ${py-7}L${px} ${py}L${px-dir*9} ${py+7}`} stroke="#245d87" fill="none" strokeWidth="2"/>;})}
  <circle cx={x(current.x)} cy={y(current.height)} r="8" fill="#245d87" stroke="#fff" strokeWidth="2"/>
  {current.cloud&&<ellipse cx={x(current.x)} cy={y(current.height)-25} rx="27" ry="13" fill="#f1ecdd" stroke="#344c3b"/>}
  {current.rain&&[-12,0,12].map(dx=><path key={dx} d={`M${x(current.x)+dx} ${y(current.height)-13}v22`} stroke="#245d87" strokeWidth="2"/>)}
  <g fontSize="16" fill="currentColor"><text x="60" y="28">Tây</text><text x="610" y="28">Đông</text><text x="360" y="28" textAnchor="middle">Đỉnh {config.height.toLocaleString('vi-VN')} m</text><text x="95" y="335">{r.windward==='tây'?'Đón gió':'Khuất gió'}</text><text x="505" y="335">{r.windward==='đông'?'Đón gió':'Khuất gió'}</text><text x="60" y="367">Mặt cắt ngang 4.000 m · thang ngang/đứng riêng</text></g>
 </svg>;
}
