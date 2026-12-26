import React,{useId} from 'react';
import {orographicRun,cloudLabel,rainLabel,ridgeProfile,type OrographicConfig} from './orographicModel';
import {weatherZone} from './orographicFlow';
export function OrographicDiagram({config,step}:{config:OrographicConfig;step:number}){
 const r=orographicRun(config),current=r.steps[step],id=useId(),zone=weatherZone(config),dir=config.wind==='west-east'?1:-1;
 const x=(v:number)=>60+v/4000*600,y=(h:number)=>315-h/3500*258;
 const tx=(t:number)=>x((dir===1?t:1-t)*4000);
 const altitude=(t:number,offset:number)=>ridgeProfile(t*4000)*config.height+offset;
 const profile=Array.from({length:81},(_,i)=>`${x(i*50)},${y(ridgeProfile(i*50)*config.height)}`);
 const path=(offset:number)=>Array.from({length:81},(_,i)=>`${tx(i/80)},${y(altitude(i/80,offset))}`).join(' ');
 return <svg viewBox="0 0 720 408" className="ge-terrain-profile ge-orographic-diagram" role="img" aria-label={`Gió ${config.wind==='west-east'?'tây sang đông':'đông sang tây'}; sườn đón gió phía ${r.windward}. Bước ${step}, cao ${current.height} mét; ${cloudLabel(current.cloud)}; ${rainLabel(current.rain)}.`}>
  <defs><linearGradient id={id+'-sky'} x2="0" y2="1"><stop stopColor="#193c53"/><stop offset="1" stopColor="#577f8c"/></linearGradient><linearGradient id={id+'-land'} x2="0" y2="1"><stop stopColor="#64826a"/><stop offset="1" stopColor="#344b39"/></linearGradient><linearGradient id={id+'-flow'} x1={dir===1?'0%':'100%'} x2={dir===1?'100%':'0%'}><stop stopColor="#52e4ff"/><stop offset=".49" stopColor="#9deaff"/><stop offset=".61" stopColor="#ffc57b"/><stop offset="1" stopColor="#ffae5f"/></linearGradient></defs>
  <rect x="10" y="10" width="700" height="337" rx="12" fill={`url(#${id}-sky)`}/>
  <path d={`M60 315 L${profile.join(' L')} L660 315Z`} fill={`url(#${id}-land)`} stroke="#80a48a" strokeWidth="1.5"/>
  {[100,350,650,950].map((offset,j)=><g key={offset}><polyline points={path(offset)} fill="none" opacity={j===0?.49:.68} stroke={`url(#${id}-flow)`} strokeWidth={j===0?1.3:2.8}/>
   <polyline className="ge-flow-trace" points={path(offset)} pathLength="100" fill="none" stroke={`url(#${id}-flow)`} strokeWidth={j===0?2.8:4.2} strokeDasharray="9 16" strokeLinecap="round" style={{animationDelay:(-.36*j)+'s',animationDuration:(1.92-.13*j)+'s'}}/>
   {[.16,.39,.68,.90].map(t=>{
   const px=tx(t),py=y(altitude(t,offset)),vx=tx(t+.009)-tx(t-.009),vy=y(altitude(t+.009,offset))-y(altitude(t-.009,offset)),len=Math.hypot(vx,vy)||1,dx=vx/len,dy=vy/len;
   return <path key={t} d={`M${px-dx*10-dy*5} ${py-dy*10+dx*5}L${px} ${py}L${px-dx*10+dy*5} ${py-dy*10-dx*5}`} stroke={t<.5?'#baf5ff':'#ffd197'} strokeWidth="2.5" fill="none" strokeLinecap="round"/>;
  })}</g>)}
  {zone&&<g>{Array.from({length:6},(_,i)=>{const t=zone.start+(zone.end-zone.start)*(.1+i*.155);return <ellipse key={i} cx={tx(t)} cy={y(altitude(t,470))} rx="22" ry={13+i%2*4} fill="#e8f2f5" opacity=".88"/>;})}{zone.rain&&Array.from({length:22},(_,i)=>{const t=zone.start+(zone.end-zone.start)*(.08+i/24),base=y(altitude(t,0)),top=y(altitude(t,350));return <path key={i} d={`M${tx(t)} ${top}l0 ${Math.max(3,base-top-4)}`} stroke="#9de8ff" strokeWidth="1.5" className="ge-flow-rain" strokeDasharray="4 4" style={{animationDelay:(-.07*i)+'s'}}/>;})}</g>}
  <path d={`M${x(current.x)-6} ${y(current.height)-6}l12 12m-12 0l12 -12`} stroke="white" strokeWidth="2.4" strokeLinecap="round"/>
  <g fontSize="15" fontWeight="600" fill="#eff8fc"><text x="65" y="35">Tây</text><text x="650" y="35" textAnchor="end">Đông</text><text x="360" y="35" textAnchor="middle">Đỉnh {config.height.toLocaleString('vi-VN')} m</text><text x="90" y="335">{r.windward==='tây'?'Đón gió':'Khuất gió'}</text><text x="630" y="335" textAnchor="end">{r.windward==='đông'?'Đón gió':'Khuất gió'}</text></g>
  <g fontSize="14" fill="currentColor"><text x="35" y="371">Mặt cắt giữa: 4.000 m · độ cao theo mô hình</text><text x="35" y="392">Dấu trắng: mốc đang đọc trong bảng</text></g>
 </svg>;
}
